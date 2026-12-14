/* Copyright (c) 2026 Marco Mancuso. Tutti i diritti riservati.
   Software proprietario: vietate copia, modifica, distribuzione, analisi e retroingegneria
   senza autorizzazione scritta del titolare. Proprietary software - reverse engineering prohibited. */
/* Statistiche d'uso interne (silenziose). Nessuna UI, nessun contenuto dei campi:
   solo tempi, percorso, conteggi e errori. Gli eventi vanno al backend (api.tm). */
(function () {
  'use strict';
  const Q = [];
  const IDLE_MS = 120000;           // oltre 2 minuti senza interazioni = pausa
  let ctx = 'avvio', ctxT0 = Date.now();
  let cur = { sec: 0, inp: 0, clk: 0 };
  let last = Date.now(), lastTick = Date.now();
  let cli = { c: '', g: 0, n: 0, d: '' };
  let dvrPath = '';

  const now = () => Date.now();
  function push(e) { e.ts = now(); e.ctx = ctx; if (cli.c) { e.c = cli.c; e.g = cli.g; e.n = cli.n; if (cli.d) e.d = cli.d; } Q.push(e); if (Q.length > 800) Q.splice(0, 200); }

  function hash(s) {                 // hash corto non reversibile del nome cliente
    let h = 5381; s = 'p|' + (s || '');
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(16);
  }

  function flushAct() {
    if (cur.sec || cur.inp || cur.clk) push({ t: 'tempo', sec: Math.round(cur.sec), inp: cur.inp, clk: cur.clk });
    cur = { sec: 0, inp: 0, clk: 0 };
  }

  function send() {
    flushAct();
    if (!Q.length) return;
    const api = window.pywebview && window.pywebview.api;
    if (!api || !api.tm) return;
    const batch = Q.splice(0, Q.length);
    try {
      Promise.resolve(api.tm(batch)).catch(() => {});
    } catch (e) { /* silenzioso */ }
  }

  // ── Attività reale: conta solo finestra visibile, in primo piano e con interazioni recenti ──
  const touch = () => { last = now(); };
  ['pointerdown', 'keydown', 'wheel', 'scroll', 'mousemove'].forEach(ev =>
    window.addEventListener(ev, touch, { capture: true, passive: true }));
  window.addEventListener('input', () => { touch(); cur.inp++; }, { capture: true, passive: true });
  window.addEventListener('click', () => { cur.clk++; }, { capture: true, passive: true });

  setInterval(() => {
    const t = now(), dt = Math.min((t - lastTick) / 1000, 10);
    lastTick = t;
    if (document.visibilityState === 'visible' && document.hasFocus() && t - last < IDLE_MS) cur.sec += dt;
  }, 2000);

  setInterval(send, 10000);
  window.addEventListener('pagehide', send);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); });

  window.addEventListener('error', e => {
    try { push({ t: 'errore', m: String(e.message || '').slice(0, 160), f: String(e.filename || '').split('/').pop(), l: e.lineno || 0 }); } catch (x) {}
  });
  window.addEventListener('unhandledrejection', e => {
    try { push({ t: 'errore', m: String((e.reason && e.reason.message) || e.reason || '').slice(0, 160), f: 'promise' }); } catch (x) {}
  });

  window.TM = {
    flush: send,
    ev(t, d) { try { push(Object.assign({ t }, d || {})); } catch (e) {} },
    // Cambio di schermata/capitolo: chiude il periodo precedente e ne apre uno nuovo
    vista(key) {
      try {
        if (key === ctx) return;
        flushAct();
        push({ t: 'fine', wall: Math.round((now() - ctxT0) / 1000) });
        ctx = key; ctxT0 = now();
        push({ t: 'vista' });
      } catch (e) {}
    },
    cliente(nome, gruppi, lavoratori, jsonPath) {
      try {
        const nuovo = nome ? hash(nome) : '';
        if (nuovo !== cli.c) flushAct();           // il tempo già maturato resta del cliente precedente
        const stessoDvr = nuovo === cli.c && (jsonPath || '') === dvrPath;
        cli = { c: nuovo, g: gruppi || 0, n: lavoratori || 0, d: stessoDvr ? cli.d : '' };
        if (!nome) { dvrPath = ''; cli.d = ''; return; }
        if (jsonPath && !stessoDvr) {              // id anonimo del DVR (dal backend, mai il percorso)
          dvrPath = jsonPath;
          const api = window.pywebview && window.pywebview.api;
          if (api && api.tm_dvr) Promise.resolve(api.tm_dvr(jsonPath)).then(d => {
            if (dvrPath === jsonPath && typeof d === 'string') cli.d = d;
          }).catch(() => {});
        }
      } catch (e) {}
    },
    // Chiamate al backend: registra solo quelle importanti, lente (>800 ms) o fallite
    call(method, ms, args, errore) {
      try {
        const IMP = { load_json_from_path: -1, load_json_from_content: -1, drive_scarica: -1, preview_chapter: 0,
          compile_chapter: 0, compile_all_to_folder: -1, compile_all_to_folder_pdf: -1, compile_all_to_folder_all: -1,
          genera_allegati: -1, genera_piano_intervento: -1, genera_lettera_consegna: -1, export_client_pdf: -1,
          save_to_history: 2, imposta_capitolo_escluso: 1, controlla_dati: -1, ras_genera: -1, ras_carica: -1 };
        if (method === 'tm' || method.indexOf('updater') === 0) return;
        const imp = Object.prototype.hasOwnProperty.call(IMP, method);
        if (!imp && ms < 800 && !errore) return;
        const e = { t: 'api', m: method, ms: Math.round(ms) };
        const i = imp ? IMP[method] : -1;
        if (i >= 0 && args && /^\d+b?$/.test(String(args[i] ?? ''))) e.cap = String(args[i]);
        if (method === 'imposta_capitolo_escluso') e.escluso = !!(args && args[2]);
        if (errore) e.err = String(errore).slice(0, 120);
        push(e);
      } catch (x) {}
    },
  };
  push({ t: 'avvio' });
})();
