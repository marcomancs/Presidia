/* Copyright (c) 2026 Marco Mancuso. Tutti i diritti riservati.
   Software proprietario: vietate copia, modifica, distribuzione, analisi e retroingegneria
   senza autorizzazione scritta del titolare. Proprietary software - reverse engineering prohibited. */
/* ══════════════════════════════════════════════════════════════════════
   DVR Generator · Stone Safety — Frontend SPA
   ══════════════════════════════════════════════════════════════════════ */

const App = (() => {

  /* ── SVG Icon System (Feather / Lucide style) ───────────────────────── */
  const SVG_PATHS = {
    building:     `<rect x="3" y="9" width="18" height="13" rx="1"/><path d="M3 9l9-7 9 7"/><line x1="9" y1="22" x2="9" y2="14"/><line x1="15" y1="22" x2="15" y2="14"/>`,
    user:         `<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>`,
    shield:       `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
    bell:         `<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>`,
    bar_chart:    `<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`,
    users:        `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    grid:         `<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>`,
    folder:       `<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>`,
    file_text:    `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>`,
    check:        `<polyline points="20 6 9 17 4 12"/>`,
    check_circle: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
    x:            `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
    info:         `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`,
    alert:        `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
    search:       `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>`,
    chevron_down: `<polyline points="6 9 12 15 18 9"/>`,
    star:         `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
    tool:         `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
    flask:        `<path d="M9 3h6"/><path d="M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3"/><path d="M7.5 15h9"/>`,
    layers:       `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
    plus:         `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,
    trash:        `<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>`,
    copy:         `<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,
    pencil:       `<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>`,
    download:     `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`,
  };

  function ic(name, size = 14, extraStyle = '') {
    const p = SVG_PATHS[name] || SVG_PATHS.file_text;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
      `stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ` +
      `stroke-linejoin="round" style="display:inline-block;vertical-align:middle;` +
      `flex-shrink:0;${extraStyle}">${p}</svg>`;
  }

  function buildChapterIcon(chId) {
    const icons = {
      '0':  '<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="m17 12 2 2 4-4"/>',
      '1':  '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
      '2':  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
      '3':  '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
      '4':  '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
      '5':  '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      '6':  '<path d="M16.5 9.4 7.5 4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 2 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><line x1="12" y1="22" x2="12" y2="12"/>',
      '6b': '<path d="M16.5 9.4 7.5 4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 2 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><line x1="12" y1="22" x2="12" y2="12"/>',
      '7':  '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      '8':  '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
      '10': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
      '11': '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
      '14': '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
      '17': '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
      '19': '<path d="M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="6" cy="14" r="3"/><path d="M4.5 17 2 22l4-1 4 1-2.5-5"/>',
      '20': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/>',
      '21': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      '22': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    };
    const cats = {
      '0': 'cat-doc',
      '1': 'cat-doc',
      '2': 'cat-risk',  '3': 'cat-risk',
      '4': 'cat-equip', '5': 'cat-equip',
      '6': 'cat-ergo',  '6b': 'cat-ergo',  '7': 'cat-ergo',  '8': 'cat-ergo',
      '10': 'cat-phys', '11': 'cat-phys',
      '14': 'cat-chem', '17': 'cat-chem',
      '19': 'cat-org',
      '20': 'cat-fire',
      '21': 'cat-org',  '22': 'cat-org',
    };
    const paths = icons[String(chId)] || '';
    return {
      svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`,
      cat: cats[String(chId)] || '',
    };
  }

  /* ── State ──────────────────────────────────────────────────────────── */
  const state = {
    view:           'home',     // 'home' | 'client' | 'form' | 'config'
    history:        [],
    currentClient:  null,       // {id, name, json_path, chapters, ...}
    currentChapter: '1',
    jsonRaw:        null,
    extracted:      null,
    autoFields:     {},
    manualFields:   [],
    tablePrefill:   {},
    formValues:     {},         // id → current value
    fromClientView: false,      // per il pulsante back nel form
    inailCodes:     [],         // [{code, sector, label, rate}]
    mmcCatalog:     null,       // Cap6: [{key,nome,has_trasporto,varianti[]}] (lazy)
    mvrCatalog:     null,       // Cap7: [{key,nome,has_xlsx}] (lazy)
    inailSelected:  null,       // voce INAIL selezionata
    chaptersCache:  [],         // [{ id, title, active }] — per navigazione prev/next
    navigating:     false,      // lock anti-doppio-click
    freshImport:    false,      // true dopo import JSON → mostra hint "Inizia dal Cap 1"
    config:         {},         // configurazione app (nome_utente, cartelle, ecc.)
    clockStarted:   false,      // flag per evitare multipli setInterval
  };

  /* ── Init ───────────────────────────────────────────────────────────── */
  // Avanzamento reale dello splash di avvio (barra + stato)
  function _setSplash(pct, msg) {
    const fill = document.getElementById('splash-bar-fill');
    const st   = document.getElementById('splash-status');
    if (fill) fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
    if (st && msg != null) st.textContent = msg;
  }

  // ── Scroll globale ──────────────────────────────────────────────────────
  // La rotella scorre SEMPRE il contenitore principale della vista/modale
  // attiva, anche quando il mouse è su header, bordi, spazio vuoto o sullo
  // sfondo scurito di un modale (prima funzionava solo sopra l'esatto elemento
  // scrollabile). Se il punto sotto il mouse è già uno scroller che può muoversi
  // in quella direzione (es. un menu a tendina interno), lo lascia gestire
  // nativamente. Feedback Marco 2026-11-12.
  function _scrollerMuovibile(node, dy) {
    let el = node;
    while (el && el.nodeType === 1 && el !== document.body) {
      const st = getComputedStyle(el);
      if ((st.overflowY === 'auto' || st.overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight + 1) {
        const suPossibile  = el.scrollTop > 0;
        const giuPossibile = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        if ((dy < 0 && suPossibile) || (dy > 0 && giuPossibile)) return el;
      }
      el = el.parentElement;
    }
    return null;
  }

  function _primoScroller(root) {
    if (!root || root.nodeType !== 1) return null;
    const puo = (el) => {
      if (!el || el.nodeType !== 1) return false;
      const st = getComputedStyle(el);
      return (st.overflowY === 'auto' || st.overflowY === 'scroll') &&
             el.scrollHeight > el.clientHeight + 1;
    };
    if (puo(root)) return root;
    const dentro = root.querySelectorAll('*');
    for (const el of dentro) if (puo(el)) return el;
    return null;
  }

  function _scrollerPrincipale() {
    // Modale/maschera a tutto schermo in cima (sono figli diretti di <body>).
    const kids = Array.from(document.body.children);
    const modali = [];
    for (const el of kids) {
      const st = getComputedStyle(el);
      if (st.position !== 'fixed' || st.display === 'none' ||
          st.visibility === 'hidden' || +st.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width >= window.innerWidth * 0.5 && r.height >= window.innerHeight * 0.5) {
        modali.push(el);
      }
    }
    modali.sort((a, b) => (+getComputedStyle(a).zIndex || 0) -
                          (+getComputedStyle(b).zIndex || 0));
    for (let i = modali.length - 1; i >= 0; i--) {
      const pick = _primoScroller(modali[i]);
      if (pick) return pick;
    }
    // Altrimenti: contenitore scrollabile della vista attiva.
    const view = document.querySelector('.view.active');
    return _primoScroller(view) || view;
  }

  function _installWheelRouter() {
    if (window.__wheelRouter) return;
    window.__wheelRouter = true;
    document.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;                       // pinch/zoom: non toccare
      const dy = e.deltaY;
      if (!dy) return;
      if (_scrollerMuovibile(e.target, dy)) return;  // già gestibile nativamente
      const sc = _scrollerPrincipale();
      if (sc && sc.scrollHeight > sc.clientHeight + 1) {
        sc.scrollTop += dy;
        e.preventDefault();
      }
    }, { passive: false });
  }

  // Abbina un valore derivato dal JSON (`autoVal`) a una delle opzioni di un
  // dropdown, tollerando booleani e sinonimi SI/NO. Serve alla regola «NO resta
  // NO» (feedback Marco 2026-11-12): un valore NEGATIVO dal JSON (false / "no" /
  // "NO" / "non necessaria" / "assente") deve selezionare l'opzione negativa, non
  // ricadere sulla prima opzione (spesso "Sì"). Ritorna il value dell'opzione o
  // undefined se non c'è un abbinamento affidabile (allora si userà il default).
  function _matchOption(autoVal, options) {
    if (autoVal === undefined || autoVal === null) return undefined;
    const vals = options.map(o => o.value);
    if (vals.includes(String(autoVal))) return String(autoVal);
    const norm = String(autoVal).trim().toLowerCase();
    const NEG = ['no', 'false', '0', 'assente', 'non necessaria',
                 'non necessario', 'non presente', 'nessuna', 'nessuno'];
    const POS = ['si', 'sì', 'true', '1', 'presente', 'presente e completa'];
    const isNeg = (autoVal === false) || NEG.includes(norm);
    const isPos = (autoVal === true) || POS.includes(norm);
    const low = v => String(v).trim().toLowerCase();
    const optNeg = vals.find(v => NEG.includes(low(v)));
    const optPos = vals.find(v => POS.includes(low(v)));
    if (isNeg && optNeg !== undefined) return optNeg;
    if (isPos && optPos !== undefined) return optPos;
    return undefined;
  }

  async function init() {
    _installWheelRouter();
    const splashStart = Date.now();
    _setSplash(8, 'Avvio…');

    // Attendi pywebview pronto
    await waitForPywebview();
    _setSplash(25, 'Connessione al motore…');

    // Il logo dello splash è già nell'HTML (web/Logo_stone.png, bundlato) → nessuna
    // attesa di rete/backend: compare subito (prima a volte tardava).
    _setSplash(45, 'Caricamento risorse…');

    // Carica config e aggiorna avatar
    const cfg = await call('get_config') || {};
    state.config = cfg;
    _updateAvatar(cfg.nome_utente);
    if (cfg.tema) {
      document.documentElement.setAttribute('data-theme', cfg.tema);
      try { localStorage.setItem('dvr-theme', cfg.tema); } catch (e) {}
    }
    _setSplash(65, 'Lettura impostazioni…');

    await refreshHistory();
    _setSplash(90, 'Caricamento DVR…');
    resetDropzone();

    showView('home');
    updateClock();
    if (!state.clockStarted) { state.clockStarted = true; setInterval(updateClock, 1000); }
    _setSplash(100, 'Pronto');

    // Splash stile AutoCAD: la finestrella frameless col logo resta per un minimo,
    // poi chiediamo al backend di MOSTRARE la finestra vera dell'app (creata
    // nascosta e già a piena dimensione) e di chiudere lo splash.
    const elapsed = Date.now() - splashStart;
    const delay = Math.max(0, 1000 - elapsed);
    setTimeout(() => { call('app_ready').catch(() => {}); }, delay);

    // Notifica (SOLO informativa) se è uscita una nuova versione su GitHub:
    // non scarica nulla, mostra un avviso con il link al repo. Ritardato per
    // non rallentare l'avvio; eventuali errori di rete sono silenziosi.
    setTimeout(() => { _checkUpdates(); _avviaControlloPeriodico(); }, delay + 1500);
    setTimeout(() => { _mostraChangelog(); }, delay + 900);
    setTimeout(_controllaInterruttore, delay + 400);
    setInterval(_controllaInterruttore, 5 * 60 * 1000);
  }

  // Interruttore generale: se il server ha spento Presidia, schermata di blocco (la bozza aperta viene salvata prima)
  let _ksBloccato = false;
  async function _controllaInterruttore() {
    if (_ksBloccato) return;
    let r = null;
    try { r = await call('ks_stato'); } catch (e) { return; }
    if (!r || !r.spento) return;
    _ksBloccato = true;
    try { if (state.view === 'form') await saveChapterDraft(); } catch (e) {}
    const ov = document.createElement('div');
    ov.id = 'ks-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:linear-gradient(160deg,#0b2a43 0%,#103D5E 60%,#1a5a8a 100%);display:flex;align-items:center;justify-content:center;padding:32px;font-family:inherit';
    ov.innerHTML = `<div style="max-width:560px;text-align:center;color:#fff">
      <div style="width:84px;height:84px;margin:0 auto 28px;border-radius:50%;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/></svg></div>
      <div style="font-size:30px;font-weight:700;letter-spacing:-.01em;margin-bottom:14px">${escHtml(r.messaggio || 'Il supporto del software è terminato.')}</div>
      <div style="font-size:16px;line-height:1.55;opacity:.85">${escHtml(r.dettaglio || '')}</div>
      <div style="margin-top:34px;font-size:12.5px;opacity:.55;letter-spacing:.08em;text-transform:uppercase">Presidia</div></div>`;
    document.body.appendChild(ov);
    document.addEventListener('keydown', e => { e.stopPropagation(); e.preventDefault(); }, true);
  }

  // Novità della versione: compaiono UNA sola volta, alla prima apertura dopo l'aggiornamento.
  let _chlId = '';
  async function _mostraChangelog() {
    let r = null;
    try { r = await call('changelog_da_mostrare'); } catch (e) {}
    if (!r || !r.show) return;
    _chlId = r.id;
    const t = document.getElementById('chl-t'); if (t) t.textContent = 'Novità della versione ' + (r.versione || '');
    const s2 = document.getElementById('chl-s'); if (s2) s2.textContent = r.titolo || 'Cosa è cambiato dall\'ultima versione';
    const ul = document.getElementById('chl-list');
    if (ul) ul.innerHTML = r.voci.map((v, i) => `<li style="animation-delay:${i * 60}ms">${escHtml(v)}</li>`).join('');
    const ov = document.getElementById('chl-ov'); if (ov) { ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); }
  }
  function chiudiChangelog() {
    const ov = document.getElementById('chl-ov'); if (ov) { ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true'); }
    if (_chlId) call('changelog_visto', _chlId).catch(() => {});
  }

  function waitForPywebview() {    return new Promise(resolve => {
      if (window.pywebview && window.pywebview.api) { resolve(); return; }
      window.addEventListener('pywebviewready', resolve, { once: true });
      setTimeout(resolve, 3000); // fallback
    });
  }

  /* ── API bridge ─────────────────────────────────────────────────────── */
  async function call(method, ...args) {
    if (!window.pywebview?.api?.[method]) {
      console.warn(`API method not found: ${method}`);
      return null;
    }
    const _t0 = Date.now();
    try {
      const _r = await window.pywebview.api[method](...args);
      try { window.TM && TM.call(method, Date.now() - _t0, args, _r && _r.error); } catch (x) {}
      return _r;
    } catch (e) {
      console.error(`API error [${method}]:`, e);
      try { window.TM && TM.call(method, Date.now() - _t0, args, String(e)); } catch (x) {}
      return { error: String(e) };
    }
  }

  /* ── View router ────────────────────────────────────────────────────── */
  const _VIEW_DEPTH = { home: 0, config: 0, ras: 1, client: 1, form: 2 };

  function showView(name, opts = {}) {
    document.getElementById('warn-float')?.remove();
    if (name !== 'client') { document.body.classList.remove('vb-open'); state.vbOpen = false; }
    const prevDepth = _VIEW_DEPTH[state.view] ?? 0;
    const nextDepth = _VIEW_DEPTH[name] ?? 0;
    const goingDeeper = nextDepth > prevDepth;

    // Capitolo → capitolo: la vista resta attiva (niente doppia dissolvenza)
    const _stessa = (name === state.view && name === 'form');
    if (!_stessa) {
      document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active', 'from-left', 'from-right');
      });
    }

    // Aggiorna breadcrumb
    const bc = document.getElementById('breadcrumb');
    const bcClient = document.getElementById('bc-client');
    const bcSep2 = document.getElementById('bc-sep2');
    const bcChapter = document.getElementById('bc-chapter');

    if (name === 'home' || name === 'config' || name === 'ras') {
      bc.style.display = 'none';
    } else {
      bc.style.display = 'flex';
      bcClient.textContent = state.currentClient?.name || opts.clientName || '—';
      if (name === 'form') {
        bcSep2.style.display = 'inline';
        bcChapter.style.display = 'inline';
        bcChapter.textContent = _titoloCapitolo(state.currentChapter);
      } else {
        bcSep2.style.display = 'none';
        bcChapter.style.display = 'none';
      }
    }

    // Mostra/nascondi form-topbar (solo nella view form)
    const formTopbar = document.getElementById('form-topbar');
    if (formTopbar) formTopbar.style.display = (name === 'form') ? 'flex' : 'none';

    state.view = name;
    try {   // statistiche d'uso (silenziose)
      if (window.TM) {
        const _g = state.jsonRaw?.ciclo_lavoro?.gruppi;
        TM.cliente(name === 'home' || name === 'config' ? '' : (state.currentClient?.name || ''),
                   Array.isArray(_g) ? _g.length : 0, parseInt(state.jsonRaw?.anagrafica?.num_lavoratori) || 0,
                   state.currentClient?.json_path || '');
        TM.vista(name === 'form' ? 'cap:' + state.currentChapter : name);
      }
    } catch (e) {}
    const el = document.getElementById(`view-${name}`);
    if (el && !_stessa) {
      // Direzione animazione: avanti=da destra, indietro=da sinistra
      el.classList.add(goingDeeper ? 'from-right' : 'from-left');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.add('active');
        });
      });
    }
  }

  /* ── Helpers: data, ora, stats ─────────────────────────────────────── */

  function _greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Buongiorno';
    if (h < 18) return 'Buon pomeriggio';
    return 'Buonasera';
  }

  function _italianDate(d = new Date()) {
    const days = ['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'];
    const months = ['gennaio','febbraio','marzo','aprile','maggio','giugno',
                    'luglio','agosto','settembre','ottobre','novembre','dicembre'];
    return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
  }

  function _clockStr(d = new Date()) {
    return d.toLocaleTimeString('it-IT', {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  }

  function updateClock() {
    const now = new Date();
    const el = document.getElementById('home-clock');
    if (el) el.textContent = _clockStr(now);
    const dtEl = document.getElementById('home-date-label');
    if (dtEl) dtEl.textContent = _italianDate(now);
  }

  function timeAgo(dateStr) {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins  = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days  = Math.floor(diff / 86400000);
    if (mins  < 2)  return 'poco fa';
    if (hours < 1)  return `${mins} min fa`;
    if (hours < 24) return `${hours} ${hours === 1 ? 'ora' : 'ore'} fa`;
    if (days  === 1) return 'ieri';
    if (days  < 7)  return `${days} giorni fa`;
    if (days  < 14) return '1 settimana fa';
    if (days  < 30) return `${Math.floor(days / 7)} settimane fa`;
    const m = Math.floor(days / 30);
    return `${m} ${m === 1 ? 'mese' : 'mesi'} fa`;
  }

  function extractMeta(client) {
    const cap1 = (client.chapters || []).find(ch => ch.id === '1')?.form_data || {};
    const rawSettore = cap1.tipologia_attivita || cap1.settore_ateco || '';
    const settore = rawSettore.split(' - ')[0].split(' – ')[0].trim();
    const citta = cap1.citta || cap1.localita || '';
    return { settore, citta };
  }

  function _updateAvatar(_nomeUtente) {
    // avatar rimosso — funzione mantenuta per compatibilità
  }

  // Capitoli implementati (0,1,2,3,4,5,6,7,8,10,11,14,17,20,21,22). Totale per
  // cliente = 16 meno i capitoli esclusi.
  const CAP_TOTALI = 16;
  // DVR super G: vengono elaborati SOLO questi capitoli (gli altri sono nascosti).
  // Completo e DVR E: tutti i capitoli. (Feedback 2026-10-22.)
  const SUPER_G_CAPITOLI = ['0', '1', '2', '3', '4', '5', '8', '14', '21'];
  function _tipoOf(client) { return (client && client.tipo_dvr) || 'completo'; }
  // Il capitolo è nascosto per il tipo DVR di QUESTO cliente?
  function _hiddenForClient(cid, client) {
    if (_tipoOf(client) !== 'super_g') return false;
    return !SUPER_G_CAPITOLI.includes(String(cid));
  }
  function _totCap(client) {
    let tot = (_tipoOf(client) === 'super_g') ? SUPER_G_CAPITOLI.length : CAP_TOTALI;
    // esclusioni manuali che NON sono già nascoste dal tipo
    const escl = Object.keys((client && client.capitoli_esclusi) || {})
      .filter(k => !_hiddenForClient(k, client)).length;
    return Math.max(1, tot - escl);
  }
  function _capNonEsclusi(client) {
    const escl = (client && client.capitoli_esclusi) || {};
    return (client && client.chapters || []).filter(
      ch => !escl[String(ch.id)] && !_hiddenForClient(ch.id, client));
  }

  function _updateStats(history) {
    let inCorso = 0, completati = 0, capitoli = 0;
    (history || []).forEach(c => {
      const chapters = _capNonEsclusi(c);
      const total = _totCap(c);
      const exported = chapters.filter(ch => ch.output_path).length;
      const withData = chapters.filter(ch => ch.form_data || ch.output_path).length;
      capitoli += withData;
      if (exported >= total) completati++;
      else if (withData > 0) inCorso++;
    });
    const el = id => document.getElementById(id);
    if (el('stat-in-corso'))   el('stat-in-corso').textContent   = inCorso;
    if (el('stat-completati')) el('stat-completati').textContent = completati;
    if (el('stat-capitoli'))   el('stat-capitoli').textContent   = capitoli;
    if (el('stat-totali'))     el('stat-totali').textContent     = (history || []).length;
  }

  /* ── Home ───────────────────────────────────────────────────────────── */
  async function showHome() {
    const cfg = await call('get_config') || {};
    state.config = cfg;
    _updateAvatar(cfg.nome_utente);

    await refreshHistory();

    // Saluto + orologio
    const nome = (cfg.nome_utente || '').trim();
    const greetEl = document.getElementById('home-greeting-text');
    if (greetEl) greetEl.textContent = nome ? `${_greeting()}, ${nome}` : _greeting();

    updateClock();
    if (!state.clockStarted) {
      state.clockStarted = true;
      setInterval(updateClock, 1000);
    }

    _updateStats(state.history);

    showView('home');
  }

  async function refreshHistory() {
    const history = await call('get_history') || [];
    state.history = history;
    _applyHomeFilters();
    _renderResume();
    const countEl = document.getElementById('clients-count');
    if (countEl) countEl.textContent = history.length || '';
    _updateStats(history);
  }

  // Card "Riprendi": l'ultimo DVR in corso (dati presenti ma non tutto esportato).
  function _renderResume() {
    const box = document.getElementById('home-resume');
    if (!box) return;
    let best = null, bestDate = '';
    (state.history || []).forEach(c => {
      const chapters = _capNonEsclusi(c);
      const total    = _totCap(c);
      const withData = chapters.filter(ch => ch.form_data || ch.output_path).length;
      const exported = chapters.filter(ch => ch.output_path).length;
      if (withData > 0 && exported < total) {
        const dates = chapters.map(ch => ch.completed_at).filter(Boolean).sort();
        const d = dates.at(-1) || c.created_at || '';
        if (d >= bestDate) { bestDate = d; best = { c, total, withData }; }
      }
    });
    if (!best) { box.style.display = 'none'; box.innerHTML = ''; return; }
    const { c, total, withData } = best;
    box.style.display = 'block';
    box.innerHTML = `
      <div class="home-resume-card" onclick="App.showClient('${c.id}')">
        <span class="hr-ico">${ic('file_text', 20)}</span>
        <div class="hr-text">
          <div class="hr-label">Riprendi dove eri</div>
          <div class="hr-name">${escHtml(c.name || 'Azienda')} — ${withData} di ${total} capitoli</div>
        </div>
        <button class="hr-btn" onclick="event.stopPropagation(); App.showClient('${c.id}')">Continua</button>
      </div>`;
  }

  function renderClientList(history) {
    const list  = document.getElementById('clients-list');
    const count = document.getElementById('clients-count');
    if (!list) return;

    if (!history || history.length === 0) {
      if (count) count.textContent = '';
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${ic('file_text', 40)}</div>
          <p>Nessun DVR da mostrare.<br>Trascina un file JSON o clicca <strong>Nuovo DVR</strong> per iniziare.</p>
        </div>`;
      return;
    }
    if (count) count.textContent = (state.history || []).length;

    list.innerHTML = history.map((c, i) => {
      const name      = escHtml(c.name || 'Azienda');
      const TOTAL_CAP = _totCap(c);
      const chapters  = _capNonEsclusi(c);
      const exported  = chapters.filter(ch => ch.output_path).length;
      const withData  = chapters.filter(ch => ch.form_data || ch.output_path).length;
      const pct       = Math.min(100, Math.round(withData / TOTAL_CAP * 100));

      let dotColor, cntLabel, cntColor;
      if (exported >= TOTAL_CAP)              { dotColor = 'var(--success)';  cntLabel = 'Completato';         cntColor = 'var(--success)'; }
      else if (withData >= TOTAL_CAP)         { dotColor = '#B9770E';         cntLabel = `${withData}/${TOTAL_CAP}`; cntColor = 'var(--gray-600)'; }
      else if (withData > 0)                  { dotColor = 'var(--blue-800)'; cntLabel = `${withData}/${TOTAL_CAP}`; cntColor = 'var(--gray-600)'; }
      else                                    { dotColor = 'var(--gray-400)'; cntLabel = `0/${TOTAL_CAP}`;     cntColor = 'var(--gray-500)'; }

      const parts    = (c.name || 'A').trim().split(/\s+/);
      const initials = (parts.length >= 2 ? (parts[0][0] + parts[1][0]) : (c.name || 'A').slice(0, 2)).toUpperCase();

      const dates    = chapters.map(ch => ch.completed_at).filter(Boolean).sort();
      const ago      = timeAgo(dates.at(-1) || c.created_at || '');

      return `
        <div class="dvr-row" onclick="App.showClient('${c.id}')" style="animation-delay:${i * 28}ms">
          <div class="dvr-av">${escHtml(initials)}</div>
          <div class="dvr-main">
            <div class="dvr-name"><span class="dvr-dot" style="background:${dotColor}"></span>${name}</div>
            <div class="dvr-bar"><i style="width:${pct}%"></i></div>
          </div>
          <div class="dvr-right">
            <div class="dvr-count" style="color:${cntColor}">${cntLabel}</div>
            <div class="dvr-ago">${ago || ''}</div>
          </div>
          <button class="dvr-del" title="Rimuovi dalla lista"
                  onclick="event.stopPropagation(); App.deleteClient('${c.id}')">${ic('x', 13)}</button>
        </div>`;
    }).join('');
  }

  function _homeMatchesFilter(c) {
    const chapters = _capNonEsclusi(c);
    const total    = _totCap(c);
    const exported = chapters.filter(ch => ch.output_path).length;
    const withData = chapters.filter(ch => ch.form_data || ch.output_path).length;
    const completo = exported >= total;
    if (state.homeFilter === 'completati') return completo;
    if (state.homeFilter === 'in_corso')   return withData > 0 && !completo;
    return true;
  }

  function _applyHomeFilters() {
    const q = (state.homeSearch || '').trim().toLowerCase();
    let list = (state.history || []).filter(_homeMatchesFilter);
    if (q) list = list.filter(c => {
      if ((c.name || '').toLowerCase().includes(q)) return true;
      const { settore, citta } = extractMeta(c);
      return settore.toLowerCase().includes(q) || citta.toLowerCase().includes(q);
    });
    renderClientList(list);
  }

  function onHomeFilter(f) {
    state.homeFilter = f;
    document.querySelectorAll('.home-filter-chips .hchip').forEach(b =>
      b.classList.toggle('active', b.getAttribute('data-hf') === f));
    _applyHomeFilters();
  }

  function onHomeSearch(query) {
    state.homeSearch = query || '';
    _applyHomeFilters();
  }


  async function deleteClient(clientId) {
    if (!confirm('Rimuovere questo cliente dalla lista?\nI documenti Word già generati non verranno eliminati.')) return;
    await call('delete_client', clientId);
    await refreshHistory();
    toast('Cliente rimosso dalla lista', 'info');
  }

  /* ── Drop zone ──────────────────────────────────────────────────────── */
  function onDragOver(e) {
    e.preventDefault();
    document.getElementById('home-dropzone')?.classList.add('dragover-active');
  }

  function onDragLeave(e) {
    document.getElementById('home-dropzone')?.classList.remove('dragover-active');
  }

  function onDrop(e) {
    e.preventDefault();
    document.getElementById('home-dropzone')?.classList.remove('dragover-active');
    const file = e.dataTransfer?.files?.[0];
    if (!file || !file.name.endsWith('.json')) {
      toast('Trascina un file .json valido', 'error');
      return;
    }
    // WebView2 non espone file.path — usa FileReader come fallback
    if (file.path) {
      loadJsonFromPath(file.path);
    } else {
      const reader = new FileReader();
      reader.onload = async evt => {
        showLoading('Lettura JSON…');
        const res = await call('load_json_from_content', file.name, evt.target.result);
        hideLoading();
        if (!res || res.error) { toast(res?.error || 'Errore lettura JSON', 'error'); return; }
        handleJsonLoaded(res);
      };
      reader.readAsText(file);
    }
  }

  async function pickJson() {
    showLoading('Apertura file…');
    const res = await call('open_json_dialog');
    hideLoading();
    if (!res || res.cancelled) return;
    if (res.error) { toast(res.error, 'error'); return; }
    handleJsonLoaded(res);
  }

  // Apre nel browser la cartella Drive dove i tecnici caricano i JSON.
  const TECH_DRIVE_URL = 'https://drive.google.com/drive/folders/1jc25L6Azfpi8zJS7DTwri-qFR7yPK3dh?usp=drive_link';
  async function openTechDrive() {
    const res = await call('open_url', TECH_DRIVE_URL);
    if (res?.error) toast(res.error, 'error');
  }


  /* ══ JSON dei tecnici da Drive (maschera in sovrimpressione) ══════════ */
  const DRIVE_URL = TECH_DRIVE_URL;
  const driveSt = { tipo: 'DVR', clienti: null, filtro: '', ordine: 'az', recenti: 0, lettera: '', cliente: null, sedi: null, caricando: false, err: '' };
  const _MESI_IT = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];

  async function apriDrive(tipo) {
    tipo = tipo === 'RAS' ? 'RAS' : 'DVR';
    const ov = document.getElementById('drv-ov'); if (!ov) return;
    if (driveSt.tipo !== tipo) { driveSt.tipo = tipo; driveSt.clienti = null; driveSt.stato = null; driveSt.filtro = ''; driveSt.recenti = 0; driveSt.lettera = ''; }
    const tt = document.getElementById('drv-title');
    if (tt) tt.textContent = tipo === 'RAS' ? 'RAS dei condomini' : 'JSON dei tecnici';
    ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false');
    driveSt.cliente = null; driveSt.sedi = null; driveSt.err = '';
    document.addEventListener('keydown', _driveKey);
    if (!driveSt.clienti || !driveSt.clienti.length) await _driveCarica(false); else _renderDrive();
    setTimeout(() => document.getElementById('drv-q')?.focus(), 250);
  }
  function driveChiudi() {
    const ov = document.getElementById('drv-ov'); if (!ov) return;
    ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', _driveKey);
  }
  function _driveKey(e) { if (e.key === 'Escape') { driveSt.cliente ? driveIndietro() : driveChiudi(); } }
  async function driveApriBrowser() { const r = await call('open_url', DRIVE_URL); if (r?.error) toast(r.error, 'error'); }
  async function driveApriClienteBrowser() {
    if (!driveSt.cliente) return;
    const r = await call('open_url', 'https://drive.google.com/drive/folders/' + driveSt.cliente.id);
    if (r?.error) toast(r.error, 'error');
  }
  async function driveApriUrl(id) { const r = await call('open_url', 'https://drive.google.com/drive/folders/' + id); if (r?.error) toast(r.error, 'error'); }
  async function driveAggiorna() { driveSt.cliente = null; driveSt.sedi = null; await _driveCarica(true); }
  let _drvTimer = null;
  async function _driveCarica(forza) {
    driveSt.caricando = !driveSt.clienti; driveSt.err = ''; _renderDrive();
    const r = await call('drive_clienti', !!forza, driveSt.tipo);
    if (!r || r.error) { driveSt.caricando = false; driveSt.err = r?.error || 'Impossibile leggere Drive.'; _renderDrive(); return; }
    _driveApplica(r);
  }
  function _driveApplica(r) {
    driveSt.stato = r.stato || {};
    if (r.scansionato || !driveSt.stato.attiva) { driveSt.clienti = r.clienti || []; driveSt.nascosti = r.nascosti || 0; }
    driveSt.caricando = false;
    clearTimeout(_drvTimer);
    if (driveSt.stato.attiva) _drvTimer = setTimeout(_drivePoll, 1000);
    if (!driveSt.cliente && document.getElementById('drv-ov')?.classList.contains('open')) {
      // non rifare la pagina mentre l'utente scrive: aggiorno solo barra e lista
      if (document.getElementById('drive-lista')) { _renderDriveBarra(); _renderDriveLista(true); }
      else _renderDrive();
    }
  }
  async function _drivePoll() {
    if (!document.getElementById('drv-ov')?.classList.contains('open')) { _drvTimer = setTimeout(_drivePoll, 2000); return; }
    const r = await call('drive_stato', driveSt.tipo);
    if (r && !r.error) _driveApplica(r);
    else _drvTimer = setTimeout(_drivePoll, 2000);
  }
  function _renderDriveBarra() {
    const el = document.getElementById('drv-scan'); if (!el) return;
    const s = driveSt.stato || {};
    if (!s.attiva) { el.style.display = 'none'; return; }
    const p = s.totale ? Math.round(100 * s.fatti / s.totale) : 0;
    el.style.display = 'block';
    el.innerHTML = `<div class="drv-scan-t">Leggo le date di caricamento… ${s.fatti}/${s.totale}</div><div class="drv-scan-bar"><i style="width:${p}%"></i></div>`;
  }
  function driveFiltro(v) { driveSt.filtro = v || ''; _renderDriveLista(); }
  function driveOrdine(v) { driveSt.ordine = v; _renderDrive(); }
  function driveRecenti(g) {
    driveSt.recenti = driveSt.recenti === g ? 0 : g;
    if (driveSt.recenti) driveSt.ordine = 'new';          // negli «ultimi N giorni» prima i più recenti
    _renderDrive();
    if (driveSt.recenti) _driveCarica(false);             // rilegge le date recenti da Drive
  }
  function driveSortMenu(ev) {
    if (ev) ev.stopPropagation();
    const el = document.getElementById('drv-sort2'); if (!el) return;
    const open = !el.classList.contains('open');
    el.classList.toggle('open', open);
    if (open) {
      const chiudi = e => { if (!el.contains(e.target)) { el.classList.remove('open'); document.removeEventListener('click', chiudi, true); } };
      setTimeout(() => document.addEventListener('click', chiudi, true), 0);
    }
  }
  function driveLettera(l) { driveSt.lettera = driveSt.lettera === l ? '' : l; _renderDrive(); }
  async function driveScegli(i) {
    const c = (driveSt.clienti || []).find(x => x.id === i);
    if (!c) return;
    driveSt.cliente = c; driveSt.sedi = null; driveSt.err = ''; driveSt.caricando = true; _renderDrive();
    const r = await call('drive_cartelle', c.id, driveSt.tipo);
    driveSt.caricando = false;
    if (!r || r.error) driveSt.err = r?.error || 'Errore nella ricerca.';
    else driveSt.sedi = r.sedi;
    _renderDrive();
  }
  function driveIndietro() { driveSt.cliente = null; driveSt.sedi = null; driveSt.err = ''; _renderDrive(); }
  async function driveScarica(fid, nome, ckid, vbid) {
    showLoading((ckid || vbid) ? 'Download del JSON e dei PDF del sopralluogo…' : 'Download del JSON…');
    let res; try { res = await call('drive_scarica', fid, nome, driveSt.tipo, ckid || '', vbid || ''); } catch (e) { res = { error: String(e) }; }
    if (!res || res.error) { hideLoading(); toast(res?.error || 'Download non riuscito', 'error', 7000); return; }
    showLoading('Apertura del cliente…');
    driveChiudi();
    try { await handleJsonLoaded(res); } finally { setTimeout(hideLoading, 150); }
  }
  function _escD(s) { return String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function _dataIt(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!m) return '';
    return `${+m[3]} ${_MESI_IT[+m[2] - 1]} ${m[1]}`;
  }
  function _fa(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!m) return '';
    const g = Math.round((Date.now() - new Date(+m[1], +m[2] - 1, +m[3]).getTime()) / 86400000);
    if (g <= 0) return 'oggi'; if (g === 1) return 'ieri'; if (g < 31) return g + ' giorni fa';
    if (g < 365) return Math.round(g / 30) + (Math.round(g / 30) === 1 ? ' mese fa' : ' mesi fa');
    return Math.round(g / 365) + (Math.round(g / 365) === 1 ? ' anno fa' : ' anni fa');
  }
  const _IC_FOLDER = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
  const _IC_PIN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  const _IC_DL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
  const _IC_FILE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';

  function _renderDrive() {
    const b = document.getElementById('drive-body'); if (!b) return;
    const sub = document.getElementById('drv-sub');
    if (sub) sub.textContent = driveSt.cliente ? driveSt.cliente.nome : (driveSt.tipo === 'RAS' ? 'Scegli il condominio e scarica la checklist RAS caricata dal tecnico' : 'Scegli il cliente e scarica il JSON caricato dal tecnico');
    if (!driveSt.cliente && !driveSt.err && driveSt.stato?.attiva && !(driveSt.clienti && driveSt.clienti.length)) {
      const st = driveSt.stato, p = st.totale ? Math.round(100 * st.fatti / st.totale) : 0;
      b.innerHTML = `<div class="drv-load"><div class="drv-spin"></div>
        <div class="drv-load-t">Preparo l'elenco dei clienti con ${driveSt.tipo}…</div>
        <div class="drv-load-s">Solo la prima volta (qualche minuto): controllo ${st.fatti}/${st.totale} clienti su Drive</div>
        <div class="drv-scan-bar" style="width:min(360px,80%)"><i style="width:${p}%"></i></div></div>`; return;
    }
    if (driveSt.caricando) {
      b.innerHTML = `<div class="drv-load"><div class="drv-spin"></div>
        <div class="drv-load-t">${driveSt.cliente ? 'Cerco i file ' + driveSt.tipo + ' di ' + _escD(driveSt.cliente.nome) + '…' : 'Leggo l\'elenco clienti da Drive…'}</div>
        <div class="drv-load-s">Può servire qualche secondo</div></div>`; return;
    }
    if (driveSt.err) {
      b.innerHTML = `<div class="drv-load"><div class="drv-load-t" style="color:#b91c1c">${_escD(driveSt.err)}</div>
        <button class="drv-btn drv-btn--solid" onclick="App.${driveSt.cliente ? 'driveIndietro' : 'driveAggiorna'}()">Riprova</button></div>`; return;
    }
    if (driveSt.cliente) { _renderDriveCliente(b); return; }
    const chip = (lbl, on, fn) => `<button class="drv-chip ${on ? 'on' : ''}" onclick="${fn}">${lbl}</button>`;
    b.innerHTML = `<div class="drv-tools">
        <div class="drv-search"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="drv-q" type="search" autocomplete="off" placeholder="${driveSt.tipo === 'RAS' ? 'Cerca condominio…' : 'Cerca cliente…'}" value="${_escD(driveSt.filtro)}" oninput="App.driveFiltro(this.value)"></div>
        <div class="drv-sort2" id="drv-sort2">
          <button type="button" class="drv-sort2-b" onclick="App.driveSortMenu(event)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16"/><path d="m3 16 4 4 4-4"/><path d="M17 20V4"/><path d="m13 8 4-4 4 4"/></svg>
            <span>${({ az: 'A → Z', za: 'Z → A', new: 'Più recenti', old: 'Meno recenti' })[driveSt.ordine] || 'A → Z'}</span>
            <svg class="drv-sort2-c" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="drv-sort2-m">${[['az', 'A → Z'], ['za', 'Z → A'], ['new', 'Più recenti'], ['old', 'Meno recenti']].map(([k, l]) =>
            `<button type="button" class="${driveSt.ordine === k ? 'on' : ''}" onclick="App.driveOrdine('${k}')">${l}</button>`).join('')}</div>
        </div>
        <button class="drv-btn" onclick="App.driveAggiorna()" title="Rilegge l'elenco da Drive">↻ Aggiorna</button>
      </div>
      <div class="drv-chips">
        ${chip('Tutti', !driveSt.recenti, 'App.driveRecenti(0)')}${chip('Ultimi 7 giorni', driveSt.recenti === 7, 'App.driveRecenti(7)')}${chip('Ultimi 30 giorni', driveSt.recenti === 30, 'App.driveRecenti(30)')}
      </div>
      <div id="drv-scan" class="drv-scan" style="display:none"></div>
      <div id="drive-lista" class="drv-list"></div>`;
    _renderDriveBarra(); _renderDriveLista();
  }

  function _renderDriveLista(noAnim) {
    const l = document.getElementById('drive-lista'); if (!l) return;
    const q = driveSt.filtro.trim().toLowerCase();
    let v = (driveSt.clienti || []).filter(c => !q || c.nome.toLowerCase().includes(q));
    if (driveSt.lettera) v = v.filter(c => c.nome.trim().toUpperCase().startsWith(driveSt.lettera));
    if (driveSt.recenti) {
      const lim = new Date(Date.now() - driveSt.recenti * 86400000).toISOString().slice(0, 10);
      v = v.filter(c => (c.ultimo || '') >= lim);
    }
    const cmp = {
      new: (a, b) => (b.ultimo || '').localeCompare(a.ultimo || '') || a.nome.localeCompare(b.nome, 'it'),
      old: (a, b) => (!a.ultimo - !b.ultimo) || (a.ultimo || '').localeCompare(b.ultimo || '') || a.nome.localeCompare(b.nome, 'it'),
      az: (a, b) => a.nome.localeCompare(b.nome, 'it'), za: (a, b) => b.nome.localeCompare(a.nome, 'it'),
    }[driveSt.ordine];
    v = v.slice().sort(cmp);
    if (!v.length) { l.innerHTML = `<div class="drv-empty">${(driveSt.clienti || []).length ? 'Nessun cliente trovato con questi filtri.' : (driveSt.tipo === 'RAS' ? 'Nessun cliente con cartella «… RAS» su Drive (per ora). Rinomina la cartella del condominio aggiungendo RAS alla fine, poi premi Aggiorna.' : 'Nessun cliente trovato.')}</div>`; return; }
    l.innerHTML = v.slice(0, 150).map((c, i) => `<button class="drv-row" style="${noAnim ? 'animation:none' : 'animation-delay:' + Math.min(i, 14) * 22 + 'ms'}" data-id="${_escD(c.id)}" onclick="App.driveScegli(this.dataset.id)">
        <span class="drv-row-ic">${_IC_FOLDER}</span><span class="drv-row-n">${_escD(c.nome)}</span>
        ${c.ultimo ? `<span class="drv-row-d" title="Data dell'ultimo caricamento">Caricato il ${_escD(_dataIt(c.ultimo))}</span>` : ''}
        
        <svg class="drv-row-go" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>`).join('');
  }

  function _renderDriveCliente(b) {
    const c = driveSt.cliente, sedi = driveSt.sedi || [];
    const nJ = sedi.reduce((n, s) => n + s.file.length, 0);
    let h = `<div class="drv-clhead">
        <button class="drv-btn" onclick="App.driveIndietro()">← Tutti i clienti</button>
        <div class="drv-clhead-n"><div class="drv-clhead-t">${_escD(c.nome)}</div>
          <div class="drv-clhead-s">${sedi.length ? `${sedi.length} ${sedi.length === 1 ? 'sede' : 'sedi'} · ${nJ} JSON disponibili` : 'Nessun JSON disponibile'}</div></div>
        <button class="drv-btn" onclick="App.driveApriClienteBrowser()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          Apri il cliente nel browser</button></div>`;
    if (!sedi.length) {
      h += `<div class="drv-empty"><b>Questo cliente non è gestibile dal software.</b><br>${driveSt.tipo === 'RAS' ? 'Non ha nessun file RAS (JSON o ZIP).' : 'Non ha nessuna cartella DVR con un JSON.'}</div>`;
    } else {
      if (sedi.length > 1) h += `<div class="drv-hint">Questo cliente ha più sedi: scegli quella che ti serve.</div>`;
      h += `<div class="drv-sedi">` + sedi.map((s, si) => `<div class="drv-sede" style="animation-delay:${si * 70}ms">
          <div class="drv-sede-h"><span class="drv-sede-ic">${_IC_PIN}</span>
            <div class="drv-sede-tx"><div class="drv-sede-via">${_escD(s.indirizzo)}</div>
              <div class="drv-sede-m">${s.anno ? `<span class="drv-tag">Anno ${_escD(s.anno)}</span>` : ''}<span class="drv-tag drv-tag--g">${s.file.length} ${s.file.length === 1 ? 'JSON' : 'JSON'}</span></div></div>
            <button class="drv-btn drv-btn--sm" data-id="${_escD(s.dvr_id)}" onclick="App.driveApriUrl(this.dataset.id)" title="Apre la cartella di questa sede nel browser">Apri cartella</button></div>
          <div class="drv-files">` + s.file.map((f, k) => `<div class="drv-file ${k === 0 ? 'top' : ''}">
              <span class="drv-file-ic">${_IC_FILE}</span>
              <div class="drv-file-tx"><div class="drv-file-d">${_escD(_dataIt(f.data) || f.nome)}${k === 0 ? '<span class="drv-tag drv-tag--ok">Più recente</span>' : ''}</div>
                <div class="drv-file-n">${_escD(f.nome)}${f.data ? ' · ' + _escD(_fa(f.data)) : ''}</div></div>
              <button class="drv-btn ${k === 0 ? 'drv-btn--solid' : ''}" data-fid="${_escD(f.id)}" data-nome="${_escD(f.nome)}" data-ck="${_escD(f.checklist_id || '')}" data-vb="${_escD(f.verbale_id || '')}"
                onclick="App.driveScarica(this.dataset.fid, this.dataset.nome, this.dataset.ck, this.dataset.vb)">${_IC_DL} Scarica e apri</button></div>`).join('') + `</div></div>`).join('') + `</div>`;
    }
    b.innerHTML = h;
  }

  async function loadJsonFromPath(path) {
    showLoading('Lettura JSON…');
    const res = await call('load_json_from_path', path);
    hideLoading();
    if (!res || res.error) { toast(res?.error || 'Errore lettura JSON', 'error'); return; }
    handleJsonLoaded(res);
  }

  async function _apriRasDaJson(res) {
    state.ras.cartella = res.cartella;
    state.ras.riep = res.riepilogo;
    showView('ras');
    const r = await call('ras_elenco');
    state.ras.recenti = (r && r.pacchetti) || [];
    _renderRas();
    toast('Checklist RAS riconosciuta: apro la sezione RAS', 'success');
  }

  function handleJsonLoaded(res) {
    if (res && res.ras) { _apriRasDaJson(res); return; }
    state.jsonRaw       = res.json_raw;
    state.extracted     = res.extracted;
    state.autoFields    = res.assessment?.auto || {};
    state.manualFields  = res.assessment?.manual || [];
    state.tablePrefill  = res.assessment?.table_prefill || {};
    state.currentChapter = '1';
    state.fromClientView = false;

    // Controlla se il cliente esiste già nella history
    const existing = state.history.find(c => c.json_path === res.path);
    state.currentClient = existing || {
      id:        null,
      name:      res.name,
      json_path: res.path,
      chapters:  [],
    };
    // Cliente originato da template: spunte per-capitolo ("Usa i dati del
    // template per questo capitolo"). Default accese; scelte salvate rispettate.
    state.currentClient.da_template = !!res.da_template;
    if (!state.currentClient.usa_template_cap) {
      state.currentClient.usa_template_cap = {};
    }
    if (!state.currentClient.capitoli_esclusi) {
      state.currentClient.capitoli_esclusi = {};
    }

    showImportSuccess();
  }

  // La spunta del capitolo è accesa? (default: sì per i clienti template)
  function _usaTemplateCap(cid) {
    return !!state.currentClient?.da_template &&
           state.currentClient?.usa_template_cap?.[String(cid)] !== false;
  }

  // Il capitolo è stato escluso per questo cliente (non pertinente)?
  function _isCapEscluso(cid) {
    return !!state.currentClient?.capitoli_esclusi?.[String(cid)];
  }

  // Lista degli id dei capitoli ATTIVI e NON esclusi (per navigazione/export)
  function _capitoliDaCompilare() {
    return (state.chaptersCache || [])
      .filter(c => c.active && !_isCapEscluso(c.id))
      .map(c => c.id);
  }

  async function onToggleCapitoloEscluso(cid) {
    if (!state.currentClient) return;
    if (!state.currentClient.capitoli_esclusi) state.currentClient.capitoli_esclusi = {};
    const key = String(cid);
    const nuovo = !state.currentClient.capitoli_esclusi[key];
    if (nuovo) state.currentClient.capitoli_esclusi[key] = true;
    else delete state.currentClient.capitoli_esclusi[key];
    await call('imposta_capitolo_escluso',
               state.currentClient.json_path || '', key, nuovo);
    renderChaptersList(state.currentClient);
  }

  // Quali capitoli hanno dati precompilabili dal template?
  function _chapterHasTemplateData(cid) {
    const d = state.jsonRaw || {};
    const gruppi = d.ciclo_lavoro?.gruppi || [];
    const locali = d.luoghi_lavoro?.locali || [];
    const fogli = d.fogli_calcolo || [];
    switch (String(cid)) {
      case '1':  return !!d.anagrafica?.codice_tariffa;
      case '2':  return gruppi.some(g => (g.valutazioni_pxd || []).length);
      case '3':  return locali.some(l => (l.valutazioni_pxd || []).length);
      case '6':  return fogli.some(f => /sollev|trasporto|traino/i.test(f.file || ''));
      case '10': return fogli.some(f => f.capitolo === 10 || /rumore/i.test(f.file || ''));
      case '11': return fogli.some(f => /vibra|mano brac|corpo intero/i.test(f.file || ''));
      default:   return false;
    }
  }

  function showImportSuccess() {
    const ext  = state.extracted || {};
    const raw  = state.jsonRaw   || {};
    const name = state.currentClient?.name || ext.ragione_sociale || 'Azienda';

    document.getElementById('import-success-company').textContent = name;

    const parts = [];
    if (ext.indirizzo) parts.push(ext.indirizzo);
    if (ext.tipologia_attivita) parts.push(ext.tipologia_attivita);
    const ndip = ext.numero_dipendenti || raw.anagrafica?.numero_dipendenti;
    if (ndip) parts.push(`${ndip} dipendent${ndip === 1 ? 'e' : 'i'}`);
    document.getElementById('import-success-meta').textContent = parts.join(' · ');

    // Avviso tipo DVR rilevato dal JSON (Super G o normale).
    const notice = document.getElementById('import-type-notice');
    if (notice) {
      const det = _rilevaTipoDvrDalJson(raw);
      const isSuper = det === 'super_g';
      notice.innerHTML = `Dal JSON risulta un <b>DVR ${isSuper ? 'Super G' : 'completo (SGS)'}</b>` +
        ` — potrai confermare o cambiare il tipo nella scheda.`;
      notice.style.display = '';
    }

    const overlay = document.getElementById('import-success-overlay');
    overlay.classList.remove('fade-out');
    overlay.style.display = 'flex';
  }

  async function dismissImportSuccess() {
    const overlay = document.getElementById('import-success-overlay');
    overlay.classList.add('fade-out');
    setTimeout(async () => {
      overlay.style.display = 'none';
      await showClientAfterImport();
    }, 280);
  }

  async function showClientAfterImport() {
    const client = state.currentClient;
    const ext    = state.extracted || {};

    const cdIcon = document.getElementById('cd-icon');
    if (cdIcon) cdIcon.innerHTML = ic('building', 28);
    document.getElementById('cd-name').textContent = client.name;
    document.getElementById('cd-meta').textContent =
      ext.indirizzo || client.json_path || '';

    state.freshImport = true;
    _renderTemplateToggle(client);      // spunta "Usa i dati del template"
    await renderChaptersList(client, true);
    _renderDvrTypeBar(client);
    setClientSection('menu');
    showView('client');
  }

  function resetDropzone() {
    document.getElementById('home-dropzone')?.classList.remove('dragover-active');
  }

  /* ── Client detail ──────────────────────────────────────────────────── */
  async function showClient(clientId, sezione) {
    const client = state.history.find(c => c.id === clientId);
    if (!client) return;
    state.currentClient = client;
    // Capitoli non pertinenti esclusi in automatico (es. 6B senza traino/spinta nel JSON)
    try {
      const r = await call('valuta_capitoli_auto', client.json_path || '');
      if (r && r.capitoli_esclusi) client.capitoli_esclusi = r.capitoli_esclusi;
    } catch (e) {}

    // Azzera lo stato residuo del cliente precedente (verrà ricaricato dal JSON
    // del cliente corrente al bisogno). Evita dati incrociati tra clienti.
    state.jsonRaw = null; state.extracted = null;
    state.autoFields = {}; state.manualFields = []; state.tablePrefill = {};
    state.formValues = {}; state.inailSelected = null; state.checklistDraft = null;

    // Icona con iniziali
    const parts = (client.name || 'AZ').trim().split(/\s+/);
    const initials = parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : (client.name || 'AZ').substring(0, 2).toUpperCase();
    const cdIcon = document.getElementById('cd-icon');
    if (cdIcon) {
      cdIcon.style.cssText = 'font-size:18px;font-weight:800;letter-spacing:.02em';
      cdIcon.textContent = initials;
    }

    document.getElementById('cd-name').textContent = client.name;
    const date = new Date(client.created_at).toLocaleDateString('it-IT', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
    const { settore, citta } = extractMeta(client);
    const metaParts = [settore, citta, `creato il ${date}`].filter(Boolean);
    document.getElementById('cd-meta').textContent = metaParts.join(' · ');

    // Avanzamento → anello di progresso (capitoli con dati / capitoli pertinenti)
    const TOTAL_CAP = _totCap(client);
    const withData = _capNonEsclusi(client).filter(ch => ch.form_data || ch.output_path).length;
    const done = Math.min(withData, TOTAL_CAP);
    const pct = Math.round(done / TOTAL_CAP * 100);
    const ringFg = document.getElementById('cd-ring-fg');
    if (ringFg) {
      const C = 2 * Math.PI * 19;                 // circonferenza r=19
      ringFg.style.strokeDasharray = C.toFixed(1);
      setTimeout(() => { ringFg.style.strokeDashoffset = (C * (1 - pct / 100)).toFixed(1); }, 80);
    }
    const pctEl = document.getElementById('cd-ring-pct');
    const cntEl = document.getElementById('cd-ring-count');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (cntEl) cntEl.textContent = `${done}/${TOTAL_CAP}`;
    const heroFill = document.getElementById('cd-hero-fill');
    if (heroFill) setTimeout(() => { heroFill.style.width = `${pct}%`; }, 80);

    _renderTemplateToggle(client);
    _renderClientSteps(client, done, TOTAL_CAP);
    _renderChapterFilterBar(client);
    renderChaptersList(client, true);   // anima solo all'ingresso nella vista
    _renderDvrTypeBar(client);
    setClientSection(sezione || 'menu');
    showView('client');
  }

  /* ── Tipo DVR + sezioni della scheda cliente ───────────────────────── */
  const DVR_TYPES = {
    completo: { label: 'DVR Completo', note: 'allegati 0–30' },
    super_g:  { label: 'DVR Super G',  note: 'allegati 0–33' },
    e:        { label: 'DVR E',        note: 'allegati 0–33' },
  };

  // Il JSON indica SOLO super G / normale: la scelta finale la fa il tecnico.
  function _rilevaTipoDvrDalJson(raw) {
    const t = String(raw?.meta?.tipo_dvr || raw?.tipo_dvr || '').toLowerCase();
    return t.includes('super') ? 'super_g' : 'normale';
  }

  function _tipoDvrCliente(client) {
    if (client?.tipo_dvr) return client.tipo_dvr;           // scelta salvata
    const det = _rilevaTipoDvrDalJson(state.jsonRaw || {}); // default dal JSON
    return det === 'super_g' ? 'super_g' : 'completo';
  }

  const _CHEVRON_DOWN = '<svg class="dvr-chip-ch" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  const _CHEVRON_UP = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';

  // Cambio di stato (chip ⇄ esteso) con altezza animata: niente salto del contenuto sottostante.
  function _renderDvrTypeBarAnim(client) {
    const bar = document.getElementById('dvr-type-bar');
    if (!bar || bar.style.display === 'none') { _renderDvrTypeBar(client); return; }
    const h0 = bar.offsetHeight;
    _renderDvrTypeBar(client);
    const h1 = bar.offsetHeight;
    if (!h0 || h0 === h1) return;
    bar.style.overflow = 'hidden'; bar.style.height = h0 + 'px'; bar.style.transition = 'none';
    void bar.offsetHeight;
    bar.style.transition = 'height .26s cubic-bezier(.4,0,.2,1)'; bar.style.height = h1 + 'px';
    const fine = () => { bar.style.height = ''; bar.style.overflow = ''; bar.style.transition = ''; bar.removeEventListener('transitionend', fine); };
    bar.addEventListener('transitionend', fine);
    setTimeout(fine, 400);
  }

  function _renderDvrTypeBar(client) {
    const bar = document.getElementById('dvr-type-bar');
    if (!bar) return;
    const cur = _tipoDvrCliente(client);
    const info = DVR_TYPES[cur] || DVR_TYPES.completo;
    const hasRaw = !!(state.jsonRaw && Object.keys(state.jsonRaw).length);
    const det = _rilevaTipoDvrDalJson(state.jsonRaw || {});
    const detLabel = det === 'super_g' ? 'Super G' : 'normale';

    if (!state.dvrTypeExpanded) {
      // Compatto: chip con il tipo selezionato, cliccabile per espandere.
      bar.className = 'dvr-type-bar dvr-type-bar--chip';
      bar.innerHTML =
        `<button class="dvr-chip" onclick="App.toggleDvrType()" title="Cambia tipo di DVR">
           <span class="dvr-chip-k">Tipo DVR</span>
           <span class="dvr-chip-v">${info.label}<small>${info.note}</small></span>
           ${_CHEVRON_DOWN}
         </button>`;
      bar.style.display = '';
      return;
    }

    // Esteso: scelta completa tra i 3 tipi.
    bar.className = 'dvr-type-bar';
    const detHtml = hasRaw
      ? `<span class="dvr-type-det">Dal JSON: <b>${detLabel}</b> — scegli il tipo</span>`
      : '';
    const btns = _segHtml(Object.entries(DVR_TYPES).map(([k, v]) =>
      ({ label: v.label, pressed: k === cur, onclick: `App.onPickTipoDvr('${k}')`, attrs: ` title="${escAttr(v.note)}"` })), { label: 'Tipo di DVR' });
    bar.innerHTML =
      `<div class="dvr-type-head"><span>Tipo di DVR</span>${detHtml}
         <button class="dvr-type-collapse" onclick="App.toggleDvrType()" title="Comprimi">${_CHEVRON_UP}</button></div>
       <div class="dvr-type-opts">${btns}</div>`;
    bar.style.display = '';
  }

  async function onToggleCap2Semplificato(val) {
    if (!state.currentClient) return;
    state.currentClient.cap2_semplificato = !!val;
    _segSet(document.getElementById('cap2-simp-seg'), val ? 0 : 1);
    const jp = state.currentClient.json_path;
    if (jp) {
      try { await call('imposta_cap2_semplificato', jp, !!val); } catch (e) {}
    }
    toast(val ? 'Cap 2 semplificato attivato per questo cliente'
              : 'Cap 2 standard ripristinato', 'success', 2600);
  }

  function toggleDvrType() {
    state.dvrTypeExpanded = !state.dvrTypeExpanded;
    if (state.currentClient) _renderDvrTypeBarAnim(state.currentClient);
  }

  async function onPickTipoDvr(tipo) {
    if (!state.currentClient || !DVR_TYPES[tipo]) return;
    state.currentClient.tipo_dvr = tipo;
    // Dopo la scelta del tipo il selettore si richiude (con animazione) per non
    // occupare spazio, in tutti gli elementi del DVR.
    if (DVR_SECTIONS.includes(state.clientSection)) {
      state.dvrTypeExpanded = false;
    }
    _renderDvrTypeBarAnim(state.currentClient);
    const jp = state.currentClient.json_path;
    if (jp) {
      try {
        const r = await call('imposta_tipo_dvr', jp, tipo);
        // Se gli allegati erano già stati generati, vengono rigenerati per il
        // nuovo tipo (es. super_g → compaiono 31/32/33).
        if (r && r.allegati_rigenerati) {
          toast('Allegati rigenerati per il nuovo tipo di DVR', 'success', 3500);
        }
      } catch (e) {}
    }
    // Propaga: cambiando tipo cambia la struttura di capitoli e allegati.
    // (dopo l'animazione di chiusura, così la pagina non scatta)
    await new Promise(r => setTimeout(r, 280));
    try {
      await renderChaptersList(state.currentClient);
      _renderChapterFilterBar(state.currentClient);
      _renderClientSteps(state.currentClient,
        _capNonEsclusi(state.currentClient).filter(ch => ch.form_data || ch.output_path).length,
        _totCap(state.currentClient));
      if (state.clientSection === 'allegati') _renderAllegatiIndex();
    } catch (e) {}
  }


  /* ── RAS: Relazione Annuale Sicurezza condomini ────────────────────────── */
  state.ras = state.ras || { cartella: '', riep: null, recenti: [] };

  // Moduli disponibili per il cliente: DVR sempre; RAS solo se esiste un JSON RAS dello stesso nome.
  async function _aggiornaModuli() {
    const nome = state.currentClient?.name || '';
    let r = null;
    try { r = await call('moduli_cliente', nome); } catch (e) {}
    const ras = !!(r && r.ras);
    state.modRasCartella = ras ? r.ras_cartella : '';
    const it = document.querySelector('.cxacc-item[data-mod="ras"]');
    if (!it) return;
    it.classList.toggle('cxacc-item--off', !ras);
    if (!ras) it.classList.remove('open');
    it.querySelector('.cxmenu-group-ic')?.classList.toggle('cxmenu-group-ic--soon', !ras);
    const chip = document.getElementById('mod-ras-chip'); if (chip) chip.style.display = ras ? 'none' : '';
  }

  async function apriRasCliente() {
    const cart = state.modRasCartella;
    await apriRas();
    const i = (state.ras.recenti || []).findIndex(p => p.cartella === cart);
    if (i >= 0) await rasApriRecente(i);
  }

  async function apriRas() {
    _ricordaProvenienza();
    showView('ras');
    const r = await call('ras_elenco');
    state.ras.recenti = (r && r.pacchetti) || [];
    _renderRas();
  }

  async function rasScegli() {
    showLoading('Caricamento JSON RAS…');
    let res;
    try { res = await call('ras_apri_dialog'); } finally { hideLoading(); }
    if (!res || res.cancelled) return;
    if (res.error) { toast(res.error, 'error', 6000); return; }
    state.ras.cartella = res.cartella;
    state.ras.riep = res.riepilogo;
    const r = await call('ras_elenco');
    state.ras.recenti = (r && r.pacchetti) || [];
    _renderRas();
    toast('JSON RAS caricato', 'success');
  }

  async function rasApriRecente(i) {
    const p = (state.ras.recenti || [])[i];
    if (!p) return;
    const res = await call('ras_carica', p.cartella);
    if (!res || res.error) { toast(res?.error || 'JSON non leggibile', 'error'); return; }
    state.ras.cartella = res.cartella;
    state.ras.riep = res.riepilogo;
    _renderRas();
  }

  function rasChiudi() {
    state.ras.cartella = '';
    state.ras.riep = null;
    _renderRas();
  }

  let _rasSaveT = null;
  function rasCampo(k, v) {
    const r = state.ras.riep; if (!r) return;
    if (k === 'anno_riferimento') v = v === '' ? '' : (parseInt(v, 10) || v);
    r.identificazione[k] = v;
    clearTimeout(_rasSaveT);
    _rasSaveT = setTimeout(() => {
      call('ras_salva_dati', state.ras.cartella, r.identificazione).catch(() => {});
    }, 500);
  }

  async function rasGenera() {
    if (!state.ras.cartella) return;
    try { await call('ras_salva_dati', state.ras.cartella, state.ras.riep.identificazione); } catch (e) {}
    showLoading('Generazione documenti RAS…');
    let res;
    try { res = await call('ras_genera', state.ras.cartella, true); } finally { hideLoading(); }
    if (!res || res.error) { toast(res?.error || 'Errore generazione RAS', 'error', 7000); return; }
    const man = res.foto_mancanti || [];
    toast(`Generati ${res.file.length} documenti` + (man.length ? ` · ${man.length} foto da inserire a mano nel Word` : ''),
          man.length ? 'warning' : 'success', 6000);
    state.ras.ultimo = res;
    _renderRas();
  }

  async function rasApriCartella() {
    const res = await call('ras_apri_cartella', state.ras.cartella);
    if (res && res.error) toast(res.error, 'error');
  }

  function _rasIn(k, lab, v, tipo) {
    return `<label class="ras-f"><span>${lab}</span>
      <input type="${tipo || 'text'}" value="${escAttr(v == null ? '' : v)}"
        oninput="App.rasCampo('${k}', this.value)"></label>`;
  }

  function _renderRas() {
    const box = document.getElementById('ras-body');
    if (!box) return;
    const st = state.ras;
    if (!st.cartella || !st.riep) {
      const rec = (st.recenti || []).map((p, i) => `
        <button class="ras-rec" onclick="App.rasApriRecente(${i})">
          <b>${escHtml(p.nome)}</b>
          <span>${new Date(p.modificato * 1000).toLocaleDateString('it-IT')}</span>
        </button>`).join('');
      box.innerHTML = `
        <div class="ras-empty">
          <div class="ras-empty-t">Nessun JSON RAS caricato</div>
          <div class="ras-empty-s">Premi «Carica JSON RAS» e scegli il file .json esportato dalla checklist.
            Le foto non si importano: nel Word trovi un segnaposto da sostituire a mano.</div>
        </div>
        ${rec ? `<div class="dash-panel ras-panel"><div class="panel-head"><span class="panel-t">JSON già caricati</span></div>
          <div class="ras-recs">${rec}</div></div>` : ''}`;
      return;
    }
    const r = st.riep, id = r.identificazione || {};
    const fasce = [['<12', 'Inferiore a 12 m'], ['12-24', '12 – 24 m (LP0)'], ['24-54', '24 – 54 m (LP1)'],
                   ['54-80', '54 – 80 m (LP2)'], ['>80', 'Superiore a 80 m (LP3)']];
    const optF = fasce.map(([v, t]) =>
      `<option value="${escAttr(v)}" ${String(id.altezza_antincendio) === v ? 'selected' : ''}>${t}</option>`).join('');
    const dataIso = String(id.data_emissione || '').slice(0, 10);
    const sez = (r.sezioni || []).map(x => `
      <tr><td>${escHtml(x.rif)}</td><td>${escHtml(x.titolo)}</td>
        <td>${x.presente === true ? 'Sì' : x.presente === false ? 'No' : '—'}</td>
        <td>${x.misure}</td><td class="${x.no ? 'ras-bad' : ''}">${x.no}</td>
        <td>${x.nc || ''}</td><td>${x.foto || ''}</td></tr>`).join('');
    const forn = (r.fornitori || []).map(f =>
      `<li>${escHtml(f.impresa || 'Impresa')} <span>${escHtml(f.data || '')}</span></li>`).join('');
    const ult = st.ultimo && st.ultimo.file ? `
      <div class="ras-done">Documenti generati:
        ${st.ultimo.file.map(f => `<div>${escHtml(f.split(/[\\/]/).pop())}</div>`).join('')}
        <button class="alg-btn" onclick="App.rasApriCartella()">Apri cartella</button></div>` : '';
    box.innerHTML = `
      <div class="ras-top">
        <div class="ras-name">${escHtml(id.nome || 'Condominio')}</div>
        <button class="alg-btn" onclick="App.rasChiudi()">Cambia JSON</button>
        <button class="alg-btn alg-btn--solid" onclick="App.rasGenera()">Genera documenti RAS</button>
      </div>
      <div class="ras-kpi">
        <div><b>${r.misure}</b><span>Misure</span></div>
        <div class="${r.non_attuate ? 'ras-kpi-bad' : ''}"><b>${r.non_attuate}</b><span>Non attuate</span></div>
        <div><b>${r.non_compilate}</b><span>Non compilate</span></div>
        <div><b>${r.foto_da_inserire || 0}</b><span>Foto da inserire a mano</span></div>
        <div><b>${(r.fornitori || []).length}</b><span>Fornitori</span></div>
      </div>
      ${ult}
      <div class="dash-panel ras-panel"><div class="panel-head"><span class="panel-t">Dati generali (modificabili)</span></div>
        <div class="ras-grid">
          ${_rasIn('nome', 'Condominio', id.nome)}
          ${_rasIn('scala', 'Scala', id.scala)}
          ${_rasIn('via_civico', 'Via e numero', id.via_civico || id.indirizzo)}
          ${_rasIn('cap', 'CAP', id.cap)}
          ${_rasIn('comune', 'Comune', id.comune)}
          ${_rasIn('provincia', 'Provincia', id.provincia)}
          ${_rasIn('amministratore', 'Amministratore', id.amministratore)}
          ${_rasIn('anno_riferimento', 'Anno', id.anno_riferimento, 'number')}
          ${_rasIn('data_emissione', 'Data emissione', dataIso, 'date')}
          <label class="ras-f"><span>Altezza antincendio</span>
            <select onchange="App.rasCampo('altezza_antincendio', this.value)"><option value="">—</option>${optF}</select></label>
        </div>
      </div>
      <div class="dash-panel ras-panel"><div class="panel-head"><span class="panel-t">Punti di controllo</span></div>
        <div class="ras-tw"><table class="ras-t"><thead><tr><th>Rif.</th><th>Punto</th><th>Presente</th>
          <th>Misure</th><th>No</th><th>N.C.</th><th>Foto</th></tr></thead><tbody>${sez}</tbody></table></div>
      </div>
      ${forn ? `<div class="dash-panel ras-panel"><div class="panel-head"><span class="panel-t">Fornitori verificati
        (una checklist ciascuno)</span></div><ul class="ras-forn">${forn}</ul></div>` : ''}`;
  }

  function setClientSection(name) {
    const panes = {
      menu: 'sec-menu', capitoli: 'sec-capitoli', allegati: 'sec-allegati',
      haccp: 'sec-haccp', ras: 'sec-ras', piano: 'sec-piano', lettera: 'sec-lettera',
      cantieri: 'sec-cantieri', commerciale: 'sec-commerciale',
    };
    Object.entries(panes).forEach(([sec, id]) => {
      const el = document.getElementById(id);
      if (el) el.style.display = (sec === name) ? '' : 'none';
    });
    // La barra schede è nascosta sul menu, visibile dentro una sezione.
    const tabs = document.getElementById('client-sections');
    if (tabs) tabs.style.display = 'none';   // slider rimosso: si torna al menu con «Indietro»
    const bt = document.getElementById('cx-back-t');
    if (bt) bt.textContent = (name === 'menu') ? 'Tutti i DVR' : 'Cosa vuoi gestire?';
    document.querySelectorAll('#client-sections .cx-tab').forEach(t => {
      t.classList.toggle('cx-tab--active', t.dataset.sec === name);
    });
    state.clientSection = name;
    if (name === 'lettera') _vbAggiorna(); else document.body.classList.remove('vb-open');
    if (name === 'menu') _aggiornaModuli();
    // Il selettore Tipo DVR e le 3 fasi (Controlla dati / Compila capitoli /
    // Genera DVR) compaiono SOLO dentro un elemento del DVR (Capitoli, Allegati,
    // Piano, Lettera), NON sul menu "Cosa vuoi gestire?" né su HACCP/RAS.
    // Feedback 2026-11-14. All'ingresso il Tipo DVR è espanso; si comprime con
    // animazione appena si sceglie il tipo o appena si scorre la pagina.
    const inDvr = DVR_SECTIONS.includes(name);
    const bar = document.getElementById('dvr-type-bar');
    const steps = document.getElementById('cd-steps');
    if (steps) steps.style.display = inDvr ? '' : 'none';
    if (inDvr) {
      state.dvrTypeExpanded = true;
      if (state.currentClient) _renderDvrTypeBar(state.currentClient);
      _armDvrScrollCollapse();
    } else if (bar) {
      bar.style.display = 'none';
    }
    if (name === 'allegati') _renderAllegatiIndex();
    if (name === 'piano') _renderPianoSection();
    if (name === 'lettera') _renderLetteraSection();
  }

  function backClient() {
    if (state.clientSection && state.clientSection !== 'menu') setClientSection('menu');
    else showHome();
  }

  const DVR_SECTIONS = ['capitoli', 'allegati', 'piano', 'lettera'];

  // Collassa il selettore Tipo DVR (da esteso a chip) appena si scorre la pagina,
  // così non occupa spazio mentre si lavora. Listener unico in cattura (prende
  // anche gli scroll annidati). Si attiva solo dentro un elemento del DVR.
  function _armDvrScrollCollapse() {
    if (state._dvrScrollArmed) return;
    state._dvrScrollArmed = true;
    window.addEventListener('scroll', () => {
      if (!state.dvrTypeExpanded) return;
      if (!DVR_SECTIONS.includes(state.clientSection)) return;
      state.dvrTypeExpanded = false;
      if (state.currentClient) _renderDvrTypeBar(state.currentClient);
    }, true);
  }

  async function generaAllegati() {
    const client = state.currentClient;
    const jp = client?.json_path;
    if (!jp) { toast('Apri un cliente con un JSON per generare gli allegati', 'error'); return; }
    const tipo = _tipoDvrCliente(client);
    // Super G / E: la segnaletica (Allegato 32) la compila il tecnico nella
    // maschera a tutto schermo; alla chiusura si salva e si generano gli allegati.
    if (tipo === 'super_g' || tipo === 'e') {
      await _openAlg32Fullscreen();
      return;
    }
    await _doGeneraAllegati(tipo);
  }

  async function _doGeneraAllegati(tipo) {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    showLoading('Generazione allegati…');
    const res = await call('genera_allegati', jp, tipo, true);  // apre la cartella
    hideLoading();
    if (!res || res.error) { toast(res?.error || 'Errore generazione allegati', 'error'); return; }
    state.allegatiFolder = res.cartella || '';
    const nerr = (res.errori || []).length;
    const nman = (res.mantenuti || []).length;
    toast(`Allegati generati: ${res.n_totali} file (${res.n_compilati} compilati)`
          + (nman ? ` · ${nman} modificati a mano mantenuti` : '')
          + (nerr ? ` · ${nerr} errori` : ''), nerr ? 'error' : 'success', nman ? 6000 : 4000);
  }

  async function esportaAllegatiPdf() {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    showLoading('Esportazione PDF… (può richiedere qualche minuto)');
    const res = await call('esporta_allegati_pdf', jp, true);
    hideLoading();
    if (!res || res.error) { toast(res?.error || 'Errore esportazione PDF', 'error'); return; }
    toast(`Esportati ${res.n_pdf} PDF nella sottocartella "PDF"`, 'success', 4000);
  }

  // Indice allegati con includi/escludi (il tecnico corregge i SI/NO).
  async function _renderAllegatiIndex() {
    const client = state.currentClient;
    const jp = client?.json_path;
    const box = document.getElementById('alg-index');
    if (!box) return;
    if (!jp) { box.innerHTML = ''; return; }
    const tipo = _tipoDvrCliente(client);
    const res = await call('get_allegati_index', jp, tipo);
    if (!res || res.error) { box.innerHTML = ''; return; }
    const rows = (res.allegati || []).map(a => {
      const si = a.stato === 'SI';
      return `<div class="algx-row${si ? '' : ' algx-off'}">
        <span class="algx-n">Allegato ${a.numero}</span>
        <span class="algx-t">${escHtml(a.titolo || '')}</span>
        <span class="algx-sn">${_segSiNo(si, `App.onToggleAllegato(${a.numero},'SI')`, `App.onToggleAllegato(${a.numero},'NO')`, { sm: true, label: `Allegato ${a.numero}` })}</span>
        ${si ? `<button class="alg-open" title="Apri questo allegato" onclick="App.apriAllegatoN(${a.numero})"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></button>` : '<span style="width:24px"></span>'}
        <span class="algx-m" title="impostato a mano">${a.manual ? '•' : ''}</span>
      </div>`;
    }).join('');
    box.innerHTML =
      `<div class="algx-hdr">Allegati da generare — includi/escludi a mano (il <b>•</b> = modificato dal tecnico)</div>
       <div class="algx-list">${rows}</div>`;
  }

  async function apriAllegatoN(numero) {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    const res = await call('apri_allegato_numero', jp, numero);
    if (res?.error) toast(res.error, 'error');
  }

  async function onToggleAllegato(numero, stato) {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    await call('imposta_allegato_override', jp, numero, stato);
    _renderAllegatiIndex();
  }

  async function apriCartellaAllegati() {
    const f = state.allegatiFolder;
    if (!f) { toast('Genera prima gli allegati', 'error'); return; }
    const res = await call('apri_cartella', f);
    if (res?.error) toast(res.error, 'error');
  }

  // Apre un singolo allegato generato.
  async function apriAllegato(fileEnc) {
    const f = state.allegatiFolder;
    if (!f) { toast('Genera prima gli allegati', 'error'); return; }
    const file = decodeURIComponent(fileEnc || '');
    const res = await call('apri_allegato', f, file);
    if (res?.error) toast(res.error, 'error');
  }

  // Pulsante fisso nell'intestazione: apre la cartella Allegati del cliente.
  async function apriCartellaAllegatiCliente() {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    const res = await call('apri_cartella_allegati', jp);
    if (res?.error) { toast(res.error, 'error'); return; }
    if (res?.cartella) state.allegatiFolder = res.cartella;
  }

  /* ── Allegato 32 — maschera segnaletica (a tutto schermo) ─────────────── */
  async function _openAlg32Fullscreen(target) {
    const ov = document.getElementById('alg32-fullscreen');
    const box = document.getElementById('alg32-fs-body');
    if (!ov || !box) return;
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    // #19: la stessa maschera serve sia agli Allegati sia al Piano di intervento
    // (file 05 segnaletica). Il bersaglio decide cosa generare alla chiusura.
    state._alg32Target = (target === 'piano') ? 'piano' : 'allegati';
    const actBtn = ov.querySelector('.alg32-fs-actions .alg-btn--solid');
    if (actBtn) actBtn.textContent = state._alg32Target === 'piano'
      ? 'Salva e genera Piano' : 'Salva e genera allegati';
    ov.style.display = 'flex'; ov.dataset.open = '1';
    box.innerHTML = '<div class="alg32-loading">Caricamento cartelli…</div>';
    try {
      if (!state.alg32Catalog) {
        const c = await call('get_allegato32_catalog');
        state.alg32Catalog = (c && c.ok) ? (c.categorie || []) : [];
        if (!c || !c.ok) { box.innerHTML = `<div class="alg32-loading">${escHtml(c?.error||'Catalogo non disponibile')}</div>`; return; }
      }
      const s = await call('get_allegato32_scelte', jp);
      state.alg32Scelte = (s && s.scelte) ? s.scelte : {};
    } catch (e) {
      box.innerHTML = '<div class="alg32-loading">Errore nel caricamento.</div>'; return;
    }
    _renderAlg32();
  }

  // Chiude la maschera: salva SEMPRE le scelte; se genera=true genera anche gli
  // allegati (così il Word riflette la segnaletica). Richiamata anche tornando
  // alla home (auto-salvataggio).
  async function chiudiAlg32Fullscreen(genera) {
    const ov = document.getElementById('alg32-fullscreen');
    const jp = state.currentClient?.json_path;
    if (jp) { try { await call('salva_allegato32', jp, state.alg32Scelte || {}); } catch (e) {} }
    if (ov) { ov.style.display = 'none'; ov.dataset.open = '0'; }
    if (genera) {
      if (state._alg32Target === 'piano') await _doGeneraPiano();
      else await _doGeneraAllegati(_tipoDvrCliente(state.currentClient));
    }
    state._alg32Target = 'allegati';   // reset al default
  }

  function _alg32CatCount(cat) {
    const sc = state.alg32Scelte || {};
    return (cat.cartelli || []).filter(s => sc[s.id] && sc[s.id].necessario).length;
  }

  function _alg32CatCount(cat) {
    const sc = state.alg32Scelte || {};
    return (cat.cartelli || []).filter(s => sc[s.id] && sc[s.id].necessario).length;
  }

  function _renderAlg32() {
    const box = document.getElementById('alg32-fs-body');
    if (!box) return;
    const cats = state.alg32Catalog || [];
    const sc = state.alg32Scelte || {};
    const cat = cats.map(c => {
      const n = _alg32CatCount(c);
      const cards = (c.cartelli || []).map(s => {
        const on = !!(sc[s.id] && sc[s.id].necessario);
        const label = s.testo || s.descr || '';
        const fig = s.img
          ? `<img class="alg32-big" src="${s.img}" alt="">`
          : `<span class="alg32-big alg32-big--txt">${escHtml(label || 'Cartello')}</span>`;
        return `<button type="button" class="alg32-card${on ? ' on' : ''}" data-id="${escAttr(s.id)}"
            onclick="App.onAlg32Toggle('${s.id}', !this.classList.contains('on'))" title="${escAttr(label)}">
          <span class="alg32-tick"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></span>
          ${fig}
        </button>`;
      }).join('');
      return `<section class="alg32-sec" data-cat="${escAttr(c.key || '')}">
        <div class="alg32-sec-h"><span class="alg32-cat-name">${escHtml(c.label)}</span>
          <span class="alg32-cat-badge${n ? ' on' : ''}">${n ? n + ' selezionat' + (n === 1 ? 'o' : 'i') + ' · SI' : 'NO'}</span></div>
        <div class="alg32-grid">${cards}</div>
      </section>`;
    }).join('');
    box.innerHTML =
      `<div class="alg32-head">
         <b>Segnaletica di sicurezza</b>
         <span class="alg32-hint">Tocca i cartelli necessari per selezionarli (si evidenziano in blu). La categoria risulta «SI» se ne ha almeno uno.</span>
       </div>${cat}`;
  }

  function onAlg32Toggle(id, checked) {
    if (!state.alg32Scelte) state.alg32Scelte = {};
    const e = state.alg32Scelte[id] || {};
    e.necessario = !!checked;
    state.alg32Scelte[id] = e;
    // aggiorna solo la carta/badge senza re-render completo
    const card = [...document.querySelectorAll('#alg32-fs-body .alg32-card')].find(x => x.dataset.id === id);
    if (card) card.classList.toggle('on', !!checked);
    _refreshAlg32Badges();
    _saveAlg32();
  }

  function onAlg32Pos(id, value) {
    if (!state.alg32Scelte) state.alg32Scelte = {};
    const e = state.alg32Scelte[id] || {};
    e.posizione = value;
    state.alg32Scelte[id] = e;
    _saveAlg32();
  }

  function _refreshAlg32Badges() {
    (state.alg32Catalog || []).forEach((c, i) => {
      const det = document.querySelectorAll('#alg32-fs-body .alg32-sec')[i];
      if (!det) return;
      const n = _alg32CatCount(c);
      const badge = det.querySelector('.alg32-cat-badge');
      if (badge) { badge.textContent = n ? n + ' selezionat' + (n === 1 ? 'o' : 'i') + ' · SI' : 'NO'; badge.classList.toggle('on', !!n); }
    });
  }

  let _alg32SaveT = null;
  function _saveAlg32() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_alg32SaveT);
    _alg32SaveT = setTimeout(() => {
      call('salva_allegato32', jp, state.alg32Scelte || {}).catch(() => {});
    }, 500);
  }

  /* ── Piano di intervento ───────────────────────────────────────────────── */
  async function _renderPianoSection() {
    const box = document.getElementById('piano-section');
    if (!box) return;
    const jp = state.currentClient?.json_path;
    if (!jp) { box.innerHTML = '<div class="piano-head">Apri un cliente con un JSON.</div>'; return; }
    let tec = {};
    try { const r = await call('get_piano_tecnico', jp); tec = (r && r.tecnico) || {}; } catch (e) {}
    state.pianoTecnico = tec;
    box.innerHTML =
      `<div class="pj-wrap">
        <div class="alg-head">
          <div><div class="alg-title">Piano di intervento</div>
            <div class="alg-sub">Genera la cartella del Piano: il modello 01_A compilato con gli interventi, più le checklist DPI, Segnaletica e Antincendio. Le tabelle «Disponibilità» dei registri non vengono toccate.</div></div>
          <div class="alg-head-actions"><button class="alg-btn alg-btn--solid pj-gen" onclick="App.generaPiano()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Genera cartella Piano di intervento</button></div>
        </div>

        <div class="pj-step"><span class="pj-num">1</span><div><b>Dati da compilare</b><small>Referenti che compaiono nel documento e dati per le checklist.</small></div></div>
        <div class="pj-card"><div class="pj-card-h">Consulente tecnico dedicato</div>
          <div class="pj-grid"><label class="pj-f"><span>Nome e cognome</span><input class="piano-in" type="text" placeholder="Nome Cognome" value="${escAttr(tec.nome||'')}" oninput="App.onPianoTecnico('nome', this.value)"></label> <label class="pj-f"><span>Telefono</span><input class="piano-in" type="text" placeholder="" value="${escAttr(tec.telefono||'')}" oninput="App.onPianoTecnico('telefono', this.value)"></label> <label class="pj-f"><span>Email</span><input class="piano-in" type="text" placeholder="" value="${escAttr(tec.email||'')}" oninput="App.onPianoTecnico('email', this.value)"></label></div></div>
        <div class="pj-card"><div class="pj-card-h">Safety Account</div>
          <div class="pj-grid"><label class="pj-f"><span>Nome e cognome</span><input class="piano-in" type="text" placeholder="Nome Cognome" value="${escAttr(tec.sa_nome||'')}" oninput="App.onPianoTecnico('sa_nome', this.value)"></label> <label class="pj-f"><span>Telefono</span><input class="piano-in" type="text" placeholder="" value="${escAttr(tec.sa_telefono||'')}" oninput="App.onPianoTecnico('sa_telefono', this.value)"></label> <label class="pj-f"><span>Email</span><input class="piano-in" type="text" placeholder="" value="${escAttr(tec.sa_email||'')}" oninput="App.onPianoTecnico('sa_email', this.value)"></label></div></div>
        ${_estintoriPesoHtml(tec) ? `<div class="pj-card"><div class="pj-card-h">Estintori (checklist 06)</div>${_estintoriPesoHtml(tec)}</div>` : ''}

        <div class="pj-sep"></div>

        <div class="pj-step"><span class="pj-num">2</span><div><b>Interventi del Piano (modello 01_A)</b><small>Scelti in automatico dal JSON: spunta per includere o togliere un intervento, apri la riga per correggere i dati.</small></div></div>
        <div id="piano-interventi" class="pj-list"><div class="lett-empty">Analisi in corso…</div></div>

        <div class="pj-foot"><button class="alg-btn alg-btn--solid pj-gen" onclick="App.generaPiano()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Genera cartella Piano di intervento</button></div>
        <div id="piano-results" class="alg-results"></div>
      </div>`;
    _pianoInterventi();
  }

  async function _pianoInterventi() {
    const jp = state.currentClient?.json_path, box = document.getElementById('piano-interventi');
    if (!jp || !box) return;
    const r = await call('analizza_piano', jp);
    if (!r || r.error) { box.innerHTML = `<div class="lett-empty">${escHtml(r?.error || 'Errore analisi')}</div>`; return; }
    state.pianoInterventi = r.interventi;
    const gr = [], ix = new Map();
    r.interventi.forEach(b => { if (!ix.has(b.gruppo)) { ix.set(b.gruppo, gr.length); gr.push({ nome: b.gruppo, items: [] }); } gr[ix.get(b.gruppo)].items.push(b); });
    box.innerHTML = `<div class="lett-toolbar" id="piano-bar"></div>` + gr.map(g => `<div class="lett-group"><div class="lett-group-h">${escHtml(g.nome)}</div>${g.items.map(_pianoCard).join('')}</div>`).join('');
    _pianoBar();
  }
  function _pianoCard(b) {
    const badge = b.modificato ? '<span class="lett-badge opt">modificato dal tecnico</span>'
      : (b.stato !== 'OK' && b.stato !== 'Sempre' ? '<span class="lett-badge opt">dato non rilevato</span>'
      : (b.auto ? '<span class="lett-badge on">automatico</span>' : '<span class="lett-badge off">non rilevato</span>'));
    const campi = b.campi.map(c => `<label class="lett-field"><span class="lett-field-l">${escHtml(c.label)}</span>
      <input type="text" class="lett-in" value="${escAttr(c.valore || '')}" oninput="App.pianoCampo('${b.id}','${c.key}',this.value)"></label>`).join('');
    const opz = b.opzioni.map(o => `<label class="lett-field"><span class="lett-field-l"><input type="checkbox" ${o.attiva ? 'checked' : ''} onchange="App.pianoOpz('${b.id}','${o.key}',this.checked)"> ${escHtml(o.label)}</span></label>`).join('');
    return `<div class="lett-card${b.selezionato ? ' on' : ''}" data-pbox="${b.id}">
      <div class="lett-row"><input type="checkbox" class="lett-chk" ${b.selezionato ? 'checked' : ''} onchange="App.pianoToggle('${b.id}',this.checked)">
        <span class="lett-sum" onclick="App.pianoExpand('${b.id}')"><b>${b.id}</b> — ${escHtml(b.nome)}</span>${badge}</div>
      <div class="lett-detail" id="pd-${b.id}" style="display:none">
        <div class="lett-cond"><b>Regola:</b> ${escHtml(b.regola)}</div>${opz ? `<div class="lett-fields">${opz}</div>` : ''}${campi ? `<div class="lett-fields">${campi}</div>` : ''}</div></div>`;
  }
  function _pianoBar() {
    const bar = document.getElementById('piano-bar'); if (!bar) return;
    const l = state.pianoInterventi || [];
    bar.innerHTML = `<span class="lett-count"><b>${l.filter(b => b.selezionato).length}</b> / ${l.length} interventi inclusi</span><span class="chfilter-spacer"></span>
      <button class="chfilter" onclick="App.pianoAuto()">Ripristina automatici</button>`;
  }
  let _pianoIT = null;
  function _pianoSalva() {
    const jp = state.currentClient?.json_path; if (!jp) return;
    clearTimeout(_pianoIT);
    _pianoIT = setTimeout(() => call('salva_piano_tecnico', jp, state.pianoTecnico || {}).catch(() => {}), 400);
  }
  function pianoToggle(id, on) {
    const t = state.pianoTecnico ||= {}; (t._scelte ||= {})[id] = !!on;
    const b = state.pianoInterventi.find(x => x.id === id); b.selezionato = !!on; b.modificato = b.auto !== !!on;
    const c = document.querySelector(`.lett-card[data-pbox="${id}"]`); if (c) c.classList.toggle('on', !!on);
    _pianoBar(); _pianoSalva();
  }
  function pianoOpz(id, k, on) { const t = state.pianoTecnico ||= {}; (t._scelte ||= {})[id + '.' + k] = !!on; _pianoSalva(); }
  function pianoCampo(id, k, v) { const t = state.pianoTecnico ||= {}; ((t._campi ||= {})[id] ||= {})[k] = v; _pianoSalva(); }
  function pianoExpand(id) { const d = document.getElementById('pd-' + id); if (d) d.style.display = d.style.display === 'none' ? '' : 'none'; }
  async function pianoAuto() {
    const jp = state.currentClient?.json_path; if (!jp) return;
    const t = state.pianoTecnico ||= {}; delete t._scelte; delete t._campi;
    await call('salva_piano_tecnico', jp, t); _pianoInterventi();
  }

  // #20b: maschera peso/litri estintori per la checklist 06. I tipi presenti si
  // leggono dalla strategia antincendio del JSON; il tecnico sceglie la capacità.
  const _C06_ESTINTORI = {
    acqua:   { label: 'Estintore ad acqua',  caps: ['6 litri', '9 litri', '12 litri'], def: '6 litri' },
    schiuma: { label: 'Estintore a schiuma', caps: ['2 litri', '6 litri', '9 litri'],  def: '6 litri' },
    polvere: { label: 'Estintore a polvere', caps: ['2 kg', '6 kg', '9 kg', '12 kg', '50 kg'], def: '6 kg' },
    co2:     { label: 'Estintore a CO₂',     caps: ['2 kg', '5 kg'], def: '5 kg' },
  };
  function _estintoriTipiPresenti() {
    const present = new Set();
    const idmap = { estintori_idrici: 'acqua', estintori_schiuma: 'schiuma',
                    estintori_abc: 'polvere', estintori_co2: 'co2' };
    const aree = state.jsonRaw?.valutazione_incendio?.aree || [];
    aree.forEach(a => (a.strategia_antincendio || []).forEach(b => (b.voci || []).forEach(v => {
      if (v && idmap[v.id] && v.valore === true) present.add(idmap[v.id]);
    })));
    return present;
  }
  function _estintoriPesoHtml(tec) {
    const present = _estintoriTipiPresenti();
    if (!present.size) return '';
    const peso = (tec && tec.estintori_peso) || {};
    const rows = [...present].map(k => {
      const info = _C06_ESTINTORI[k]; if (!info) return '';
      const cur = peso[k] || info.def;
      const opts = info.caps.map(c =>
        `<option value="${escAttr(c)}"${c === cur ? ' selected' : ''}>${escHtml(c)}</option>`).join('');
      return `<label class="piano-est-row"><span>${info.label}</span>
        <select class="piano-in" onchange="App.onPianoEstintorePeso('${k}', this.value)">${opts}</select></label>`;
    }).join('');
    return `<div class="piano-est">
      <div class="piano-est-h">Peso/litri estintori (checklist 06) — tipi rilevati dal JSON</div>
      ${rows}</div>`;
  }
  function onPianoEstintorePeso(tipo, value) {
    if (!state.pianoTecnico) state.pianoTecnico = {};
    if (!state.pianoTecnico.estintori_peso) state.pianoTecnico.estintori_peso = {};
    state.pianoTecnico.estintori_peso[tipo] = value;
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_pianoSaveT);
    _pianoSaveT = setTimeout(() =>
      call('salva_piano_tecnico', jp, state.pianoTecnico || {}).catch(() => {}), 500);
  }

  let _pianoSaveT = null;
  function onPianoTecnico(field, value) {
    if (!state.pianoTecnico) state.pianoTecnico = {};
    state.pianoTecnico[field] = value;
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_pianoSaveT);
    _pianoSaveT = setTimeout(() => {
      call('salva_piano_tecnico', jp, state.pianoTecnico || {}).catch(() => {});
    }, 500);
  }

  async function generaPiano() {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    // salva subito il tecnico
    try { await call('salva_piano_tecnico', jp, state.pianoTecnico || {}); } catch (e) {}
    // #19: apre la maschera segnaletica (come per gli allegati); "Salva e genera
    // Piano" compila anche il file 05 (segnaletica) con le scelte del tecnico.
    await _openAlg32Fullscreen('piano');
  }

  async function _doGeneraPiano() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    showLoading('Generazione Piano di intervento…');
    const res = await call('genera_piano_intervento', jp, true);
    hideLoading();
    const box = document.getElementById('piano-results');
    if (!res || res.error) { toast(res?.error || 'Errore generazione Piano', 'error'); return; }
    toast(`Piano generato (${res.n_compilati} compilati, ${res.n_totali} file)`, 'success', 4000);
    if (box) {
      box.innerHTML = (res.generati || []).map(g =>
        `<div class="alg-row"><span class="alg-dot${g.stato==='compilato'?' alg-dot--ok':''}"></span>
         <span class="alg-name">${escHtml(g.file)}</span>
         <span class="alg-state">${g.stato}</span></div>`).join('');
    }
  }

  /* ── Lettera di consegna ───────────────────────────────────────────────── */
  async function _renderLetteraSection() {
    const jp = state.currentClient?.json_path;
    const body = document.getElementById('lettera-body');
    const bar = document.getElementById('lettera-toolbar');
    if (!body) return;
    if (!jp) { body.innerHTML = '<div class="piano-head">Apri un cliente con un JSON.</div>'; if (bar) bar.innerHTML = ''; return; }
    body.innerHTML = '<div class="piano-head">Analisi del modello in corso…</div>';
    const res = await call('analizza_lettera_consegna', jp);
    if (!res || res.error) {
      body.innerHTML = `<div class="lett-empty">${escHtml(res?.error || 'Errore analisi lettera')}
        <div class="lett-empty-sub">Verifica che il modello sia in <b>Supporto Presidia / 02_Supporto / 02_Template / Lettera di consegna</b>.</div></div>`;
      if (bar) bar.innerHTML = '';
      return;
    }
    const riq = res.riquadri || [];
    // stato locale (scelte + campi) ricostruito dal backend
    state.letteraScelte = {};
    state.letteraCampi = {};
    riq.forEach(b => {
      state.letteraScelte[b.id] = !!b.selezionato;
      (b.campi_verdi || []).forEach(c => {
        if (c.valore) {
          if (!state.letteraCampi[b.id]) state.letteraCampi[b.id] = {};
          state.letteraCampi[b.id][c.key] = c.valore;
        }
      });
    });
    state.letteraRiquadri = riq;

    // raggruppa per 'gruppo' mantenendo l'ordine del documento
    const gruppi = [];
    const idx = new Map();
    riq.forEach(b => {
      const g = b.gruppo || 'Altre prescrizioni';
      if (!idx.has(g)) { idx.set(g, gruppi.length); gruppi.push({ nome: g, items: [] }); }
      gruppi[idx.get(g)].items.push(b);
    });

    body.innerHTML = gruppi.map(g => `
      <div class="lett-group">
        <div class="lett-group-h">${escHtml(g.nome)}</div>
        ${g.items.map(_letteraCardHtml).join('')}
      </div>`).join('');
    _renderLetteraBar();
  }

  function _letteraCardHtml(b) {
    const on = !!state.letteraScelte[b.id];
    const badge = b.auto === true
      ? '<span class="lett-badge on">pre-selezionato</span>'
      : (b.auto === false ? '<span class="lett-badge off">non rilevato</span>'
                          : '<span class="lett-badge opt">scelta tecnico</span>');
    const campi = (b.campi_verdi || []).map(c => `
      <label class="lett-field">
        <span class="lett-field-l">${escHtml(c.label)}</span>
        <input type="text" class="lett-in" placeholder="${escAttr(c.label)}"
          value="${escAttr((state.letteraCampi[b.id] || {})[c.key] || '')}"
          oninput="App.onLetteraCampo('${b.id}', ${JSON.stringify(c.key).replace(/"/g, '&quot;')}, this.value)">
      </label>`).join('');
    const sommario = b.riassunto || b.prescrizione || b.nome || b.id;
    const full = escHtml(b.testo || b.prescrizione || '').replace(/\n/g, '<br>');
    const hasDetail = !!(b.testo || b.condizione || campi);
    return `
      <div class="lett-card${on ? ' on' : ''}" data-box="${b.id}">
        <div class="lett-row">
          <input type="checkbox" class="lett-chk" ${on ? 'checked' : ''}
            onchange="App.onLetteraToggle('${b.id}', this.checked)">
          <span class="lett-sum" onclick="App.letteraExpand('${b.id}')" title="Espandi/comprimi">${escHtml(sommario)}</span>
          ${badge}
          ${hasDetail ? `<button class="lett-exp" title="Espandi" onclick="App.letteraExpand('${b.id}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>` : ''}
        </div>
        ${hasDetail ? `<div class="lett-detail" id="lettd-${b.id}" style="display:none">
          ${b.testo ? `<div class="lett-full">${full}</div>` : ''}
          ${b.condizione ? `<div class="lett-cond"><b>Si stampa se:</b> ${escHtml(b.condizione)}</div>` : ''}
          ${campi ? `<div class="lett-fields">${campi}</div>` : ''}
        </div>` : ''}
      </div>`;
  }

  function letteraExpand(boxId) {
    const d = document.getElementById('lettd-' + boxId);
    if (!d) return;
    const open = d.style.display === 'none';
    d.style.display = open ? '' : 'none';
    const card = document.querySelector(`.lett-card[data-box="${boxId}"]`);
    if (card) card.classList.toggle('open', open);
  }

  function letteraExpandAll(open) {
    (state.letteraRiquadri || []).forEach(b => {
      const d = document.getElementById('lettd-' + b.id);
      if (d) d.style.display = open ? '' : 'none';
      const card = document.querySelector(`.lett-card[data-box="${b.id}"]`);
      if (card) card.classList.toggle('open', open);
    });
  }

  function _renderLetteraBar() {
    const bar = document.getElementById('lettera-toolbar');
    if (!bar) return;
    const riq = state.letteraRiquadri || [];
    const n = riq.filter(b => state.letteraScelte[b.id]).length;
    bar.innerHTML = `
      <span class="lett-count"><b>${n}</b> / ${riq.length} riquadri inclusi</span>
      <span class="chfilter-spacer"></span>
      <button class="chfilter" onclick="App.letteraExpandAll(true)">Espandi tutti</button>
      <button class="chfilter" onclick="App.letteraExpandAll(false)">Comprimi tutti</button>
      <button class="chfilter" onclick="App.letteraAuto()">Ripristina automatici</button>`;
  }

  function onLetteraToggle(boxId, checked) {
    state.letteraScelte[boxId] = !!checked;
    const card = document.querySelector(`.lett-card[data-box="${boxId}"]`);
    if (card) card.classList.toggle('on', !!checked);
    _renderLetteraBar();
    _saveLettera();
  }

  function onLetteraCampo(boxId, key, value) {
    if (!state.letteraCampi[boxId]) state.letteraCampi[boxId] = {};
    state.letteraCampi[boxId][key] = value;
    _saveLettera();
  }

  async function letteraAuto() {
    // azzera le scelte salvate → la pre-selezione torna automatica
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    state.letteraScelte = {};
    await call('salva_lettera_scelte', jp, {}, state.letteraCampi || {});
    _renderLetteraSection();
  }

  let _letteraSaveT = null;
  function _saveLettera() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_letteraSaveT);
    _letteraSaveT = setTimeout(() => {
      call('salva_lettera_scelte', jp, state.letteraScelte || {}, state.letteraCampi || {}).catch(() => {});
    }, 500);
  }

  async function generaLettera() {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    // salva subito scelte+campi, poi genera
    try { await call('salva_lettera_scelte', jp, state.letteraScelte || {}, state.letteraCampi || {}); } catch (e) {}
    showLoading('Generazione Lettera di consegna…');
    const res = await call('genera_lettera_consegna', jp, true);
    hideLoading();
    if (!res || res.error) { toast(res?.error || 'Errore generazione lettera', 'error'); return; }
    state.letteraFolder = res.cartella || '';
    toast(`Lettera generata (${res.n_inclusi} riquadri inclusi)`, 'success', 4000);
  }

  async function apriCartellaLettera() {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Apri un cliente', 'error'); return; }
    const res = await call('apri_cartella_lettera', jp);
    if (res && res.error) toast(res.error, 'info');
  }

  const _WARN_TRI = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4" stroke="#7c2d12" stroke-linecap="round"/><circle cx="12" cy="16.8" r=".6" fill="#7c2d12" stroke="#7c2d12"/></svg>';
  function _warnTri(px, col) {
    return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="${col || '#f59e0b'}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4.2" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.9" r="1.1" fill="#fff" stroke="none"/></svg>`;
  }
  // Menu «Cosa vuoi gestire?»: apertura al passaggio del mouse con ritardo (hover-intent)
  function _initCxAcc() {
    const root = document.querySelector('.cxacc');
    if (!root || root._acc) return;
    root._acc = true;
    const items = [...root.querySelectorAll('.cxacc-item:not(.cxacc-item--off)')];
    let tOpen = null, tClose = null;
    const apri = it => { items.forEach(o => { if (o !== it) o.classList.remove('open'); }); it.classList.add('open'); };
    items.forEach(it => {
      it.addEventListener('mouseenter', () => {
        clearTimeout(tClose); clearTimeout(tOpen);
        tOpen = setTimeout(() => apri(it), 110);
      });
    });
    root.addEventListener('mouseleave', () => {
      clearTimeout(tOpen); clearTimeout(tClose);
      tClose = setTimeout(() => items.forEach(o => o.classList.remove('open')), 220);
    });
  }
  document.addEventListener('DOMContentLoaded', _initCxAcc);
  setTimeout(_initCxAcc, 600);
  const _WX_LV = { errore: 'Da correggere', attenzione: 'Attenzione', info: 'Suggerimento' };
  function _wxCards(avvisi, listId) {
    return avvisi.map((a, wi) => {
      const t = a.cap_id ? ` data-cap-goto="${escAttr(a.cap_id)}" data-wl="${escAttr(listId || '')}" data-wi="${wi}"` : '';
      const lv = escAttr(a.livello);
      return `<div class="wx-card wx-c-${lv}${a.cap_id ? ' wx-go' : ''}"${t}>
        <span class="wx-bar"></span>
        <div class="wx-main">
          <div class="wx-meta"><span class="wx-lv">${_WX_LV[a.livello] || ''}</span>${a.capitolo ? `<span class="warn-cap">${escHtml(a.capitolo)}</span>` : ''}</div>
          <div class="wx-msg">${escHtml(a.messaggio)}</div>
          ${a.soluzione ? `<div class="wx-fix"><b>Come risolvere</b>${escHtml(a.soluzione)}</div>` : ''}
        </div>
        ${a.cap_id ? '<span class="wx-arrow" title="Apri il capitolo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></span>' : ''}
      </div>`;
    }).join('');
  }
  function _wxBox(avvisi, listId, chevId, toggleFn, extraFoot) {
    (state.warnLists ||= {})[listId] = avvisi;
    if (!avvisi.length) {
      return `<div class="wx wx-ok"><span class="wx-badge">${ic('check_circle', 34)}</span>
        <div class="wx-head" style="cursor:default"><div class="wx-ht"><span class="wx-t">Controllo dati</span>
        <span class="wx-s">Tutto a posto: nessuna segnalazione da verificare prima di generare il DVR</span></div>
        <span class="wx-pills"><span class="warn-pill w-ok">Tutto a posto</span></span></div>${extraFoot ? `<div class="wx-list" style="display:block">${extraFoot}</div>` : ''}</div>`;
    }
    const nErr = avvisi.filter(a => a.livello === 'errore').length;
    const sev = nErr ? 'errore' : 'attenzione';
    const n = avvisi.length;
    return `<div class="wx wx-${sev}">
      <span class="wx-badge">${_warnTri(34, nErr ? '#dc2626' : '#f59e0b')}</span>
      <div class="wx-head" onclick="App.${toggleFn}()">
        <div class="wx-ht"><span class="wx-t">Controllo dati</span><span class="wx-s">${n} segnalazion${n === 1 ? 'e' : 'i'} da verificare prima di generare il DVR</span></div>
        <span class="wx-pills">${_warnRiepilogo(avvisi)}</span>
        <span class="wx-chev" id="${chevId}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </div>
      <div class="wx-list" id="${listId}" style="display:none">${_wxCards(avvisi, listId)}${extraFoot || ''}</div>
    </div>`;
  }
  function _warnRiepilogo(av) {
    const n = l => av.filter(x => x.livello === l).length;
    const p = [];
    if (n('errore')) p.push(`<span class="warn-pill w-err">${n('errore')} da correggere</span>`);
    if (n('attenzione')) p.push(`<span class="warn-pill w-att">${n('attenzione')} attenzione</span>`);
    if (n('info')) p.push(`<span class="warn-pill w-inf">${n('info')} suggerimenti</span>`);
    return p.length ? ' ' + p.join('') : '';
  }
  // 3 passi IN LINEA nella testata navy della pagina cliente.
  async function _renderClientSteps(client, done, total) {
    const box = document.getElementById('cd-steps');
    if (!box) return;
    let avvisi = [];
    try { avvisi = await call('controlla_dati', client.json_path) || []; } catch (e) { avvisi = []; }
    const nAvv = avvisi.length;
    const allDone = done >= total;
    const s1cls = nAvv ? 'bad' : 'ok';
    const s1txt = nAvv ? `${nAvv} da sistemare` : 'A posto';
    const s3cls = allDone ? 'ok' : '';
    const s3txt = allDone ? 'Pronto' : 'In attesa';
    const dl = document.getElementById('cd-download-btn');
    if (dl) dl.style.display = allDone ? '' : 'none';
    const clb = document.getElementById('cd-checklist-btn');
    if (clb) {
      clb.querySelectorAll('.warn-tri').forEach(n => n.remove());
    }
    box.innerHTML = '';   // i 3 passi (Controlla i dati / Compila i capitoli / Genera il DVR) sono stati tolti: creavano confusione
    box.style.display = 'none';
  }

  // Barra filtri dei capitoli + pulsante "Continua".
  function _renderChapterFilterBar(client) {
    const box = document.getElementById('chapter-filterbar');
    if (!box) return;
    const chapters = _capNonEsclusi(client);
    const done = new Map((client.chapters || []).map(c => [c.id, c]));
    let nFatti = 0, nBozze = 0, nDaFare = 0;
    chapters.forEach(ch => {
      const e = done.get(ch.id);
      if (e && e.output_path) nFatti++;
      else if (e) nBozze++;
      else nDaFare++;
    });
    const f = state.chapterFilter || 'all';
    const chip = (key, label, n) =>
      `<button class="chfilter${f === key ? ' active' : ''}" onclick="App.onChapterFilter('${key}')">${label}${n != null ? ` ${n}` : ''}</button>`;
    box.innerHTML =
      chip('all', 'Tutti', chapters.length) +
      chip('todo', 'Da fare', nDaFare) +
      chip('draft', 'Bozze', nBozze) +
      chip('done', 'Fatti', nFatti) +
      `<span class="chfilter-spacer"></span>` +
      `<button class="chfilter-continua" onclick="App.continuaProssimo()">${ic('download', 14)} Continua</button>`;
  }

  function onChapterFilter(f) {
    state.chapterFilter = f;
    _renderChapterFilterBar(state.currentClient);
    _applyChapterFilter();
  }

  function _applyChapterFilter() {
    const f = state.chapterFilter || 'all';
    document.querySelectorAll('#chapters-grid .chapter-row').forEach(row => {
      const st = row.getAttribute('data-chstatus') || '';
      let show = true;
      if (f === 'todo')  show = (st === 'todo');
      else if (f === 'draft') show = (st === 'draft');
      else if (f === 'done')  show = (st === 'done');
      if (f !== 'all' && st === 'escluso') show = false;
      row.style.display = show ? '' : 'none';
    });
  }

  // Salta al primo capitolo non completato (prima le bozze, poi i da fare).
  function continuaProssimo() {
    const client = state.currentClient;
    if (!client) return;
    const done = new Map((client.chapters || []).map(c => [c.id, c]));
    const active = (state.chaptersCache || []).filter(ch => ch.active && !_isCapEscluso(ch.id));
    let target = active.find(ch => { const e = done.get(ch.id); return e && !e.output_path; });
    if (!target) target = active.find(ch => !done.get(ch.id));
    if (!target) target = active.find(ch => ch.id !== '0') || active[0];
    if (!target) { toast('Nessun capitolo da compilare', 'info'); return; }
    if (done.get(target.id)) editChapter(target.id); else startChapter(target.id);
  }

  // Banner informativo "Cliente da template" (le spunte vere sono nei capitoli).
  function _renderTemplateToggle(client) {
    const el = document.getElementById('cd-template-banner');
    if (!el) return;
    if (!client || !client.da_template) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    el.innerHTML = `
      <div class="tmpl-info">
        <span class="tmpl-info-ic">${ic('info', 15)}</span>
        <span><b>Cliente da template.</b> In ogni capitolo con dati precompilati trovi
        in alto una spunta per usare o meno i dati del template per quel capitolo.</span>
      </div>`;
  }

  // Spunta per-capitolo, mostrata in cima al form del capitolo corrente.
  function _templateCapToggleHtml(cid) {
    if (!_chapterHasTemplateData(cid) || !state.currentClient?.da_template) return '';
    const on = _usaTemplateCap(cid);
    return `
      <div class="p-row tmpl-cap-toggle${on ? ' on' : ''}">
        <span class="tmpl-toggle-body p-row__text">
          <span class="tmpl-toggle-title">Usa i dati del template per questo capitolo</span>
          <span class="tmpl-toggle-hint">${on
            ? 'Attivo: valori precompilati dal template (modificabili).'
            : 'Disattivato: compili questo capitolo da zero.'}</span>
        </span>
        <div class="p-row__control">${_segSiNo(on, `App.onToggleTemplateCap('${cid}', true)`, `App.onToggleTemplateCap('${cid}', false)`, { sm: true, label: 'Usa i dati del template per questo capitolo' })}</div>
      </div>`;
  }

  async function onToggleTemplateCap(cid, checked) {
    const cli = state.currentClient;
    if (!cli) return;
    if (!cli.usa_template_cap) cli.usa_template_cap = {};
    cli.usa_template_cap[String(cid)] = checked;
    call('imposta_usa_template_cap', cli.json_path || '', String(cid), checked);
    toast(checked ? 'Dati del template attivati per il capitolo'
                  : 'Dati del template disattivati per il capitolo',
          checked ? 'success' : 'info');
    // Ricostruisci il capitolo con/ senza i dati del template
    await startChapter(String(cid), null);
  }

  function toggleShowExcluded() {
    state.showExcluded = !state.showExcluded;
    if (state.currentClient) renderChaptersList(state.currentClient);
  }

  async function renderChaptersList(client, animate = false) {
    const allChapters = await call('get_chapters') || [];
    // Nasconde i capitoli non previsti dal tipo DVR (es. super G).
    const chaptersInfo = allChapters.filter(ch => !_hiddenForClient(ch.id, client));
    state.chaptersCache = chaptersInfo;                              // cache per navigazione prev/next
    const grid = document.getElementById('chapters-grid');
    const done = new Map(client.chapters?.map(c => [c.id, c]) || []);

    // Mostra hint "Inizia dal Capitolo 1" solo dopo import fresco
    const hint = document.getElementById('import-start-hint');
    if (hint) hint.style.display = state.freshImport ? 'flex' : 'none';

    // Azioni secondarie compatte (icona) → meno pulsanti testuali per riga
    const _svgEye = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
    const _svgDl = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
    const _svgEdit = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    const _svgExcl = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.6 6.6A13.5 13.5 0 0 0 2 12s3 7 10 7a9.1 9.1 0 0 0 5.4-1.6"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
    const chIco = (onclick, title, svg) =>
      `<button class="ch-ico-btn" title="${title}" onclick="${onclick}">${svg}</button>`;

    const _nEscl = chaptersInfo.filter(ch => _isCapEscluso(ch.id)).length;
    const _magicBtn = _nEscl > 0
      ? `<button class="ch-magic" onclick="App.toggleShowExcluded()" title="Mostra/nascondi i capitoli non applicabili">
           ${state.showExcluded ? 'Nascondi' : 'Mostra'} capitoli esclusi (${_nEscl})
         </button>`
      : '';
    grid.innerHTML = '<div id="client-warn-banner"></div>'
      + `<div class="chapters-section-hdr">Capitoli ${_magicBtn}</div>`
      + chaptersInfo.map((ch, idx) => {
      const chapterEntry = done.get(ch.id);
      const escluso      = _isCapEscluso(ch.id);
      const isActive     = ch.active && !escluso;

      // Capitolo escluso: di default NASCOSTO del tutto (feedback Sara
      // 2026-10-29). Si rivede col "tastino magico" (state.showExcluded).
      if (escluso && !state.showExcluded) return '';
      // Capitolo escluso (solo se si è scelto di mostrarli): riga attenuata.
      if (escluso) {
        const iconExc = buildChapterIcon(ch.id);
        return `
        <div class="chapter-row ch-escluso" data-chstatus="escluso" style="animation-delay:${idx * 30}ms">
          <div class="ch-num">${iconExc.svg}</div>
          <div class="ch-info">
            <div class="ch-title">Cap. ${ch.id} — ${escHtml(ch.title)}<span class="ch-badge escluso-badge">Escluso</span></div>
            <div class="ch-date">Non pertinente per questo cliente</div>
          </div>
          <div class="ch-actions">
            <button class="btn btn-outline btn-sm" onclick="App.onToggleCapitoloEscluso('${ch.id}')">Includi</button>
          </div>
        </div>`;
      }
      // hasDraft: entry esiste ma senza output_path → bozza non esportata
      // hasExport: entry con output_path → già esportato almeno una volta
      const hasDraft  = chapterEntry && !chapterEntry.output_path;
      const hasExport = chapterEntry && !!chapterEntry.output_path;

      const iconData = buildChapterIcon(ch.id);
      const catClass = (hasExport || hasDraft) ? '' : iconData.cat;
      const numClass = hasExport ? 'done' : (hasDraft ? 'draft' : (isActive ? 'active' : ''));
      const dateStr  = hasExport
        ? `Esportato il ${new Date(chapterEntry.completed_at).toLocaleDateString('it-IT')}`
        : hasDraft
          ? `Bozza del ${new Date(chapterEntry.completed_at).toLocaleDateString('it-IT')}`
          : (isActive ? 'Disponibile' : 'In arrivo');

      const statusBadge = hasExport
        ? `<span class="ch-badge exported">Esportato</span>`
        : hasDraft
          ? `<span class="ch-badge draft">Bozza</span>`
          : '';
      const manualBadge = (chapterEntry && chapterEntry.manual_edit)
        ? `<span class="ch-badge manual" title="Le modifiche fatte a mano nell'anteprima Word sono salvate e verranno usate nell'esportazione">✎ Modificato a mano da anteprima</span>`
        : '';

      // Azione primaria etichettata + secondarie come icone (meno affollamento)
      const actions = hasExport
        ? `<button class="btn btn-primary btn-sm" onclick="App.openFile('${escAttr(chapterEntry.output_path)}')">Apri documento</button>
           ${chIco(`App.editChapter('${ch.id}')`, 'Modifica', _svgEdit)}
           ${chIco(`App.previewChapterFromHistory('${ch.id}')`, 'Anteprima', _svgEye)}
           ${chIco(`App.exportChapterFromHistory('${ch.id}')`, 'Ri-genera .docx', _svgDl)}`
        : hasDraft
          ? `<button class="btn btn-primary btn-sm" onclick="App.editChapter('${ch.id}')">Continua</button>
             ${chIco(`App.previewChapterFromHistory('${ch.id}')`, 'Anteprima', _svgEye)}
             ${chIco(`App.exportChapterFromHistory('${ch.id}')`, 'Genera .docx', _svgDl)}`
          : isActive
            ? `<button class="btn btn-primary btn-sm" onclick="App.startChapter('${ch.id}')">Inizia</button>
               ${chIco(`App.editChapter('${ch.id}')`, "Apri l'editor (anche se completo dal JSON)", _svgEdit)}`
            : `<span style="font-size:11px;color:var(--gray-400)">Prossimamente</span>`;

      // "Escludi" (capitolo non pertinente) → icona discreta. Cap 0 non escludibile.
      const btnEscludi = (isActive && ch.id !== '0')
        ? chIco(`App.onToggleCapitoloEscluso('${ch.id}')`, 'Escludi capitolo (non pertinente)', _svgExcl)
        : '';

      const chStatus = hasExport ? 'done' : (hasDraft ? 'draft' : 'todo');
      return `
        <div class="chapter-row ${isActive ? '' : 'locked'}" data-chstatus="${chStatus}"
             style="animation-delay:${idx * 30}ms">
          <div class="ch-num ${numClass} ${catClass}">${hasExport ? ic('check', 16) : iconData.svg}</div>
          <div class="ch-info">
            <div class="ch-title">Cap. ${ch.id} — ${escHtml(ch.title)}${statusBadge}${manualBadge}</div>
            <div class="ch-date">${dateStr}</div>
          </div>
          <div class="ch-actions">${actions}${btnEscludi}</div>
        </div>`;
    }).join('');
    // Anima le righe solo alla prima apertura (non su Escludi/Includi/aggiornamenti)
    grid.classList.toggle('animate-in', !!animate);
    // Controllo dati AUTOMATICO: banner in cima alla lista capitoli
    _loadClientWarnBanner(client);
    // Riapplica il filtro di stato attivo (dopo ogni re-render della griglia)
    _applyChapterFilter();
  }

  async function _loadClientWarnBanner(client) {
    const path = client?.json_path;
    const box = document.getElementById('client-warn-banner');
    if (!box || !path) return;
    let avvisi = [];
    try { avvisi = await call('controlla_dati', path) || []; } catch (e) { avvisi = []; }
    box.innerHTML = _wxBox(avvisi, 'client-warn-list', 'cw-chevron', 'toggleClientWarn',
      '');
    _wxBind(box, false);
  }

  function showClientWarn() {
    const list = document.getElementById('client-warn-list');
    if (!list) return;
    if (list.style.display === 'none') toggleClientWarn();
    list.closest('.wx')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleClientWarn() {
    const list = document.getElementById('client-warn-list');
    const chev = document.getElementById('cw-chevron');
    if (!list) return;
    const open = list.style.display === 'none';
    list.style.display = open ? 'block' : 'none';
    list.closest('.wx')?.classList.toggle('open', open);
  }

  function toggleChecklistWarn() {
    const list = document.getElementById('cl-warn-list');
    const chev = document.getElementById('cl-warn-chev');
    if (!list) return;
    const open = list.style.display === 'none';
    list.style.display = open ? 'block' : 'none';
    list.closest('.wx')?.classList.toggle('open', open);
  }

  async function startChapter(chapterId, savedFormData = null, direction = 'forward', forceEdit = false) {
    document.getElementById('warn-float')?.remove();
    state.freshImport = false;
    _resetPreviewState();
    if (!state.currentClient?.json_path) {
      toast('Carica prima un file JSON per questo cliente', 'error'); return;
    }
    showLoading('Lettura JSON…');
    await _strumentiCarica();
    const res = await call('load_json_from_path', state.currentClient.json_path);
    if (!res || res.error) { hideLoading(); toast(res?.error || 'Errore lettura JSON', 'error'); return; }
    state.jsonRaw   = res.json_raw;
    state.extracted = res.extracted;

    // Valutazione del capitolo, tenendo conto della spunta "Usa i dati del template"
    // (clienti template: la spunta accende/spegne la precompilazione dai dati extra).
    // forceEdit → mostra ANCHE i capitoli auto-completati dal JSON (editor sempre
    // apribile/modificabile dal back office).
    showLoading('Valutazione campi…');
    const assessment = await call('evaluate_fields', chapterId, res.json_raw, _usaTemplateCap(chapterId), forceEdit);
    state.autoFields   = assessment?.auto || {};
    state.manualFields = assessment?.manual || [];
    state.tablePrefill = assessment?.table_prefill || {};

    // Auto-complete: nessun campo manuale → salva e mostra animazione (o salta backward).
    // Con forceEdit NON si auto-completa: si apre comunque l'editor da modificare.
    if (state.manualFields.length === 0 && !savedFormData && !forceEdit) {
      const _active = _capitoliDaCompilare();
      const _currIdx = _active.indexOf(chapterId);

      if (direction === 'backward') {
        const _prevId = _currIdx > 0 ? _active[_currIdx - 1] : null;
        if (_prevId) await startChapter(_prevId, null, 'backward');
        else { hideLoading(); await goBackFromForm(true); }
        return;
      }

      state.currentChapter = chapterId;
      state.formValues = {};
      const allData = buildFullData();
      await call('save_to_history',
        state.currentClient?.name || 'Azienda',
        state.currentClient?.json_path || '',
        chapterId,
        `Capitolo ${chapterId}`,
        '',
        allData
      );
      await refreshHistory();
      const _upd = state.history.find(c => c.json_path === state.currentClient?.json_path);
      if (_upd) { state.currentClient = _upd; }
      const _nextId = _active[_currIdx + 1];
      try { await openChapterForm(chapterId, state.currentClient.name, true, null); } finally { hideLoading(); }
      return;
    }

    // Capitolo con campi manuali: se non è stata passata una bozza esplicita,
    // recupera quella salvata dalla history (così tornando indietro il capitolo
    // già compilato viene ripristinato invece di risultare vuoto).
    if (!savedFormData) {
      await refreshHistory();
      const _c = state.history.find(c => c.json_path === state.currentClient?.json_path);
      if (_c) state.currentClient = _c;
      const _saved = state.currentClient?.chapters?.find(c => c.id === chapterId)?.form_data;
      if (_saved && typeof _saved === 'object') savedFormData = _saved;
    }

    try { await openChapterForm(chapterId, state.currentClient.name, true, savedFormData); } finally { hideLoading(); }
  }

  async function recompileChapter(chapterId) {
    // Recupera i dati del form salvati al momento dell'ultimo salvataggio
    const savedChapter = state.currentClient?.chapters?.find(c => c.id === chapterId);
    const savedFormData = savedChapter?.form_data || null;
    await startChapter(chapterId, savedFormData);
  }

  // «Cap. N — Nome capitolo» (DESIGN.md §3): unica funzione, nome da get_chapters (state.chaptersCache)
  function _titoloCapitolo(cid) {
    const ci = (state.chaptersCache || []).find(c => String(c.id) === String(cid));
    return ci && ci.title ? `Cap. ${cid} — ${ci.title}` : `Cap. ${cid}`;
  }

  /* ── Chapter form ───────────────────────────────────────────────────── */
  async function openChapterForm(chapterId, clientName, fromClient = false, savedFormData = null) {
    try { window.TM && TM.ev('cap_apri', { cap: String(chapterId), gia: !!savedFormData }); } catch (e) {}
    state.currentChapter = chapterId;
    _ckAggiorna();
    state.fromClientView = fromClient;
    state.formValues     = {};
    state.inailSelected  = null;

    // Titolo editor: «Cap. N — Nome capitolo», con il nome preso dalla stessa fonte per tutti i capitoli
    if (!state.chaptersCache || !state.chaptersCache.length) {
      try { state.chaptersCache = (await call('get_chapters')) || []; } catch (e) {}
    }
    const topbarStep = document.getElementById('form-topbar-step');
    if (topbarStep) topbarStep.textContent = _titoloCapitolo(chapterId);
    // Nome cliente nel pulsante back
    const backLabel = document.getElementById('form-topbar-back-label');
    if (backLabel) backLabel.textContent = state.currentClient?.name || 'Home';
    // Reset indicatore "Salvato"
    const savedEl = document.getElementById('form-topbar-saved');
    if (savedEl) savedEl.style.display = 'none';

    // Reset form-bar: navigazione prev/next (l'export avviene dalla vista cliente)
    {
      const active  = _capitoliDaCompilare();
      const idx     = active.indexOf(chapterId);
      const hasPrev = idx > 0;
      const hasNext = idx < active.length - 1;
      const nextLabel = hasNext ? 'Prossimo Capitolo →' : 'Fine — Torna alla Lista ✓';
      // Cap6, Cap7 e Cap10 sono internalizzati (nessun Excel) → niente tasto "Apri fogli Excel".
      const hasFogli = false;  // Cap6, 7, 10 e 11 sono internalizzati (nessun Excel)
      const btnFogli = hasFogli ? `
        <button class="btn btn-ghost" id="btn-fogli-xls" onclick="App.apriFogliCalcolo('${chapterId}')"
          title="Apre in Excel i fogli di calcolo del capitolo (schede/gruppi selezionati)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
          Apri fogli Excel</button>` : '';
      document.getElementById('form-bar').innerHTML = `
        <span class="form-bar-info" id="form-bar-info">Le bozze vengono salvate automaticamente.</span>
        <button class="btn btn-ghost" id="btn-preview" onclick="App.previewChapter()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          Anteprima</button>
        ${btnFogli}
        <button class="btn btn-outline btn-sm" id="btn-prev-ch"
          onclick="App.goToPrevChapter()"
          ${hasPrev ? '' : 'disabled style="opacity:.35;cursor:not-allowed"'}>
          ← Capitolo Prec.</button>
        <button class="btn btn-primary btn-lg" id="btn-next-ch"
          onclick="App.goToNextChapter()">
          ${nextLabel}</button>`;
    }

    // Carica codici INAIL se non già caricati
    if (!state.inailCodes.length) {
      const codes = await call('get_inail_codes');
      if (codes) state.inailCodes = codes;
    }

    renderAutoFields(state.autoFields);

    // Se c'è una bozza salvata, gli editor (cap2/3/4/… editor) devono ripartire
    // da quella e non dal solo JSON: sovrascrivo il prefill con la bozza salvata
    // così initCapNEditor/buildCapNEditor la usano (altrimenti tornando indietro
    // il capitolo compilato risulta vuoto).
    if (savedFormData) {
      for (const fd of state.manualFields) {
        if (fd.type && fd.type.endsWith('_editor')
            && savedFormData[fd.id] && typeof savedFormData[fd.id] === 'object'
            && !(fd.id === 'cap10_editor' && savedFormData[fd.id].versione !== 2)
            && !(fd.id === 'cap11_editor' && savedFormData[fd.id].versione !== 2)) {
          const _pf = state.tablePrefill[fd.id];
          state.tablePrefill[fd.id] = savedFormData[fd.id];
          if (fd.id === 'cap5_editor' && !savedFormData[fd.id].seg_sez && _pf && _pf.seg_sez) {
            state.tablePrefill[fd.id] = { ...savedFormData[fd.id], seg_sez: JSON.parse(JSON.stringify(_pf.seg_sez)) };
          }
          // Cap4: bozza salvata prima della sezione Impianti → valori dal JSON + vecchie scelte
          if (fd.id === 'cap4_editor' && !savedFormData[fd.id].impianti_sez && _pf && _pf.impianti_sez) {
            const sv = savedFormData[fd.id], im = JSON.parse(JSON.stringify(_pf.impianti_sez));
            if (typeof sv.lavori_tensione === 'boolean') im.elettrico.lavori_tensione = sv.lavori_tensione ? 'Sì' : 'No';
            if (typeof sv.manutenzione_affidata === 'boolean') im.termico.manutenzione_affidata = sv.manutenzione_affidata ? 'Sì' : 'No';
            const isp = sv.aeraulico_ispezioni || {};
            ['resp_visiva', 'esec_visiva', 'resp_tecnica', 'esec_tecnica'].forEach(k => { if (isp[k]) im.aeraulico[k] = isp[k]; });
            state.tablePrefill[fd.id] = { ...sv, impianti_sez: im };
          }
        }
      }
    }
    await _attrShareApply(chapterId);

    renderManualFields(state.manualFields, state.tablePrefill);

    // Pre-riempie i campi semplici se si sta ricompilando un capitolo salvato
    if (savedFormData) {
      requestAnimationFrame(() => applySavedFormData(savedFormData));
    }

    updateGruppo();
    showView('form');
    { const _fs = document.getElementById('form-scroll'); if (_fs && !state.pendingFocus) _fs.scrollTop = 0; }   // un capitolo si apre sempre dall'inizio
    if (state.pendingFocus) setTimeout(_applyPendingFocus, 350);

    // Animazione di apertura: il form entra da destra come unità.
    // Solo su apertura diretta — la navigazione prev/next gestisce da sé la direzione.
    if (!state.navigating) {
      const scroll = document.getElementById('form-scroll');
      if (scroll) {
        scroll.classList.remove('ch-enter-left', 'ch-enter-right');
        void scroll.offsetWidth;   // reflow per far ripartire l'animazione
        scroll.classList.add('ch-enter-right');
        scroll.addEventListener('animationend',
          () => scroll.classList.remove('ch-enter-right'), { once: true });
      }
    }
  }

  /* ── Aprendo un gruppo o una sezione la pagina si porta sulla sua testata (non resta in basso) ── */
  (function _autoScrollApertura() {
    let t0 = 0;
    const SEL_HDR = 'summary, .cap2-accordion-header, .c20-area-hdr, .c10-gruppo-hdr, [onclick*="App.toggleC10Gruppo"], [onclick*="App.toggleC20Area"], [onclick*="App.toggleCap2Group"], [onclick*="App.toggleCap3Locale"], [onclick*="App.toggleCap20Full"]';
    const vaA = el => {
      if (!el || !el.isConnected) return;
      const sc = document.getElementById('form-scroll');
      if (!sc || !sc.contains(el)) return;
      const r = el.getBoundingClientRect(), rs = sc.getBoundingClientRect();
      sc.scrollTo({ top: sc.scrollTop + (r.top - rs.top) - 12, behavior: 'smooth' });
    };
    document.addEventListener('click', e => {
      const h = e.target.closest && e.target.closest(SEL_HDR);
      if (!h || !document.getElementById('view-form')?.classList.contains('active')) return;
      if (e.target.closest('button:not(.cap2-accordion-header), input, select, textarea, a, label')) { if (!h.matches('summary')) return; }
      t0 = Date.now();
      // la maschera si può ridisegnare: si controlla poco dopo se il gruppo è aperto
      setTimeout(() => {
        const box = h.closest('details') || h.parentElement;
        const sib = h.nextElementSibling;
        const aperto = (h.matches('summary') && box && box.open === true) || (sib && sib.classList.contains('open')) || (box && box.classList.contains('open'));
        if (aperto) vaA(h.isConnected ? h : box);
      }, 120);
    }, true);
  })();

  /* ── Checklist PDF affiancata (schermo diviso) ─────────────────────── */
  async function _ckAggiorna() {
    const btn = document.getElementById('form-topbar-checklist');
    const vf = document.getElementById('view-form');
    let ok = false;
    try {
      const r = state.currentClient?.json_path ? await call('checklist_info', state.currentClient.json_path) : null;
      ok = !!(r && r.esiste); state.checklistPath = ok ? r.path : '';
    } catch (e) { state.checklistPath = ''; }
    if (btn) btn.style.display = ok ? 'flex' : 'none';   // solo per i clienti scaricati con il report tecnico
    if (vf) vf.classList.toggle('ck-open', !!(state.ckOpen && ok));
    if (state.ckOpen && ok) _ckCarica(); else if (!ok) state.ckOpen = false;
  }
  const CK_ZOOMS = [50, 65, 80, 100, 125, 150, 200, 250, 300];
  async function _ckCarica() {
    const box = document.getElementById('ck-pages'); if (!box || !state.checklistPath) return;
    if (box.dataset.src === state.checklistPath) return;
    box.dataset.src = state.checklistPath; box.innerHTML = '<div style="padding:20px;color:#5b6b7d;font-size:12.5px">Caricamento…</div>';
    const jp = state.currentClient?.json_path || '';
    const r = await call('checklist_pagine', jp);
    if (!r || !r.pagine) { box.dataset.src = ''; box.innerHTML = '<div style="padding:20px;color:#b42318;font-size:12.5px">Impossibile aprire il report tecnico.</div>'; return; }
    box.innerHTML = '';
    if (!state.ckZoom) state.ckZoom = 100;
    const io = new IntersectionObserver(es => es.forEach(async en => {
      if (!en.isIntersecting) return;
      const el = en.target; io.unobserve(el);
      const q = await call('checklist_pagina', jp, +el.dataset.n, 190);
      if (q && q.b64) el.innerHTML = '<img alt="" src="data:image/jpeg;base64,' + q.b64 + '">';
    }), { root: document.getElementById('ck-scroll'), rootMargin: '600px 0px' });
    r.pagine.forEach(([w, h], i) => {
      const d = document.createElement('div'); d.className = 'ck-pg'; d.dataset.n = i;
      d.style.aspectRatio = w + ' / ' + h; box.appendChild(d); io.observe(d);
    });
    _ckApplicaZoom();
  }
  function _ckApplicaZoom() {
    const box = document.getElementById('ck-pages'); if (!box) return;
    box.style.width = (state.ckZoom || 100) + '%';
    const v = document.getElementById('ck-zoom-val'); if (v) v.textContent = (state.ckZoom || 100) + '%';
  }
  function ckZoom(dir) {
    let z = state.ckZoom || 100;
    if (dir === 0) z = 100;
    else { let i = CK_ZOOMS.indexOf(z); if (i < 0) i = 3; z = CK_ZOOMS[Math.max(0, Math.min(CK_ZOOMS.length - 1, i + dir))]; }
    const sc = document.getElementById('ck-scroll');
    const rel = sc && sc.scrollHeight ? sc.scrollTop / sc.scrollHeight : 0;
    state.ckZoom = z; _ckApplicaZoom();
    if (sc) sc.scrollTop = rel * sc.scrollHeight;
  }
  /* ── Verbale PDF affiancato alla Lettera di consegna ───────────────── */
  async function _vbAggiorna() {
    const btn = document.getElementById('lettera-vb-btn');
    let ok = false;
    try {
      const r = state.currentClient?.json_path ? await call('checklist_info', state.currentClient.json_path, 'verbale') : null;
      ok = !!(r && r.esiste);
    } catch (e) { ok = false; }
    state.vbDisp = ok;
    if (btn) btn.style.display = ok ? 'inline-flex' : 'none';   // solo per i clienti con il verbale scaricato
    if (!ok) state.vbOpen = false;
    document.body.classList.toggle('vb-open', !!(state.vbOpen && ok && state.clientSection === 'lettera'));
    if (state.vbOpen && ok) _vbCarica();
  }
  async function _vbCarica() {
    const box = document.getElementById('vb-pages'); if (!box) return;
    const jp = state.currentClient?.json_path || '';
    if (box.dataset.src === jp) return;
    box.dataset.src = jp; box.innerHTML = '<div style="padding:20px;color:#5b6b7d;font-size:12.5px">Caricamento…</div>';
    const r = await call('checklist_pagine', jp, 'verbale');
    if (!r || !r.pagine) { box.dataset.src = ''; box.innerHTML = '<div style="padding:20px;color:#b42318;font-size:12.5px">Impossibile aprire il verbale.</div>'; return; }
    box.innerHTML = '';
    if (!state.vbZoom) state.vbZoom = 100;
    const io = new IntersectionObserver(es => es.forEach(async en => {
      if (!en.isIntersecting) return;
      const el = en.target; io.unobserve(el);
      const q = await call('checklist_pagina', jp, +el.dataset.n, 190, 'verbale');
      if (q && q.b64) el.innerHTML = '<img alt="" src="data:image/jpeg;base64,' + q.b64 + '">';
    }), { root: document.getElementById('vb-scroll'), rootMargin: '600px 0px' });
    r.pagine.forEach(([w, h], i) => {
      const d = document.createElement('div'); d.className = 'ck-pg'; d.dataset.n = i;
      d.style.aspectRatio = w + ' / ' + h; box.appendChild(d); io.observe(d);
    });
    _vbApplicaZoom();
  }
  function _vbApplicaZoom() {
    const box = document.getElementById('vb-pages'); if (!box) return;
    box.style.width = (state.vbZoom || 100) + '%';
    const v = document.getElementById('vb-zoom-val'); if (v) v.textContent = (state.vbZoom || 100) + '%';
  }
  function vbZoom(dir) {
    let z = state.vbZoom || 100;
    if (dir === 0) z = 100;
    else { let i = CK_ZOOMS.indexOf(z); if (i < 0) i = 3; z = CK_ZOOMS[Math.max(0, Math.min(CK_ZOOMS.length - 1, i + dir))]; }
    const sc = document.getElementById('vb-scroll');
    const rel = sc && sc.scrollHeight ? sc.scrollTop / sc.scrollHeight : 0;
    state.vbZoom = z; _vbApplicaZoom();
    if (sc) sc.scrollTop = rel * sc.scrollHeight;
  }
  async function toggleVerbale() {
    if (!state.vbDisp) return;
    state.vbOpen = !state.vbOpen; await _vbAggiorna();
  }

  async function toggleChecklistSplit() {
    if (!state.checklistPath) return;
    state.ckOpen = !state.ckOpen; await _ckAggiorna();
  }
  (function _ckResizer() {
    document.addEventListener('mousedown', e => {
      if (e.target.id !== 'form-resizer') return;
      const vf = document.getElementById('view-form'), split = document.getElementById('form-split');
      vf.classList.add('ck-drag'); e.target.classList.add('drag'); e.preventDefault();
      const move = ev => {
        const r = split.getBoundingClientRect();
        const w = Math.min(Math.max(r.right - ev.clientX, 280), r.width * 0.75);
        split.style.setProperty('--ck-w', w + 'px');
      };
      const up = () => { vf.classList.remove('ck-drag'); e.target.classList.remove('drag');
        document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
      document.addEventListener('mousemove', move); document.addEventListener('mouseup', up);
    });
  })();

  async function goBackFromForm(skipSave = false) {
    _resetPreviewState();
    if (!skipSave) await saveChapterDraft();
    if (state.fromClientView && state.currentClient?.id) {
      showClient(state.currentClient.id, state.clientSection);   // torna alla sezione da cui eri partito (un solo passo indietro)
    } else {
      showHome();
    }
  }

  /* ── Navigazione capitoli ───────────────────────────────────────────── */

  async function saveChapterDraft() {
    if (!state.currentClient?.json_path) return;
    const allData = buildFullData();
    await call('save_to_history',
      state.currentClient?.name || 'Azienda',
      state.currentClient?.json_path || '',
      state.currentChapter,
      `Capitolo ${state.currentChapter}`,
      '',          // output_path vuoto = bozza (non ancora esportato)
      allData
    );
    // Tiene allineata la copia in memoria del cliente: altrimenti «Continua»/Anteprima/Ri-genera
    // rileggevano la bozza VECCHIA e il capitolo tornava ai valori iniziali (es. RSPP/RLS Tipologia).
    try {
      const _snap = JSON.parse(JSON.stringify(allData));
      const _jp = state.currentClient?.json_path;
      [state.currentClient, ...(state.history || []).filter(c => c.json_path === _jp)].forEach(cl => {
        if (!cl) return;
        cl.chapters = cl.chapters || [];
        let ch = cl.chapters.find(c => c.id === state.currentChapter);
        if (!ch) { ch = { id: state.currentChapter, title: `Capitolo ${state.currentChapter}`, output_path: '', manual_edit: false }; cl.chapters.push(ch); }
        ch.form_data = _snap;
        ch.completed_at = new Date().toISOString();
      });
    } catch (e) {}
    _maybeStalePreview();
  }

  async function _animateFormScroll(exitCls, enterCls, fn) {
    const scroll = document.getElementById('form-scroll');
    if (scroll) {
      scroll.classList.add(exitCls);
      await new Promise(r => setTimeout(r, 150));
    }
    await fn();   // la pagina resta invisibile (exit con forwards) mentre si prepara la nuova
    if (scroll) {
      scroll.classList.remove(exitCls);
      scroll.scrollTop = 0;
      scroll.classList.add(enterCls);
      scroll.addEventListener('animationend', () => scroll.classList.remove(enterCls), { once: true });
    }
  }

  async function goToNextChapter() {
    if (state.navigating) return;
    state.navigating = true;
    try {
      await saveChapterDraft();
      const active = _capitoliDaCompilare();
      const idx    = active.indexOf(state.currentChapter);
      if (idx < 0) return;
      const nextId = active[idx + 1];
      if (nextId) {
        await _animateFormScroll('ch-exit-left', 'ch-enter-right', () => startChapter(nextId, null, 'forward'));
      } else {
        await goBackFromForm(true);
        toast('Bozze salvate! Esporta i capitoli dalla vista cliente.', 'success', 4000);
      }
    } finally {
      state.navigating = false;
    }
  }

  async function goToPrevChapter() {
    if (state.navigating) return;
    state.navigating = true;
    try {
      await saveChapterDraft();
      const active = _capitoliDaCompilare();
      const idx    = active.indexOf(state.currentChapter);
      if (idx < 0) return;
      if (idx > 0) {
        await _animateFormScroll('ch-exit-right', 'ch-enter-left', () => startChapter(active[idx - 1], null, 'backward'));
      }
    } finally {
      state.navigating = false;
    }
  }

  function editChapter(chapterId) {
    document.getElementById('warn-float')?.remove();
    // forceEdit: apre sempre l'editor, anche per i capitoli auto-completati dal JSON.
    // La bozza si rilegge dalla history (null): niente copie in memoria possibilmente vecchie.
    startChapter(chapterId, null, 'forward', true);
  }

  async function exportChapterFromHistory(chapterId) {
    const ch = state.currentClient?.chapters?.find(c => c.id === chapterId);
    if (!ch?.form_data) {
      toast('Nessun dato salvato. Apri e compila prima il capitolo.', 'error'); return;
    }
    const prefixes = { '1': '1_Anagrafica', '2': '2_ValRischi', '3': '3_Luoghi', '4': '4_Attrezzature', '5': '5_Segnaletica', '6': '6_MMC', '20': '20_Incendio' };
    const prefix = prefixes[chapterId] || `${chapterId}_Cap`;
    const clientSafe = (state.currentClient?.name || 'Azienda').replace(/[^a-zA-Z0-9 _-]/g, '').trim();
    const suggestedName = `${prefix}_${clientSafe}.docx`;

    showLoading('Generazione documento…');
    const res = await call('compile_chapter', chapterId, ch.form_data, suggestedName,
                           state.currentClient?.json_path || '');
    hideLoading();

    if (!res || res.cancelled) return;
    if (res.error) { toast(res.error, 'error', 6000); return; }

    // Aggiorna history con il percorso output reale → badge "Esportato"
    await call('save_to_history',
      state.currentClient?.name || 'Azienda',
      state.currentClient?.json_path || '',
      chapterId,
      `Capitolo ${chapterId}`,
      res.path,
      ch.form_data
    );
    await refreshHistory();
    const updated = state.history.find(c => c.json_path === state.currentClient?.json_path);
    if (updated) { state.currentClient = updated; renderChaptersList(updated); }
    toast(`Capitolo ${chapterId} esportato correttamente!`, 'success');
  }

  async function previewChapterFromHistory(chapterId) {
    const ch = state.currentClient?.chapters?.find(c => c.id === chapterId);
    if (!ch?.form_data) {
      toast('Nessun dato salvato. Apri e compila prima il capitolo.', 'error'); return;
    }
    showLoading('Generazione anteprima…');
    const res = await call('preview_chapter', chapterId, ch.form_data,
                           state.currentClient?.json_path || '');
    hideLoading();
    if (res?.error) toast(res.error, 'error');
    else toast('Anteprima: sommario e n° pagine verranno aggiornati automaticamente nell\'esportazione finale.', 'info', 5000);
  }

  /* ── Restore saved form data (ricompila) ────────────────────────────── */
  function applySavedFormData(data) {
    if (!data) return;
    const COLS_CBG = [
      ['Uomini','uomini'],['Donne','donne'],['Minori','minori'],
      ['Stranieri','stranieri'],['Stagionali','stagionali'],
    ];

    for (const fd of state.manualFields) {
      const val = data[fd.id];
      if (val === undefined || val === null) continue;

      if (fd.type === 'text' || fd.type === 'number') {
        const el = document.getElementById(`field-${fd.id}`);
        if (el) { el.value = val; state.formValues[fd.id] = val; }

      } else if (fd.type === 'dropdown') {
        const el = document.getElementById(`field-${fd.id}`);
        if (el) { el.value = val; state.formValues[fd.id] = val; }

      } else if (fd.type === 'turno_picker') {
        const wrap = document.querySelector(`[data-turno-field="${fd.id}"]`);
        if (wrap && val) {
          const m = String(val).match(/^(\S+)\s+(\d\d:\d\d)[–-](\d\d:\d\d)$/);
          if (m) {
            const sel = wrap.querySelector('.turno-giorni');
            const ini = wrap.querySelector('.turno-inizio');
            const fin = wrap.querySelector('.turno-fine');
            if (sel) sel.value = m[1];
            if (ini) ini.value = m[2];
            if (fin) fin.value = m[3];
          }
          state.formValues[fd.id] = val;
        }

      } else if (fd.type === 'turno_semplice') {
        if (val) state.formValues[fd.id] = val;

      } else if (fd.type === 'checkbox') {
        const el = document.getElementById(`field-${fd.id}`);
        if (el) { el.checked = !!val; state.formValues[fd.id] = val; }

      } else if (fd.type === 'inail_picker') {
        // Seleziona il codice INAIL se salvato
        if (data.codice_tariffa) {
          selectInailCode(data.codice_tariffa);
        }

      } else if (fd.type === 'table') {
        const body = document.getElementById(`table-body-${fd.id}`);
        if (body && Array.isArray(val) && val.length) {
          body.innerHTML = '';
          val.forEach(row => {
            const div = document.createElement('div');
            div.className = 'table-row';
            div.innerHTML = buildTableRow(fd.id, fd.columns || [], row);
            body.appendChild(div);
          });
          state.formValues[fd.id] = val;
        }

      } else if (fd.type === 'checkbox_group') {
        const body = document.getElementById(`cbg-body-${fd.id}`);
        if (body && Array.isArray(val) && val.length) {
          body.innerHTML = '';
          val.forEach(row => {
            const div = document.createElement('div');
            div.innerHTML = buildCbgRow(fd.id, row, COLS_CBG);
            body.appendChild(div.firstElementChild);
          });
          state.formValues[fd.id] = val;
        }

      } else if (fd.type === 'procedure_picker') {
        // Ripristina la selezione salvata; le checkbox vengono ri-spuntate
        // quando il picker (asincrono) finisce di caricare.
        if (Array.isArray(val)) { state.formValues[fd.id] = val; _ripristinaProcedure(fd.id); }

      } else if (fd.type === 'cap20_editor') {
        // Ripristina la bozza salvata (gruppi per area compresi): senza questo
        // ramo il form riparte dai soli dati JSON e le modifiche vanno perse.
        if (val && typeof val === 'object') {
          delete state.formValues[fd.id];
          initCap20Editor(fd.id, val);      // merge con i default (chiavi nuove)
          const wrap = document.querySelector(`[data-field-id="${fd.id}"]`);
          const ed = wrap?.querySelector('.c20-editor');
          if (ed) ed.outerHTML = buildCap20Editor(fd.id, state.formValues[fd.id]) || '';
        }
      }
    }
    updateGruppo();
    updateProgressPills();
  }

  /* ── Auto fields rendering ──────────────────────────────────────────── */
  function renderAutoFields(auto) {
    const grid = document.getElementById('auto-fields-grid');
    const section = document.getElementById('auto-section');
    const countBadge = document.getElementById('auto-count');

    const entries = Object.entries(auto)
      .filter(([k, v]) => typeof v === 'string' || typeof v === 'number');

    countBadge.textContent = `${entries.length} campi`;
    section.style.display = entries.length > 0 ? 'block' : 'none';

    const labels = {
      ragione_sociale: 'Ragione Sociale', indirizzo: 'Indirizzo',
      telefono: 'Telefono', email: 'E-mail', pec: 'PEC',
      partita_iva: 'P.IVA', tipologia_attivita: 'Attività',
      datore_lavoro: 'Datore di Lavoro', rspp_nome: 'RSPP',
      rls_nome: 'RLS', medico_nome: 'Medico Competente',
      numero_dipendenti: 'N° Dipendenti',
    };

    grid.innerHTML = entries.map(([k, v]) => `
      <div class="auto-field">
        <div class="auto-field-label">${labels[k] || k.replace(/_/g, ' ')}</div>
        <div class="auto-field-value" title="${escHtml(String(v))}">${escHtml(String(v))}</div>
      </div>`).join('');
  }

  function toggleAutoSection() {
    document.getElementById('auto-section').classList.toggle('open');
  }

  /* ── Manual fields rendering ────────────────────────────────────────── */
  function renderManualFields(fields, prefill) {
    const container = document.getElementById('manual-sections');
    container.innerHTML = '';
    state.formValues = {};

    if (!fields || fields.length === 0) {
      // Capitolo interamente compilato dal JSON: stessa pagina e stessi pulsanti degli altri capitoli
      container.innerHTML = _sec('green', 'check', 'Già compilato dal JSON', 'Non c\'è nulla da completare', `
        <p class="p-alert__text" style="margin:0 0 14px;line-height:1.5">Tutti i dati di questo capitolo arrivano dal file del tecnico. Puoi controllarli con l'anteprima, oppure aprire il capitolo per modificarli. Per andare avanti usa «Prossimo Capitolo» in basso.</p>
        <button type="button" class="p-btn" onclick="App.editChapter('${escAttr(String(state.currentChapter))}')">Modifica il capitolo</button>`);
      // Svuota le pills
      const pp = document.getElementById('progress-pills');
      if (pp) pp.innerHTML = '';
      return;
    }

    // Raggruppa per sezione
    const sections = {};
    for (const fd of fields) {
      if (!sections[fd.section]) {
        sections[fd.section] = { title: fd.section_title, fields: [] };
      }
      sections[fd.section].fields.push(fd);
    }

    // Icone per sezione (usano currentColor — eredita var(--blue-700) da .manual-section-icon)
    const sectionIcons = {
      '3.1': ic('building',  15),
      '3.2': ic('user',      15),
      '3.3': ic('users',     15),
      '3.4': ic('shield',    15),
      '3.5': ic('bell',      15),
      '3.6': ic('bar_chart', 15),
      '4.1': ic('users',     15),
      '4.2': ic('grid',      15),
    };

    // Crea progress pills
    const pp = document.getElementById('progress-pills');
    if (pp) {
      pp.innerHTML = `<span class="p-h3 pills-label">Sezioni di questo capitolo:</span>` + Object.entries(sections).map(([secId, sec]) => `
        <span class="p-count pill" id="pill-${secId.replace('.', '_')}">${secId}</span>`).join('');
    }

    // Spunta per-capitolo "Usa i dati del template" (in cima al form)
    const _tmplHtml = _templateCapToggleHtml(state.currentChapter);
    if (_tmplHtml) {
      const holder = document.createElement('div');
      holder.innerHTML = _tmplHtml;
      if (holder.firstElementChild) container.appendChild(holder.firstElementChild);
    }

    Object.entries(sections).forEach(([secId, sec], sIdx) => {
      const secEl = document.createElement('div');
      // Capitolo con UNA sola sezione: niente colore/bordo laterale (non c'è nulla da distinguere);
      // il colore resta alle sotto-sezioni interne (es. Area omogenea del Cap20).
      const _solo = Object.keys(sections).length === 1;
      secEl.className = 'manual-section sec sec--' + (_solo ? 'neutro sec--solo' : _secStile(sec.title, sIdx).tone);
      secEl.id = `section-${secId.replace('.', '_')}`;
      secEl.style.animationDelay = `${sIdx * 50}ms`;

      // Conta i required in questa sezione
      const reqCount = sec.fields.filter(f => f.required &&
        f.type !== 'table' && f.type !== 'checkbox_group').length;
      const badgeText = reqCount > 0 ? `${reqCount} obbligatori` : 'opzionale';

      const _st = _secStile(sec.title, sIdx);
      secEl.innerHTML = `
        <header class="sec__hd">
          <span class="sec__ic">${ic(_st.icon, 16)}</span>
          <span class="sec__tt"><b>${escHtml(sec.title)}</b></span>
        </header>`;

      // Determina numero colonne (rispetta span_full: campi full-width non contano,
      // tabelle con span_full===false contano come colonne normali)
      const numInlineFields =
        sec.fields.filter(f =>
          (f.type === 'text' || f.type === 'number' || f.type === 'dropdown') &&
          f.span_full !== true
        ).length +
        sec.fields.filter(f =>
          (f.type === 'table' || f.type === 'checkbox_group') && f.span_full === false
        ).length;
      const cols = numInlineFields >= 3 ? 'cols-3' : (numInlineFields === 1 ? 'cols-1' : '');
      const grid = document.createElement('div');
      grid.className = `fields-grid ${cols}`;
      const wrapper = document.createElement('div');
      wrapper.className = 'fields-grid-wrapper';

      sec.fields.forEach((fd, fIdx) => {
        const delay = (sIdx * 50) + (fIdx * 40);
        const fieldEl = buildField(fd, prefill, delay);
        if (fieldEl) grid.appendChild(fieldEl);
      });

      wrapper.appendChild(grid);
      const _bd = document.createElement('div'); _bd.className = 'sec__bd';
      _bd.appendChild(wrapper);
      secEl.appendChild(_bd);

      // Se la sezione ha il gruppo (3.6), aggiunge il gruppo-box dentro la card
      if (secId === '3.6') {
        const gb = document.getElementById('gruppo-box');
        if (gb) wrapper.appendChild(gb);
      }

      container.appendChild(secEl);
    });

    // Rimuove le animazioni dai field-wrap dopo che sono completate (≈1.2s):
    // elimina gli stacking context residui che impedirebbero al dropdown INAIL
    // (position: absolute, z-index: 1000 in .inail-picker-wrap) di sovrapporsi ai fratelli.
    setTimeout(() => {
      document.querySelectorAll('#manual-sections .field-wrap').forEach(el => {
        el.style.animation = 'none';
      });
    }, 1200);
  }

  // Icona e colore della sezione dal titolo (stessa logica a colori del Cap2); se non riconosciuto, a rotazione
  // Un colore = un argomento. Ogni argomento ha il SUO colore, mai condiviso con un altro
  // (DPI verde, rischi rosso, chimico arancio, gruppi viola, ...). Vedi .sec--<tono> in style.css.
  const _TOPICS = [
    [/da completare/,                                           'todo',   'info'],
    [/\bdpi\b|dispositiv/,                                      'dpi',    'shield'],
    [/segnalet/,                                                'segn',   'alert'],
    [/chimic|sostanz|prodott|agent|cancerog|biolog|amianto|vernic|\bsds\b|schede di sicurezza/, 'chim', 'flask'],
    [/gruppo|gruppi|lavorator|persone|personale|squadra|formazione|rls|rspp|medico|addett|soci|datore|occupanti/, 'gruppi', 'users'],
    [/rischi|rumore|vibraz|incendio|emergenz|pericol|valutazion|classificazione/, 'rischi', 'alert'],
    [/misure|prevenzion|protezione|prescrizion|procedur|sicurezza|strategia|eliminazione|idoneit/, 'misure', 'shield'],
    [/attrezzatur|impiant|macchin|strument|mezzi|elettric|termic|aerauli|cantieri/, 'attr', 'tool'],
    [/fasi|ciclo|lavorazion|process|movimentaz|movimenti/,      'fasi',   'layers'],
    [/document|verbal|\bdata\b|\bdate\b|nomina|registro|allegat|informazioni del tecnico/, 'doc', 'file_text'],
    [/luogh|local|sede|ambient|edific|stabil|anagraf|azienda|ditta|attivit|contesto/, 'az', 'building'],
  ];
  function _secTopic(titolo, icona) {
    const t = String(titolo || '').toLowerCase().replace(/<[^>]*>/g, '');
    for (const [re, tone, icon] of _TOPICS) if (re.test(t)) return { tone, icon };
    return { tone: 'neutro', icon: icona || 'file_text' };
  }
  function _secStile(titolo) { return _secTopic(titolo); }

  function buildField(fd, prefill, delay) {
    const wrap = document.createElement('div');
    wrap.className = 'field-wrap';
    wrap.style.animationDelay = `${delay}ms`;
    wrap.dataset.fieldId = fd.id;

    fd = { ...fd, label: String(fd.label || '').replace(/\s*\*+\s*$/, '') };   // un solo asterisco: lo mette il componente
    const labelStar = fd.required
      ? `<span class="field-required">*</span>` : '';

    if (fd.type === 'text' || fd.type === 'number') {
      // span_full=true → occupa l'intera riga
      if (fd.span_full === true) wrap.style.gridColumn = '1 / -1';
      wrap.innerHTML = `
        <label class="field-label">${escHtml(fd.label)} ${labelStar}</label>
        <input class="field-input" type="${fd.type}" id="field-${fd.id}"
               placeholder="${escAttr(fd.placeholder)}"
               oninput="App.onFieldInput('${fd.id}', this.value)">
        ${fd.hint ? `<span class="field-hint">${escHtml(fd.hint)}</span>` : ''}
        <span class="field-error">Campo obbligatorio</span>`;

    } else if (fd.type === 'dropdown') {
      if (fd.span_full === true) wrap.style.gridColumn = '1 / -1';
      const opts = (fd.options || []).map(o =>
        `<option value="${escAttr(o)}">${escHtml(o)}</option>`).join('');
      wrap.innerHTML = `
        <label class="field-label">${escHtml(fd.label)} ${labelStar}</label>
        <select class="field-select" id="field-${fd.id}"
                onchange="App.onFieldInput('${fd.id}', this.value)">
          ${opts}
        </select>
        <span class="field-error">Campo obbligatorio</span>`;
      setTimeout(() => {
        const sel = document.getElementById(`field-${fd.id}`);
        // Default alla prima opzione SOLO se non c'è già un valore (bozza) — evita
        // di sovrascrivere il valore ripristinato da applySavedFormData.
        if (sel && sel.options.length > 0 && state.formValues[fd.id] === undefined) {
          const autoVal = state.autoFields ? state.autoFields[fd.id] : undefined;
          // «NO resta NO»: abbina anche booleani/sinonimi; un negativo dal JSON
          // seleziona l'opzione negativa invece di ricadere sulla prima opzione.
          const matched = _matchOption(autoVal, Array.from(sel.options));
          const val = (matched !== undefined) ? matched : sel.options[0].value;
          sel.value = val;
          state.formValues[fd.id] = val;
        }
      }, 0);

    } else if (fd.type === 'checkbox') {
      wrap.className += ' cols-1-override';
      wrap.style.gridColumn = '1 / -1';
      wrap.innerHTML = `
        <label class="field-checkbox">
          <input type="checkbox" id="field-${fd.id}"
                 onchange="App.onFieldInput('${fd.id}', this.checked)">
          <span>${escHtml(fd.label)}</span>
        </label>`;

    } else if (fd.type === 'turno_picker') {
      wrap.style.gridColumn = '1 / -1';
      const existing = '';
      const giorni_opts = ['Lun-Ven','Lun-Sab','Lun-Dom','Mar-Sab','Mer-Dom','Mer-Dom']
        .filter((v,i,a) => a.indexOf(v)===i)
        .map(o => `<option value="${o}">${o}</option>`).join('');
      wrap.dataset.turnoField = fd.id;
      wrap.innerHTML = `
        <label class="field-label">${escHtml(fd.label)}</label>
        <div class="turno-picker">
          <select class="field-select turno-giorni" style="width:130px"
                  onchange="App.onTurnoChange('${fd.id}')">
            <option value="">Giorni…</option>${giorni_opts}
          </select>
          <input type="time" class="field-input turno-inizio" style="width:100px"
                 onchange="App.onTurnoChange('${fd.id}')">
          <span class="turno-sep">–</span>
          <input type="time" class="field-input turno-fine" style="width:100px"
                 onchange="App.onTurnoChange('${fd.id}')">
        </div>`;

    } else if (fd.type === 'turno_semplice') {
      wrap.style.gridColumn = '1 / -1';
      const cur = String(prefill[fd.id] || '');
      let tipo = '', dataIso = '';
      const mt = cur.match(/^(Diurno e notturno|Diurno|Notturno)/i);
      if (mt) tipo = mt[1].charAt(0).toUpperCase() + mt[1].slice(1).toLowerCase();
      const mIso = cur.match(/(\d{4}-\d{2}-\d{2})/);
      const mIt = cur.match(/(\d{2})\/(\d{2})\/(\d{4})/);
      if (mIso) dataIso = mIso[1];
      else if (mIt) dataIso = `${mIt[3]}-${mIt[2]}-${mIt[1]}`;
      wrap.dataset.turnoField = fd.id;
      const opt = (v, lbl) => `<option value="${v}" ${tipo === v ? 'selected' : ''}>${lbl}</option>`;
      wrap.innerHTML = `
        <label class="field-label">${escHtml(fd.label)}</label>
        <div class="turno-picker">
          <select class="field-select turni-tipo" style="width:190px"
                  onchange="App.onTurniSemplice('${fd.id}')">
            <option value="">Tipo turno…</option>
            ${opt('Diurno', 'Diurno')}${opt('Notturno', 'Notturno')}${opt('Diurno e notturno', 'Diurno e notturno')}
          </select>
          <span class="turno-sep">data (opz.)</span>
          <input type="date" class="field-input turni-data" style="width:150px"
                 value="${dataIso}" onchange="App.onTurniSemplice('${fd.id}')">
        </div>`;

    } else if (fd.type === 'table') {
      // span_full===false → metà larghezza (affiancato); default=full
      if (fd.span_full !== false) wrap.style.gridColumn = '1 / -1';
      const rows = prefill[fd.id] || [];
      const cols = fd.columns || [];
      // Per il campo "soci": nota reattiva "Amministratore già presente"
      const adminNota = fd.id === 'soci'
        ? `<div id="admin-presente-nota" class="admin-presente-nota" style="display:none"></div>`
        : '';
      wrap.innerHTML = adminNota + buildTableInput(fd.id, fd.label, cols, rows, delay);
      if (fd.id === 'soci') {
        setTimeout(() => aggiornaNotizioneAmministratore(), 0);
      }

    } else if (fd.type === 'checkbox_group') {
      if (fd.span_full !== false) wrap.style.gridColumn = '1 / -1';
      const rows = prefill[fd.id] || [];
      wrap.innerHTML = buildCheckboxGroup(fd.id, rows);

    } else if (fd.type === 'inail_picker') {
      wrap.style.gridColumn = '1 / -1';
      wrap.className = 'inail-picker-wrap field-wrap';
      wrap.innerHTML = `
        <label class="field-label">${escHtml(fd.label)} ${labelStar}</label>
        <div class="inail-search-box">
          <span class="inail-search-icon">${ic('search', 14)}</span>
          <input class="inail-search-input" type="text" id="inail-search-input"
                 placeholder="Cerca per codice o attività (es: edil, metall, 0421)…"
                 oninput="App.onInailSearch(this.value)"
                 onfocus="App.onInailFocus()"
                 onblur="App.onInailBlur()">
        </div>
        <div class="inail-selected" id="inail-selected" style="display:none"></div>
        ${fd.hint ? `<span class="field-hint">${escHtml(fd.hint)}</span>` : ''}
        <span class="field-error">Seleziona una voce INAIL</span>`;
      // Pre-selezione INAIL dal template (spunta capitolo attiva, nessuna selezione salvata)
      if (_usaTemplateCap('1') && !state.inailSelected) {
        const rawInail = state.jsonRaw?.anagrafica?.codice_tariffa;
        if (rawInail) setTimeout(() => _preselectInailDaTemplate(rawInail), 0);
      }

    } else if (fd.type === 'cap0_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap0Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap0Editor(fd.id, cap0Data);
      wrap.innerHTML = buildCap0Editor(fd.id, cap0Data);

    } else if (fd.type === 'cap2_editor') {
      wrap.style.gridColumn = '1 / -1';
      const gruppiData = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      const gruppi = (gruppiData.gruppi || []);
      wrap.innerHTML = buildCap2Editor(fd.id, gruppi);
      setTimeout(() => initCap2Editor(fd.id, gruppi), 0);

    } else if (fd.type === 'cap3_editor') {
      wrap.style.gridColumn = '1 / -1';
      const localiData = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      const locali = (localiData.locali || []);
      wrap.innerHTML = buildCap3Editor(fd.id, locali);
      setTimeout(() => initCap3Editor(fd.id, locali), 0);

    } else if (fd.type === 'cap4_editor') {
      wrap.style.gridColumn = '1 / -1';
      const cap4Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      wrap.innerHTML = buildCap4Editor(fd.id, cap4Data);
      _loadCap4Procs(fd.id);
      setTimeout(() => initCap4Editor(fd.id, cap4Data), 0);

    } else if (fd.type === 'cap5_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap5Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap5Editor(fd.id, cap5Data);
      wrap.innerHTML = buildCap5Editor(fd.id, cap5Data);
      _loadCap5Catalog(fd.id);

    } else if (fd.type === 'cap8_editor') {
      wrap.style.gridColumn = '1 / -1';
      const cap8Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      wrap.innerHTML = buildCap8Editor(fd.id, cap8Data);
      setTimeout(() => initCap8Editor(fd.id, cap8Data), 0);

    } else if (fd.type === 'cap14_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap14Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap14Editor(fd.id, cap14Data);
      wrap.innerHTML = buildCap14Editor(fd.id, state.formValues[fd.id]);

    } else if (fd.type === 'cap6_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap6Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap6Editor(fd.id, cap6Data);
      wrap.innerHTML = buildCap6Editor(fd.id, cap6Data)
        + `<div id="cap6-native-${fd.id}" class="cap6-native"><div class="cap14-note">Caricamento schede di calcolo…</div></div>`;
      setTimeout(() => _loadCap6Native(fd.id), 0);

    } else if (fd.type === 'cap20_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap20Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap20Editor(fd.id, cap20Data);
      wrap.innerHTML = buildCap20Editor(fd.id, cap20Data);

    } else if (fd.type === 'cap10_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap10Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap10Editor(fd.id, cap10Data);
      wrap.innerHTML = buildCap10Editor(fd.id, cap10Data);

    } else if (fd.type === 'cap6b_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap6bData = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap6bEditor(fd.id, cap6bData);
      wrap.innerHTML = buildCap6bEditor(fd.id, cap6bData);

    } else if (fd.type === 'cap7_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap7Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap7Editor(fd.id, cap7Data);
      wrap.innerHTML = buildCap7Editor(fd.id, cap7Data)
        + `<div id="cap7-native-${fd.id}" class="cap6-native"><div class="cap14-note">Caricamento schede OCRA…</div></div>`;
      setTimeout(() => _loadCap7Native(fd.id), 0);

    } else if (fd.type === 'cap11_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap11Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap11Editor(fd.id, cap11Data);
      wrap.innerHTML = buildCap11Editor(fd.id, cap11Data);
      setTimeout(() => _c11InitRisultati(fd.id), 0);

    } else if (fd.type === 'cap21_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap21Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap21Editor(fd.id, cap21Data);
      wrap.innerHTML = buildCap21Editor(fd.id, cap21Data);
      setTimeout(() => wrap.querySelectorAll('select:not(.csel-hidden)').forEach(wrapSelectCustom), 0);

    } else if (fd.type === 'cap17_editor') {
      wrap.style.gridColumn = '1 / -1';
      wrap.setAttribute('data-field-id', fd.id);
      const cap17Data = (prefill[fd.id] || state.tablePrefill[fd.id] || {});
      initCap17Editor(fd.id, cap17Data);
      wrap.innerHTML = buildCap17Editor(fd.id, cap17Data);

    } else if (fd.type === 'procedure_picker') {
      wrap.style.gridColumn = '1 / -1';
      wrap.innerHTML = `<div class="field-label">${escHtml(fd.label)}</div>
        <div class="procedure-loading">Caricamento procedure…</div>`;
      const listApi = (fd.id === 'cap4_procedure') ? 'get_procedure_list_cap4' : 'get_procedure_list';
      call(listApi).then(list => {
        const html = buildProcedurePicker(fd.id, list || []);
        wrap.innerHTML = `<div class="field-label">${escHtml(fd.label)}</div>${html}`;
        initProcedurePicker(fd.id);
        // Ripristina le procedure selezionate (bozza salvata riaperta)
        _ripristinaProcedure(fd.id);
      });

    } else {
      return null;
    }

    return wrap;
  }

  /* ── Table input ────────────────────────────────────────────────────── */
  function buildTableInput(id, label, cols, preRows, delay) {
    const headCols = cols.map(([l, w]) => `<span style="flex:1;min-width:${w||200}px">${escHtml(l)}</span>`).join('');
    const initRows = preRows.map(r => buildTableRow(id, cols, r)).join('');

    return `
      <div class="table-wrap">
        ${label ? `<div class="table-label">${escHtml(label)}</div>` : ''}
        <div class="table-head">${headCols}<span style="flex:0 0 28px"></span></div>
        <div class="table-body" id="table-body-${id}">${initRows}</div>
        <div class="table-footer">
          ${_addRowH(`App.addTableRow('${id}')`, 'Aggiungi riga')}
        </div>
      </div>`;
  }

  function buildTableRow(tableId, cols, values = {}) {
    const inputs = cols.map(([label, w], i) => {
      const key = label.toLowerCase();
      const val = values[key] || values[Object.keys(values)[i]] || '';
      return `<input type="text" placeholder="${escAttr(label)}" value="${escAttr(val)}"
                     style="min-width:${w||200}px"
                     oninput="App.onTableChange('${tableId}')">`;
    }).join('');
    return `<div class="table-row">${inputs}
      ${_rmH('App.removeTableRow(this)')}</div>`;
  }

  function addTableRow(tableId) {
    const field = state.manualFields.find(f => f.id === tableId);
    const cols = field?.columns || [];
    const body = document.getElementById(`table-body-${tableId}`);
    if (!body) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = buildTableRow(tableId, cols, {});
    const row = tmp.firstElementChild;   // la .table-row già completa (niente doppio wrap)
    if (row) body.appendChild(row);
    onTableChange(tableId);
  }

  function removeTableRow(btn) {
    const row = btn.closest('.table-row');
    const body = row?.parentElement;
    if (!row || !body) return;
    row.style.transition = 'opacity .15s, transform .15s';
    row.style.opacity = '0';
    row.style.transform = 'translateX(8px)';
    setTimeout(() => {
      row.remove();
      // update state for relevant table
      const tableId = body.id.replace('table-body-', '');
      onTableChange(tableId);
    }, 160);
  }

  function onTableChange(tableId) {
    const body = document.getElementById(`table-body-${tableId}`);
    if (!body) return;
    const rows = [...body.querySelectorAll('.table-row')].map(row => {
      const inputs = [...row.querySelectorAll('input')];
      return inputs.map(i => i.value.trim());
    });
    const field = state.manualFields.find(f => f.id === tableId);
    if (field) {
      const cols = field.columns || [];
      state.formValues[tableId] = rows
        .filter(r => r.some(v => v))
        .map(r => {
          const obj = {};
          cols.forEach(([label], i) => {
            obj[label.toLowerCase()] = r[i] || '';
          });
          return obj;
        });
    }
  }

  /* ── Checkbox group (gruppi omogenei) ───────────────────────────────── */
  // Feedback Sara 2026-11-02: nella §4.2 (presenza lavoratori per gruppo
  // omogeneo) lasciare SOLO Uomini/Donne da spuntare.
  const CBG_COLS = [['Uomini', 'uomini'], ['Donne', 'donne'], ['Minori', 'minori'], ['Stranieri', 'stranieri'], ['Stagionali', 'stagionali']];

  function buildCheckboxGroup(id, preRows) {
    const COLS = CBG_COLS;
    const headCols = COLS.map(([l]) =>
      `<span class="cbg-col">${escHtml(l)}</span>`).join('');

    const initRows = preRows.map(r => buildCbgRow(id, r, COLS)).join('');

    return `
      <div class="cbg-wrap">
        <div class="cbg-header">
          <span style="flex:1">Denominazione gruppo omogeneo</span>
          ${headCols}<span style="width:36px"></span>
        </div>
        <div class="cbg-body" id="cbg-body-${id}">${initRows}</div>
        <div class="table-footer">
          ${_addRowH(`App.addCbgRow('${id}')`, 'Aggiungi gruppo')}
        </div>
      </div>`;
  }

  function buildCbgRow(id, values = {}, COLS) {
    if (!COLS) COLS = CBG_COLS;
    const nome = values.nome || '';
    const checks = COLS.map(([l, k]) => {
      const checked = (values[k] === 'SI' || values[k] === true) ? 'checked' : '';
      return `<div class="cbg-col-cb">
        <input type="checkbox" ${checked} onchange="App.onCbgChange('${id}')">
      </div>`;
    }).join('');
    return `<div class="cbg-row">
      <input type="text" placeholder="Nome gruppo…" value="${escAttr(nome)}"
             oninput="App.onCbgChange('${id}')">
      ${checks}
      ${_rmH(`App.removeCbgRow(this, '${id}')`)}
    </div>`;
  }

  function addCbgRow(id) {
    const body = document.getElementById(`cbg-body-${id}`);
    if (!body) return;
    const row = document.createElement('div');
    row.innerHTML = buildCbgRow(id, {}, null);
    body.appendChild(row.firstElementChild);
    onCbgChange(id);
  }

  function removeCbgRow(btn, id) {
    const row = btn.closest('.cbg-row');
    if (!row) return;
    row.style.transition = 'opacity .15s';
    row.style.opacity = '0';
    setTimeout(() => { row.remove(); onCbgChange(id); }, 160);
  }

  function onCbgChange(id) {
    const COLS = CBG_COLS.map(c => c[1]);
    const body = document.getElementById(`cbg-body-${id}`);
    if (!body) return;
    state.formValues[id] = [...body.querySelectorAll('.cbg-row')].map(row => {
      const nome = row.querySelector('input[type=text]')?.value.trim() || '';
      const cbs  = [...row.querySelectorAll('input[type=checkbox]')];
      const obj  = { nome };
      COLS.forEach((k, i) => { obj[k] = cbs[i]?.checked ? 'SI' : 'NO'; });
      return obj;
    }).filter(r => r.nome);
  }

  /* ── Nota reattiva "Amministratore già presente" sopra tabella soci ─── */
  function aggiornaNotizioneAmministratore() {
    const nota = document.getElementById('admin-presente-nota');
    if (!nota) return;

    const ruolo = state.formValues['ruolo_datore'] || '';
    const nome  = state.formValues['datore_lavoro']
                || state.autoFields['datore_lavoro'] || '';

    // Ruoli in cui il datore è già classificato come amministratore/dirigente
    const RUOLI_AMMIN = [
      'Amministratore', 'Presidente del c.d.a.',
      'Legale rappresentante', 'Delega ex art. 16 D.Lgs 81/2008'
    ];
    const isAmmin = RUOLI_AMMIN.includes(ruolo);

    if (isAmmin && nome) {
      nota.style.display = 'flex';
      nota.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
        <span>
          <strong>${escHtml(ruolo)} già presente:</strong> ${escHtml(nome)}
          <span class="admin-nota-hint"> — Aggiungi eventuali altri soci qui sotto</span>
        </span>`;
    } else {
      nota.style.display = 'none';
    }
  }

  /* ── Field input handler ────────────────────────────────────────────── */
  function onFieldInput(id, value) {
    state.formValues[id] = value;
    const wrap = document.querySelector(`[data-field-id="${id}"]`);
    if (wrap) wrap.classList.remove('has-error');
    if (['num_lavoratori','num_uomini','num_donne','num_minorenni','indice_infortunistico','attivita_agricola'].includes(id)) {
      updateGruppo();
    }
    if (id === 'ruolo_datore' || id === 'datore_lavoro') {
      aggiornaNotizioneAmministratore();
    }
    updateProgressPills();
    _maybeStalePreview();
  }

  /* ── Turno picker ──────────────────────────────────────────────────── */
  function onTurnoChange(fieldId) {
    const wrap = document.querySelector(`[data-turno-field="${fieldId}"]`);
    if (!wrap) return;
    const g = wrap.querySelector('.turno-giorni')?.value || '';
    const i = wrap.querySelector('.turno-inizio')?.value || '';
    const f = wrap.querySelector('.turno-fine')?.value || '';
    state.formValues[fieldId] = (g && i && f) ? `${g} ${i}–${f}` : '';
    saveChapterDraft();
  }

  // Turni semplificati: Tipo (Diurno/Notturno/Diurno e notturno) + data opzionale.
  function onTurniSemplice(fieldId) {
    const wrap = document.querySelector(`[data-turno-field="${fieldId}"]`);
    if (!wrap) return;
    const tipo = wrap.querySelector('.turni-tipo')?.value || '';
    const dataIso = wrap.querySelector('.turni-data')?.value || '';
    let val = tipo;
    if (tipo && dataIso) {
      const p = dataIso.split('-');
      const it = (p.length === 3) ? `${p[2]}/${p[1]}/${p[0]}` : dataIso;
      val = `${tipo} · dal ${it}`;
    }
    onFieldInput(fieldId, val);
  }

  /* ── Button-grid option select (sostituisce <select>) ───────────────── */
  function onOptionSelect(fieldId, btn, value) {
    const grid = document.getElementById(`field-${fieldId}`);
    if (grid) grid.querySelectorAll('.field-btn-opt').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    onFieldInput(fieldId, value);
  }

  /* ── INAIL Picker ───────────────────────────────────────────────────── */
  let _inailBlurTimer = null;

  // Il dropdown vive in <body> (portale) per evitare che finisca sotto la
  // sezione successiva o venga tagliato da antenati con transform/overflow.
  function _getInailDropdown() {
    let dd = document.getElementById('inail-dropdown');
    if (!dd) {
      dd = document.createElement('div');
      dd.id = 'inail-dropdown';
      dd.className = 'inail-dropdown';
      dd.style.display = 'none';
      document.body.appendChild(dd);
      // Scrollando il form il dropdown si detaccherebbe → nascondilo.
      document.getElementById('form-scroll')?.addEventListener('scroll', () => {
        dd.style.display = 'none';
      }, { passive: true });
    }
    return dd;
  }

  function _positionInailDropdown() {
    const box = document.querySelector('.inail-search-box');
    const dd  = document.getElementById('inail-dropdown');
    if (!box || !dd) return;
    const r = box.getBoundingClientRect();
    dd.style.top   = `${r.bottom + 4}px`;
    dd.style.left  = `${r.left}px`;
    dd.style.width = `${r.width}px`;
  }

  function onInailFocus() {
    clearTimeout(_inailBlurTimer);
    const inp = document.getElementById('inail-search-input');
    if (inp) onInailSearch(inp.value);
  }

  function onInailBlur() {
    // Ritarda per consentire il click sulle voci
    _inailBlurTimer = setTimeout(() => {
      const dd = document.getElementById('inail-dropdown');
      if (dd) dd.style.display = 'none';
    }, 200);
  }

  function onInailSearch(query) {
    const dd = _getInailDropdown();
    if (!dd) return;
    const q = (query || '').toLowerCase().trim();

    let results = state.inailCodes;
    if (q) {
      results = state.inailCodes.filter(c =>
        c.code.includes(q) ||
        c.label.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q)
      );
    }

    if (!results.length) {
      dd.innerHTML = `<div class="inail-no-results">Nessun risultato per "${escHtml(query)}"</div>`;
      _positionInailDropdown();
      dd.style.display = 'block';
      return;
    }

    const shown = results.slice(0, 15);
    dd.innerHTML = shown.map(c => {
      const rateClass = c.rate > 4 ? 'high' : 'low';
      return `
        <div class="inail-item" onmousedown="App.selectInailCode('${escAttr(c.code)}')">
          <span class="inail-code-badge">${escHtml(c.code)}</span>
          <span class="inail-item-label" title="${escHtml(c.label)}">${escHtml(c.label)}</span>
          <span class="inail-sector-tag">${escHtml(c.sector)}</span>
          <span class="inail-rate ${rateClass}">${c.rate.toFixed(1)}</span>
        </div>`;
    }).join('');

    if (results.length > 15) {
      dd.innerHTML += `<div class="inail-no-results" style="font-style:italic">
        … e altri ${results.length - 15} risultati. Affina la ricerca.
      </div>`;
    }

    _positionInailDropdown();
    dd.style.display = 'block';
  }

  // Preseleziona la voce INAIL dal template, tollerando il formato del codice
  // ("0200 Turismo e ristorazione", "0200", ecc.).
  function _preselectInailDaTemplate(raw) {
    const codes = state.inailCodes || [];
    const s = String(raw).trim();
    const digits = (s.match(/\d+/) || [])[0];
    const entry = codes.find(c => c.code === s)
               || (digits && codes.find(c => c.code === digits))
               || (digits && codes.find(c => String(c.code).replace(/\D/g, '') === digits))
               || codes.find(c => s.toLowerCase().startsWith(String(c.code).toLowerCase()));
    if (entry) selectInailCode(entry.code);
  }

  function selectInailCode(code) {
    const entry = state.inailCodes.find(c => c.code === code);
    if (!entry) return;

    state.inailSelected = entry;
    state.formValues['codice_tariffa']       = entry.code;
    state.formValues['indice_infortunistico'] = entry.rate;
    state.autoFields['indice_infortunistico'] = entry.rate;

    // Nascondi dropdown, svuota input ricerca
    const dd  = document.getElementById('inail-dropdown');
    const inp = document.getElementById('inail-search-input');
    if (dd) dd.style.display = 'none';
    if (inp) { inp.value = ''; inp.blur(); }

    // Mostra selezione attiva
    const sel = document.getElementById('inail-selected');
    const wrap = document.querySelector('.inail-picker-wrap');
    if (sel) {
      const rateClass = entry.rate > 4 ? 'high' : 'low';
      sel.innerHTML = `
        <span class="inail-selected-code">${escHtml(entry.code)}</span>
        <span class="inail-selected-label">${escHtml(entry.label)}</span>
        <span class="inail-sector-tag">${escHtml(entry.sector)}</span>
        <span class="inail-rate-badge ${rateClass}">Indice: ${entry.rate.toFixed(2)}</span>
        <button class="inail-clear-btn" onclick="App.clearInailCode()" title="Cambia selezione">${ic('x', 13)}</button>`;
      sel.style.display = 'flex';
    }
    if (wrap) wrap.classList.remove('has-error');

    // Aggiorna gruppo pronto soccorso
    updateGruppo();
    updateProgressPills();
  }

  function clearInailCode() {
    state.inailSelected = null;
    delete state.formValues['codice_tariffa'];
    delete state.formValues['indice_infortunistico'];
    delete state.autoFields['indice_infortunistico'];

    const sel = document.getElementById('inail-selected');
    const inp = document.getElementById('inail-search-input');
    if (sel) sel.style.display = 'none';
    if (inp) { inp.value = ''; inp.focus(); }

    updateGruppo();
    updateProgressPills();
  }

  /* ── Progress pills ─────────────────────────────────────────────────── */
  function updateProgressPills() {
    const sections = {};
    for (const fd of state.manualFields) {
      if (!sections[fd.section]) sections[fd.section] = { req: [], all: [] };
      sections[fd.section].all.push(fd);
      if (fd.required) sections[fd.section].req.push(fd);
    }

    Object.entries(sections).forEach(([secId, sec]) => {
      const pill = document.getElementById(`pill-${secId.replace('.', '_')}`);
      if (!pill) return;

      const reqDone = sec.req.filter(fd => {
        const v = state.formValues[fd.id];
        if (fd.type === 'inail_picker') return !!state.inailSelected;
        return v !== undefined && v !== null && String(v).trim() !== '';
      }).length;

      pill.classList.remove('active', 'done');
      if (reqDone === sec.req.length && sec.req.length > 0) {
        pill.classList.add('done');
        pill.textContent = `${secId} ✓`;
      } else {
        if (reqDone > 0) pill.classList.add('active');
        pill.textContent = secId;
      }
    });
  }

  /* ── Gruppo pronto soccorso (calcolo lato client) ───────────────────── */
  function onGruppoManuale(val) {
    state.formValues['gruppo_manuale'] = val || '';
    updateGruppo();
    saveChapterDraft();
  }

  function updateGruppo() {
    // Totale lavoratori: il campo unico `num_lavoratori` (dal JSON) è la fonte;
    // fallback alla vecchia somma uomini+donne+minorenni per i JSON vecchi.
    const totField = parseInt(state.formValues['num_lavoratori'] || state.autoFields['num_lavoratori'] || 0) || 0;
    const u = parseInt(state.formValues['num_uomini'] || state.autoFields['num_uomini'] || 0) || 0;
    const d = parseInt(state.formValues['num_donne']  || state.autoFields['num_donne']  || 0) || 0;
    const m = parseInt(state.formValues['num_minorenni'] || state.autoFields['num_minorenni'] || 0) || 0;
    const tot = totField > 0 ? totField : (u + d + m);
    const idx = parseFloat(
      String(state.formValues['indice_infortunistico'] ||
             state.autoFields['indice_infortunistico'] || '0').replace(',', '.')) || 0;
    const agr = !!(state.formValues['attivita_agricola']);

    const box = document.getElementById('gruppo-box');
    if (!box) return;

    if (tot === 0 && idx === 0) {
      box.style.display = 'none'; return;
    }

    box.style.display = 'flex';
    let gruppo = '', title = '', spieg = '';
    const man = String(state.formValues['gruppo_manuale'] || '').toUpperCase();
    if      (agr && tot > 5)      { gruppo = 'A3'; title = 'Gruppo A3'; spieg = `Attività agricola · ${tot} lavoratori a tempo pieno`; }
    else if (tot > 5 && idx > 4) { gruppo = 'A2'; title = 'Gruppo A2'; spieg = `${tot} lavoratori · indice INAIL ${idx.toFixed(2)} > 4`; }
    else if (tot > 5)            { gruppo = 'A1'; title = 'Gruppo A1'; spieg = `${tot} lavoratori · indice INAIL ${idx.toFixed(2)} ≤ 4`; }
    else if (tot >= 3)           { gruppo = 'B';  title = 'Gruppo B';  spieg = `${tot} lavoratori`; }
    else                         { gruppo = 'C';  title = 'Gruppo C';  spieg = `${tot} lavoratori totali`; }

    if (['A1', 'A2', 'A3', 'B', 'C'].includes(man)) { spieg = `Scelto a mano (calcolo automatico: ${gruppo})`; gruppo = man; title = 'Gruppo ' + man; }
    const levelClass = gruppo.startsWith('A') ? 'level-a'
                     : (gruppo === 'B' ? 'level-b' : 'level-c');
    box.className = `gruppo-box ${levelClass}`;
    box.innerHTML = `
      <div class="gruppo-badge">${escHtml(gruppo)}</div>
      <div class="gruppo-info">
        <div class="gruppo-title">${escHtml(title)} — DM 388/2003</div>
        <div class="gruppo-desc">${escHtml(spieg)}</div>
      </div>
      <select class="field-input" style="max-width:150px;margin-left:auto" title="Scegli il gruppo a mano"
        onchange="App.onGruppoManuale(this.value)">
        ${['', 'A1', 'A2', 'A3', 'B', 'C'].map(g => `<option value="${g}"${g === man ? ' selected' : ''}>${g ? 'Gruppo ' + g + ' (manuale)' : 'Automatico'}</option>`).join('')}
      </select>`;

    state.formValues['gruppo_pronto_soccorso'] = gruppo;
    state.autoFields['gruppo_pronto_soccorso'] = gruppo;
  }

  /* ── Cap2 Editor ────────────────────────────────────────────────────────── */

  const DPI_OPTIONS = [
    'Elmetto per industria ed edilizia (EN 397)',
    'Elmetto per lavori in quota tecnici (EN 12492)',
    'Elmetto per lavori elettrici (EN 50365)', 'Scarpe di sicurezza S1 (EN ISO 20345)',
    'Scarpe di sicurezza S1P (EN ISO 20345)', 'Scarpe di sicurezza S2 (EN ISO 20345)',
    'Scarpe di sicurezza S3 (EN ISO 20345)', 'Scarpe da lavoro o antiscivolo (EN ISO 20347)',
    'Maschera antipolvere FFP1 (EN 149)', 'Maschera antipolvere FFP2 (EN 149)',
    'Maschera antipolvere FFP3 (EN 149)', 'Maschera per nebbie acquose (EN 149)',
    'Maschera per nebbie oleose (EN 149)', 'Maschera per bioaerosol (EN 149)',
    'Semimaschera e maschera a pieno facciale antigas (EN 136)',
    'Semimaschera filtrante con valvole integrate (EN 405)',
    'Filtri per maschere antigas (EN 14387)', 'Filtri antiparticolato (EN 143)',
    'Filtri per saldatura (16321-2)',
    'Occhiali protettivi contro urti, schegge e spruzzi (EN ISO 16321-1)',
    'Occhiali a mascherina per polveri fini, gas o liquidi (EN ISO 16321-1)',
    'Visiere e schermi facciali (EN ISO 16321-1)',
    'Schermi e filtri per saldatura (EN 16321-2 + EN 175)',
    'Guanti per rischi meccanici (EN 388)',
    'Guanti per rischi chimici e biologici (EN ISO 374)',
    'Guanti antitaglio in maglia metallica (EN 1082)',
    'Guanti di protezione dal calore (EN 407)', 'Guanti di protezione dal freddo (EN 511)',
    'Guanti per saldatori (EN 12477)',
    'Guanti isolanti per lavori elettrici (dielettrici) (EN 60903)',
    'Guanti di protezione per utilizzatori di motosega (EN ISO 11393-4)',
    'Guanti antivibrazione (EN ISO 10819)', 'Cuffie antirumore (EN 352)',
    'Tappi auricolari (EN 352)', 'Archetti auricolari (EN 352)',
    'Indumenti da lavoro con protezione generica (EN ISO 13688)',
    'Indumenti ad alta visibilità (EN ISO 20471)',
    'Indumenti di protezione contro agenti chimici (EN 13034)',
    'Indumenti di protezione contro polveri pericolose (EN 13982)',
    'Indumenti contro le intemperie (EN 343)',
    'Indumenti protettivi per saldatura (EN ISO 11611)',
    'Indumenti protettivi contro tagli da coltelli a mano (EN 13998)',
    'Indumenti di protezione dal freddo (EN 342)',
    'Indumenti di protezione dal caldo e dalle fiamme (EN ISO 11612)',
    'Pantaloni antitaglio per motosega (EN ISO 11393-2)',
    'Giacca antitaglio per motosega (EN ISO 11393-6)',
    'Calzature protettive contro il taglio da motosega (EN ISO 17249)',
    'Ghette antitaglio per motosega (EN ISO 11393-5)',
    'Protezioni antitaglio per busto e braccia (EN ISO 11393-6, secondo il dispositivo)',
    'Dispositivi anticaduta (EN 360-1-2-3)',
    'Cappello anti UV (EN 13758-2)',
    'Abbigliamento anti UV (EN 13758-2)',
    'Creme protettive per raggi UV',
    'Giubbotto di salvataggio (EN 12402)',
    'Cuffia TNT',
  ];

  // Lista schede in JS (speculare alla lista Python)
  const SCHEDE_RISCHIO_JS = [
    "Elettrico (Utilizzo impianti ed attrezzature)",
    "Elettrico (Lavori su impianti elettrici)",
    "SCIVOLAMENTI, INCIAMPI, CADUTE",
    "CADUTA DALL'ALTO (luoghi di lavoro in quota)",
    "CADUTA DALL'ALTO (uso di scale portatili)",
    "URTI, COLPI, IMPATTI, SCHIACCIAMENTI",
    "SEPPELLIMENTI",
    "ABRASIONI, TAGLI, CESOIAMENTI",
    "PROIEZIONE MATERIALI, FRAMMENTI, SCHEGGE",
    "USTIONI TERMICHE",
    "INVESTIMENTO NEI LUOGHI DI LAVORO",
    "INVESTIMENTO SU SEDE STRADALE",
    "INCIDENTI STRADALI",
    "ANNEGAMENTO",
    "POSTURE SCORRETTE",
    "MICROCLIMA",
    "LAVORO ISOLATO",
    "LAVORO NOTTURNO",
    "AGENTI FISICI (donne in maternità)",
    "AGENTI CHIMICI (donne in maternità)",
    "AGENTI BIOLOGICI (donne in maternità)",
    "DIFFERENZE DI GENERE",
    "LAVORATORI STRANIERI",
    "DIFFERENZE DI ETÀ",
    "LAVORO MINORILE",
    "ALTERNANZA SCUOLA – LAVORO",
    "ATTIVITA' USURANTI",
    "ESPOSIZIONE A RADIAZIONI SOLARI",
    "RISCHIO RAPINA",
    "SOSTANZE STUPEFACENTI E PSICOTROPE",
    "ALCOL",
    "AMBIENTI CONFINATI",
    "AGGRESSIONE IN AMBITO SANITARIO",
  ];

  // Lista rischi Allegato IV per Cap3 (speculare alla lista Python)
  const RISCHI_ALLEGATO_IV_JS = [
    {rif:'(art. 63)', desc:'Accessibilità per diversamente abili'},
    {rif:'Punto 1.1',  desc:'Stabilità e solidità'},
    {rif:'Punto 1.2',  desc:'Altezza, cubatura e superficie'},
    {rif:'Punto 1.3',  desc:'Pavimenti, muri, soffitti, finestre e lucernari'},
    {rif:'Punto 1.3',  desc:'Scale e marciapiedi mobili, banchina e rampe di carico'},
    {rif:'Punto 1.4',  desc:'Vie di circolazione, zone di pericolo, pavimenti e passaggi'},
    {rif:'Punto 1.5',  desc:'Vie e uscite di emergenza'},
    {rif:'Punto 1.6',  desc:'Porte e portoni'},
    {rif:'Punto 1.7',  desc:'Scale'},
    {rif:'Punto 1.8',  desc:'Posti di lavoro e di passaggio e luoghi di lavoro esterni'},
    {rif:'Punto 1.9',  desc:'Microclima'},
    {rif:'Punto 1.10', desc:'Illuminazione naturale ed artificiale dei luoghi di lavoro'},
    {rif:'Punto 1.11', desc:'Locali di riposo e refezione'},
    {rif:'Punto 1.12', desc:'Spogliatoi e armadi per il vestiario'},
    {rif:'Punto 1.13', desc:'Servizi igienico assistenziali'},
    {rif:'Punto 3',    desc:'Lavori in vasche, canalizzazioni, tubazioni, serbatoi, recipienti, silos'},
  ];

  function buildCap2Editor(fieldId, gruppi) {
    // Spunta Cap2 semplificato (ristoranti/negozi/uffici) — proprio nel Cap2 così
    // non si perde (feedback Marco 2026-11-13). Stato per-cliente.
    const simp = !!(state.currentClient && state.currentClient.cap2_semplificato);
    const toggle = `
      <div class="p-row cap2-simp-toggle" title="Usa il Capitolo 2 nella variante per ristoranti, negozi e uffici (schede §3 senza compressori e carrelli elevatori)">
        <div class="p-row__text"><b>Capitolo 2 semplificato</b> — ristoranti / negozi / uffici
          <span class="p-row__note">schede §3 senza compressori e carrelli elevatori</span></div>
        <div class="p-row__control">${_segSiNo(simp, 'App.onToggleCap2Semplificato(true)', 'App.onToggleCap2Semplificato(false)', { sm: true, id: 'cap2-simp-seg', label: 'Capitolo 2 semplificato' })}</div>
      </div>`;
    if (!gruppi || gruppi.length === 0) {
      return toggle + `<div class="cap2-no-data">Nessun gruppo omogeneo trovato nel JSON.</div>`;
    }
    return toggle + gruppi.map((g, gi) => buildCap2Group(fieldId, g, gi)).join('');
  }

  // Sezione con icona e colore (tone: blue | green | amber | red) — per capitoli lunghi (Cap2, Cap14…)
  function _sec(tone, icon, title, hint, body) {
    ({ tone, icon } = _secTopic(title, icon));
    return `<section class="sec sec--${tone}">
      <header class="sec__hd">
        <span class="sec__ic">${ic(icon, 16)}</span>
        <span class="sec__tt"><b>${title}</b>${hint ? `<small>${hint}</small>` : ''}</span>
      </header>
      <div class="sec__bd">${body}</div>
    </section>`;
  }

  // Apertura/chiusura di una sezione colorata quando il contenuto è già scritto in linea
  function _secOpen(tone, icon, title, hint) {
    ({ tone, icon } = _secTopic(title, icon));
    return `<section class="sec sec--${tone}">
      <header class="sec__hd">
        <span class="sec__ic">${ic(icon, 16)}</span>
        <span class="sec__tt"><b>${title}</b>${hint ? `<small>${hint}</small>` : ''}</span>
      </header>
      <div class="sec__bd">`;
  }
  function _secClose() { return '</div></section>'; }

  function buildCap2Group(fieldId, g, gi) {
    const gid = `cap2-g${gi}`;
    const idx = g.idx || (gi + 1);
    const nome = escHtml(g.nome || `Gruppo ${idx}`);

    const fasiSrc = g.fasi && g.fasi.length > 0 ? g.fasi
      : (g.fasi_dpi && g.fasi_dpi.length > 0 ? g.fasi_dpi : [{fase: ''}]);
    const fasiHtml = fasiSrc.map((f, fi) => buildFaseRow(gid, fi, f)).join('');

    const selDpi = Array.isArray(g.dpi_gruppo) && g.dpi_gruppo.length > 0 ? g.dpi_gruppo
      : (g.fasi_dpi ? [...new Set(g.fasi_dpi.flatMap(f => f.dpi || []))] : []);
    const dpiGroupChecks = DPI_OPTIONS.map(d => {
      const ch = selDpi.some(s => s.toLowerCase() === d.toLowerCase()) ? 'checked' : '';
      return `<label class="dpi-check"><input type="checkbox" value="${escAttr(d)}" ${ch}> ${escHtml(d)}</label>`;
    }).join('');

    const schedeHtml = SCHEDE_RISCHIO_JS.map((s, si) => {
      const scheda = (g.schede || [])[si] || {};
      const pv = parseInt(scheda.p) || 0;
      const dv = parseInt(scheda.d) || 0;
      const pxd = (pv > 0 && dv > 0) ? pv * dv : 0;
      const rc = pxd === 0 ? '' : pxd <= 3 ? 'r-low' : pxd <= 6 ? 'r-mild' : pxd <= 9 ? 'r-high' : 'r-vhigh';
      const pBtns = [1,2,3,4].map(v =>
        `<button class="risk-btn${pv===v?' active':''}" onclick="App.onCap2SchedaChange('${fieldId}',${gi},${si},'p',${v})" data-v="${v}">${v}</button>`).join('');
      const dBtns = [1,2,3,4].map(v =>
        `<button class="risk-btn${dv===v?' active':''}" onclick="App.onCap2SchedaChange('${fieldId}',${gi},${si},'d',${v})" data-v="${v}">${v}</button>`).join('');
      return `<tr id="${gid}-s${si}-row">
        <td style="text-align:center;color:var(--gray-600);font-size:10.5px">${si+1}</td>
        <td>${escHtml(s)}</td>
        <td class="risk-pd-cell">
          <div class="risk-pd-group">
            <span class="risk-pd-label">P</span>
            <div class="risk-btns">${pBtns}</div>
            <span class="risk-pd-sep">×</span>
            <span class="risk-pd-label">D</span>
            <div class="risk-btns">${dBtns}</div>
          </div>
        </td>
        <td class="risk-pxd ${rc}" id="${gid}-s${si}-pxd">${pxd || '—'}</td>
      </tr>`;
    }).join('');

    return `
    <div class="cap2-accordion" id="${gid}" data-field-id="${fieldId}">
      <div class="cap2-accordion-header" onclick="App.toggleCap2Group('${gid}')">
        <span class="cap2-group-num">${idx}</span>
        <span class="cap2-group-nome">${nome}</span>
        <span class="cap2-toggle-icon" style="margin-left:auto">${ic(gi === 0 ? 'chevron_up' : 'chevron_down',13)}</span>
      </div>
      <div class="cap2-accordion-body${gi === 0 ? ' open' : ''}" id="${gid}-body">
        ${_sec('blue', 'building', 'Gruppo e attività', 'Come si chiama il gruppo e che lavoro svolge', `
          <div style="margin-bottom:10px">
            <label class="field-label">Nome gruppo</label>
            <input class="field-input" type="text" value="${escAttr(g.nome||'')}"
              oninput="App.onCap2FieldChange('${fieldId}',${gi},'nome',this.value)">
          </div>
          <div>
            <label class="field-label">Descrizione sintetica delle fasi</label>
            <textarea class="field-textarea" rows="4"
              oninput="App.onCap2FieldChange('${fieldId}',${gi},'descrizione',this.value)"
              >${escHtml(g.descrizione||'')}</textarea>
          </div>`)}

        ${_sec('green', 'tool', 'Attrezzature e impianti', 'Cosa usa il gruppo per lavorare', `
          <div class="cap2-row-2col">
            <div>
              <label class="field-label">Attrezzature</label>
              ${buildCap2List(fieldId, gi, 'attrezzature_text', g.attrezzature || [], 'es. Trapano')}
            </div>
            <div>
              <label class="field-label">Impianti presenti <span class="cap2-derived-tag">precompilati</span></label>
              ${buildCap2List(fieldId, gi, 'impianti_text', g.impianti || [], 'es. Impianto elettrico')}
            </div>
          </div>
          <div class="cap2-derived-note">Gli impianti arrivano dalla sezione <b>Impianti</b>: puoi modificarli qui.</div>`)}

        ${_sec('amber', 'flask', 'Sostanze pericolose', 'Prodotti chimici, agenti cancerogeni e biologici', `
          <label class="field-label">Prodotti chimici <span class="cap2-derived-tag">precompilati</span></label>
          ${buildCap2List(fieldId, gi, 'chimici_text', g.prodotti_chimici || [], 'es. Detergente')}
          <div class="cap2-derived-note">Sono gli stessi del <b>Cap.14</b>; puoi aggiungerne altri a mano.</div>
          <div class="cap2-row-2col" style="margin-top:12px">
            <div>
              <label class="field-label">Agenti cancerogeni <span class="cap2-derived-tag">vuoto se non presenti</span></label>
              ${buildCap2List(fieldId, gi, 'agenti_cancerogeni_text', g.agenti_cancerogeni || [], 'es. Polvere di legno duro')}
            </div>
            <div>
              <label class="field-label">Agenti biologici <span class="cap2-derived-tag">vuoto se non presenti</span></label>
              ${buildCap2List(fieldId, gi, 'agenti_biologici_text', g.agenti_biologici || [], 'es. Legionella')}
            </div>
          </div>`)}

        ${_sec('blue', 'layers', 'Fasi di lavoro', 'Le attività svolte, una dopo l\'altra; per ogni fase puoi scegliere i DPI', `
          <div class="cap2-fasi-body" id="${gid}-fasi">${fasiHtml}</div>
          <div class="sec__actions">
            ${_addRowH(`App.addCap2Fase('${fieldId}',${gi})`, 'Aggiungi fase')}
            <button class="btn-add-row"
              title="Crea una fase per ogni titolo (riga breve senza punto finale) della descrizione sintetica"
              onclick="App.importaFasiDaDescrizione('${fieldId}',${gi})">
              Prendi i titoli dalla descrizione
            </button>
          </div>`)}

        ${_sec('green', 'shield', 'DPI del gruppo', 'Dispositivi di protezione individuale validi per tutto il gruppo', `
          <details class="dpi-details">
            <summary class="dpi-summary">Scegli i DPI <span class="dpi-hint">(clicca per aprire)</span></summary>
            <input class="dpi-search" placeholder="Cerca DPI…" oninput="App.filterDpi(this)">
            <div class="cap2-dpi-checks" id="${gid}-dpi">${dpiGroupChecks}</div>
          </details>`)}

        ${_sec('red', 'alert', 'Valutazione dei rischi', `Probabilità (P) × Danno (D) per «${nome}»`, `
          <div style="overflow-x:auto">
            <table class="risk-matrix">
              <thead><tr>
                <th style="width:36px">N.</th>
                <th style="text-align:left">Rischio</th>
                <th>P &nbsp;×&nbsp; D</th>
                <th style="width:60px">R</th>
              </tr></thead>
              <tbody>${schedeHtml}</tbody>
            </table>
          </div>`)}
      </div>
    </div>`;
  }

  // Filtra l'elenco DPI (57 voci) in base al testo digitato.
  function filterDpi(inp) {
    const q = (inp.value || '').toLowerCase().trim();
    let cont = inp.nextElementSibling;
    while (cont && !cont.classList.contains('cap2-dpi-checks')) cont = cont.nextElementSibling;
    if (!cont) return;
    cont.querySelectorAll('.dpi-check').forEach(l => {
      l.style.display = (!q || l.textContent.toLowerCase().includes(q)) ? '' : 'none';
    });
  }

  function buildFaseRow(gid, fi, fase) {
    const faseName = escAttr((fase && fase.fase) || '');
    const faseDpi = (fase && Array.isArray(fase.dpi)) ? fase.dpi : [];
    const dpiChecks = DPI_OPTIONS.map(d => {
      const ch = faseDpi.some(s => s.toLowerCase() === d.toLowerCase()) ? 'checked' : '';
      return `<label class="dpi-check"><input type="checkbox" value="${escAttr(d)}" ${ch} onchange="App.onCap2FaseDpiToggle('${gid}')"> ${escHtml(d)}</label>`;
    }).join('');
    return `<div class="cap2-fase-row" id="${gid}-fase${fi}">
      <div class="cap2-fase-header">
        <span class="cap2-fase-num">Fase ${fi + 1}</span>
        <input class="field-input" type="text" placeholder="Nome fase / attività…"
          value="${faseName}" style="flex:1">
        ${_rmH('App.removeCap2Fase(this)', 'Elimina fase')}
      </div>
      <div class="cap2-fase-dpi">
        <details class="dpi-details">
          <summary class="dpi-summary">DPI di questa fase <span class="dpi-hint">(clicca per aprire)</span></summary>
          <input class="dpi-search" placeholder="Cerca DPI…" oninput="App.filterDpi(this)">
          <div class="cap2-dpi-checks cap2-fase-dpi-checks" id="${gid}-fase${fi}-dpi">${dpiChecks}</div>
        </details>
      </div>
    </div>`;
  }

  // Rinumera le etichette "Fase N" dopo aggiunta/rimozione.
  function _renumberCap2Fasi(container) {
    if (!container) return;
    container.querySelectorAll('.cap2-fase-row .cap2-fase-num').forEach((el, i) => {
      el.textContent = `Fase ${i + 1}`;
    });
  }

  function initCap2Editor(fieldId, initialGruppi) {
    if (!state.formValues[fieldId]) {
      state.formValues[fieldId] = { gruppi: JSON.parse(JSON.stringify(initialGruppi)) };
    }
  }

  function toggleCap2Group(gid) {
    const accordion = document.getElementById(gid);
    const fieldId = accordion?.dataset.fieldId;
    if (fieldId) {
      document.querySelectorAll(`.cap2-accordion[data-field-id="${fieldId}"] .cap2-accordion-body`)
        .forEach(b => {
          if (b.id !== `${gid}-body`) {
            b.classList.remove('open');
            const hdr = document.getElementById(b.id.replace('-body', ''))?.querySelector('.cap2-toggle-icon');
            if (hdr) hdr.innerHTML = ic('chevron_down', 13);
          }
        });
    }
    const body = document.getElementById(`${gid}-body`);
    if (!body) return;
    const isOpen = body.classList.toggle('open');
    const header = accordion?.querySelector('.cap2-toggle-icon');
    if (header) header.innerHTML = ic(isOpen ? 'chevron_up' : 'chevron_down', 13);
  }

  function onCap2FieldChange(fieldId, gi, key, value) {
    _ensureCap2State(fieldId, gi);
    const g = state.formValues[fieldId].gruppi[gi];
    if (key === 'attrezzature_text') {
      g.attrezzature = value.split('\n').map(s => s.trim()).filter(Boolean);
      _attrShareSave('2', fieldId);
    } else if (key === 'chimici_text') {
      g.prodotti_chimici = value.split('\n').map(s => s.trim()).filter(Boolean);
    } else if (key === 'agenti_cancerogeni_text') {
      g.agenti_cancerogeni = value.split('\n').map(s => s.trim()).filter(Boolean);
    } else if (key === 'agenti_biologici_text') {
      g.agenti_biologici = value.split('\n').map(s => s.trim()).filter(Boolean);
    } else if (key === 'impianti_text') {
      g.impianti = value.split('\n').map(s => s.trim()).filter(Boolean);
    } else {
      g[key] = value;
    }
  }

  /* ── Cap2: editor a righe (una voce per riga) al posto delle textarea ───── */
  function _cap2ListRow(fieldId, gi, textKey, val, ph) {
    return `<div class="cap2-list-row">
      <input class="field-input cap2-list-in" type="text" value="${escAttr(val || '')}"
        placeholder="${escAttr(ph || '')}"
        oninput="App.onCap2ListSync('${fieldId}',${gi},'${textKey}')">
      ${_rmH(`App.onCap2ListRemove(this,'${fieldId}',${gi},'${textKey}')`, 'Rimuovi')}
    </div>`;
  }

  function buildCap2List(fieldId, gi, textKey, items, ph) {
    const cid = `cap2list-${gi}-${textKey}`;
    const list = (items && items.length ? items : ['']);
    const rows = list.map(v => _cap2ListRow(fieldId, gi, textKey, v, ph)).join('');
    return `<div class="cap2-list" id="${cid}">
      ${rows}
      ${_addRowH(`App.onCap2ListAdd('${fieldId}',${gi},'${textKey}','${escAttr(ph || '')}')`, 'Aggiungi')}
    </div>`;
  }

  function onCap2ListSync(fieldId, gi, textKey) {
    const box = document.getElementById(`cap2list-${gi}-${textKey}`);
    if (!box) return;
    const vals = [...box.querySelectorAll('.cap2-list-in')]
      .map(i => i.value.trim()).filter(Boolean);
    onCap2FieldChange(fieldId, gi, textKey, vals.join('\n'));
  }

  function onCap2ListAdd(fieldId, gi, textKey, ph) {
    const box = document.getElementById(`cap2list-${gi}-${textKey}`);
    if (!box) return;
    const addBtn = box.querySelector('.p-add-row');
    const tmp = document.createElement('div');
    tmp.innerHTML = _cap2ListRow(fieldId, gi, textKey, '', ph);
    box.insertBefore(tmp.firstElementChild, addBtn);
    const ins = box.querySelectorAll('.cap2-list-in');
    if (ins.length) ins[ins.length - 1].focus();
  }

  function onCap2ListRemove(btn, fieldId, gi, textKey) {
    const row = btn.closest('.cap2-list-row');
    if (row) row.remove();
    onCap2ListSync(fieldId, gi, textKey);
  }

  function onCap2FaseDpiToggle(gid) {
    const acc = document.getElementById(gid);
    if (!acc) return;
    const sel = new Set(
      [...acc.querySelectorAll('.cap2-fase-dpi-checks input[type=checkbox]:checked')]
        .map(c => c.value.toLowerCase()));
    const groupBox = document.getElementById(`${gid}-dpi`);
    if (!groupBox) return;
    groupBox.querySelectorAll('input[type=checkbox]').forEach(c => {
      if (sel.has(c.value.toLowerCase())) c.checked = true;
    });
  }

  function onCap2SchedaChange(fieldId, gi, si, prop, val) {
    _ensureCap2State(fieldId, gi);
    const g = state.formValues[fieldId].gruppi[gi];
    if (!g.schede) g.schede = Array.from({length:33}, (_,i) => ({id:i+1,presente:false,p:0,d:0}));
    if (!g.schede[si]) g.schede[si] = {id:si+1, presente:false, p:0, d:0};
    const sch = g.schede[si];
    const cur = parseInt(sch[prop]) || 0;
    sch[prop] = (cur === val) ? 0 : val;
    sch.presente = sch.p > 0 && sch.d > 0;

    const pxd = sch.presente ? sch.p * sch.d : 0;
    const rc = pxd === 0 ? '' : pxd <= 3 ? 'r-low' : pxd <= 6 ? 'r-mild' : pxd <= 9 ? 'r-high' : 'r-vhigh';

    const rowEl = document.getElementById(`cap2-g${gi}-s${si}-row`);
    if (rowEl) {
      rowEl.querySelectorAll('.risk-btns').forEach((group, idx) => {
        const type = idx === 0 ? 'p' : 'd';
        const cur2 = parseInt(sch[type]) || 0;
        group.querySelectorAll('.risk-btn').forEach(btn =>
          btn.classList.toggle('active', parseInt(btn.dataset.v) === cur2));
      });
    }

    const pxdEl = document.getElementById(`cap2-g${gi}-s${si}-pxd`);
    if (pxdEl) { pxdEl.textContent = pxd || '—'; pxdEl.className = `risk-pxd ${rc}`; }
    saveChapterDraft();
  }

  function addCap2Fase(fieldId, gi) {
    _ensureCap2State(fieldId, gi);
    const g = state.formValues[fieldId].gruppi[gi];
    if (!g.fasi) g.fasi = [];
    const fi = g.fasi.length;
    g.fasi.push({fase: ''});
    const container = document.getElementById(`cap2-g${gi}-fasi`);
    if (container) {
      const div = document.createElement('div');
      div.innerHTML = buildFaseRow(`cap2-g${gi}`, fi, {fase: ''});
      container.appendChild(div.firstElementChild);
      _renumberCap2Fasi(container);
    }
  }

  // Titoli delle fasi presi dalla descrizione sintetica: ogni riga breve (≤ 90 caratteri, senza
  // punto finale) diventa una fase, così il titolo si scrive una volta sola.
  function importaFasiDaDescrizione(fieldId, gi) {
    _ensureCap2State(fieldId, gi);
    const g = state.formValues[fieldId].gruppi[gi];
    const titoli = String(g.descrizione || '').split(/\r?\n/).map(s => s.trim())
      .filter(s => s && s.length <= 90 && !/[.;:]$/.test(s));
    if (!titoli.length) { toast('Nella descrizione non ci sono righe-titolo (una per riga, brevi, senza punto finale).', 'info', 5000); return; }
    if (!g.fasi) g.fasi = [];
    const esistenti = new Set(g.fasi.map(f => String(f.fase || '').trim().toLowerCase()));
    const container = document.getElementById(`cap2-g${gi}-fasi`);
    let n = 0;
    titoli.forEach(t => {
      if (esistenti.has(t.toLowerCase())) return;
      // riusa una fase vuota se presente, altrimenti ne aggiunge una
      const vuota = g.fasi.findIndex(f => !String(f.fase || '').trim());
      if (vuota >= 0) {
        g.fasi[vuota].fase = t;
        const inp = container && container.querySelectorAll('.cap2-fase-row')[vuota]?.querySelector('input[type=text]');
        if (inp) inp.value = t;
      } else {
        const fi = g.fasi.length;
        g.fasi.push({ fase: t });
        if (container) {
          const div = document.createElement('div');
          div.innerHTML = buildFaseRow(`cap2-g${gi}`, fi, { fase: t });
          container.appendChild(div.firstElementChild);
        }
      }
      esistenti.add(t.toLowerCase()); n++;
    });
    if (container) _renumberCap2Fasi(container);
    toast(n ? `${n} fase/i aggiunta/e dalla descrizione` : 'Le fasi della descrizione ci sono già', n ? 'success' : 'info', 3500);
  }

  function removeCap2Fase(btn) {
    const row = btn.closest('.cap2-fase-row');
    if (!row) return;
    row.style.opacity = '0';
    setTimeout(() => {
      const container = row.parentElement;
      row.remove();
      // Ri-serializza le fasi rimaste
      if (!container) return;
      const accEl = container.closest('.cap2-accordion');
      if (!accEl) return;
      const fieldId = accEl.dataset.fieldId;
      const match = accEl.id.match(/cap2-g(\d+)/);
      if (!match || !fieldId) return;
      const gi = parseInt(match[1]);
      _ensureCap2State(fieldId, gi);
      const g = state.formValues[fieldId].gruppi[gi];
      const rows = [...container.querySelectorAll('.cap2-fase-row')];
      // Conserva ANCHE i DPI di ciascuna fase rimasta (prima venivano persi).
      g.fasi = rows.map(r => ({
        fase: r.querySelector('input[type=text]')?.value || '',
        dpi: [...r.querySelectorAll('.cap2-fase-dpi-checks input[type=checkbox]:checked')].map(c => c.value),
      }));
      _renumberCap2Fasi(container);
    }, 160);
  }

  function _ensureCap2State(fieldId, gi) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = {gruppi:[]};
    if (!state.formValues[fieldId].gruppi) state.formValues[fieldId].gruppi = [];
    while (state.formValues[fieldId].gruppi.length <= gi) {
      const i = state.formValues[fieldId].gruppi.length;
      state.formValues[fieldId].gruppi.push({
        idx:i+1, nome:'', descrizione:'',
        attrezzature:[], prodotti_chimici:[],
        rischi_json:{}, fasi:[], dpi_gruppo:[],
        schede: Array.from({length:33}, (_,j)=>({id:j+1,presente:false,p:'',d:''})),
      });
    }
  }

  /* ── Cap3 Editor (Luoghi di Lavoro) ─────────────────────────────────────── */

  function buildCap3Editor(fieldId, locali) {
    if (!locali || locali.length === 0) {
      return `<div class="cap2-no-data">Nessun luogo di lavoro trovato nel file JSON.</div>
        ${_addBlockH(`App.onCap3AddManual('${fieldId}')`, 'Aggiungi luogo manualmente')}`;
    }
    return locali.map((loc, li) => buildCap3Locale(fieldId, loc, li)).join('')
      + _addBlockH(`App.onCap3AddLocale('${fieldId}')`, 'Aggiungi locale');
  }

  function _c3Rebuild(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    const locali = state.formValues[fieldId]?.locali || [];
    if (outer) outer.innerHTML = buildCap3Editor(fieldId, locali);
    saveChapterDraft();
  }

  function onCap3AddManual(fieldId) {
    if (!confirm('Il file JSON non contiene luoghi di lavoro. Vuoi aggiungerli manualmente?')) return;
    onCap3AddLocale(fieldId);
  }

  function onCap3AddLocale(fieldId) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = { locali: [] };
    if (!Array.isArray(state.formValues[fieldId].locali)) state.formValues[fieldId].locali = [];
    const locali = state.formValues[fieldId].locali;
    locali.push({
      idx: locali.length + 1, nome: '', descrizione: '', superficie_mq: '',
      caratteristica: '', attivita_svolte: '',
      rischi: Array.from({ length: 16 }, (_, j) => ({ id: j + 1, presente: false, p: '', d: '' })),
    });
    _c3Rebuild(fieldId);
  }

  function onCap3RemoveLocale(fieldId, li) {
    const locali = state.formValues[fieldId]?.locali;
    if (!Array.isArray(locali)) return;
    locali.splice(li, 1);
    locali.forEach((l, i) => { l.idx = i + 1; });
    _c3Rebuild(fieldId);
  }

  // Rischi Allegato IV "situazionali": possono esserci o no in azienda.
  // Per questi si chiede esplicitamente Presente/Non presente; se "Non presente"
  // la riga NON viene compilata affatto (feedback 2026-09-24).
  const CAP3_OPTIONAL_RI = new Set([8, 13, 14, 15]); // Scale 1.7, Spogliatoi 1.12, Servizi 1.13, Vasche/silos

  function _cap3RowHtml(fieldId, li, ri, r, rischio) {
    const lid = `cap3-l${li}`;
    const optional = CAP3_OPTIONAL_RI.has(ri);
    const pv = parseInt(rischio.p) || 0;
    const dv = parseInt(rischio.d) || 0;
    // Per le righe opzionali la presenza è ESPLICITA (rischio.presente).
    const presente = optional ? (rischio.presente !== false && rischio.presente !== undefined ? !!rischio.presente : false)
                              : true;
    const pxd = (pv > 0 && dv > 0) ? pv * dv : 0;
    const rc = pxd === 0 ? '' : pxd <= 3 ? 'r-low' : pxd <= 6 ? 'r-mild' : pxd <= 9 ? 'r-high' : 'r-vhigh';
    const pBtns = [1,2,3,4].map(v =>
      `<button class="risk-btn${pv===v?' active':''}" onclick="App.onCap3RischioChange('${fieldId}',${li},${ri},'p',${v})" data-v="${v}">${v}</button>`).join('');
    const dBtns = [1,2,3,4].map(v =>
      `<button class="risk-btn${dv===v?' active':''}" onclick="App.onCap3RischioChange('${fieldId}',${li},${ri},'d',${v})" data-v="${v}">${v}</button>`).join('');
    const presToggle = optional ? `
        <div class="cap3-pres-toggle">${_segHtml([
          { label: 'Presente', pressed: !!presente, onclick: `App.onCap3PresenteToggle('${fieldId}',${li},${ri},true)` },
          { label: 'Non presente', pressed: !presente, onclick: `App.onCap3PresenteToggle('${fieldId}',${li},${ri},false)` }],
          { sm: true, label: 'Presenza' })}</div>` : '';
    const pdBlock = (!optional || presente) ? `
          <div class="risk-pd-group">
            <span class="risk-pd-label">P</span>
            <div class="risk-btns">${pBtns}</div>
            <span class="risk-pd-sep">×</span>
            <span class="risk-pd-label">D</span>
            <div class="risk-btns">${dBtns}</div>
          </div>` : `<span class="cap3-esclusa">Non valutata (esclusa)</span>`;
    return `<tr id="${lid}-r${ri}-row">
        <td style="font-size:10.5px;color:var(--gray-600);white-space:nowrap">${escHtml(r.rif)}</td>
        <td style="font-size:11px">${escHtml(r.desc)}</td>
        <td class="risk-pd-cell">${presToggle}${pdBlock}</td>
        <td class="risk-pxd ${rc}" id="${lid}-r${ri}-pxd">${(!optional||presente)?(pxd || '—'):'—'}</td>
      </tr>`;
  }

  function buildCap3Locale(fieldId, loc, li) {
    const lid = `cap3-l${li}`;
    const idx = loc.idx || (li + 1);
    const nome = escHtml(loc.nome || `Locale ${idx}`);

    const rischiHtml = RISCHI_ALLEGATO_IV_JS.map((r, ri) => {
      const rischio = (loc.rischi || [])[ri] || {};
      return _cap3RowHtml(fieldId, li, ri, r, rischio);
    }).join('');

    return `
    <div class="cap2-accordion" id="${lid}" data-field-id="${fieldId}">
      <div class="cap2-accordion-header" onclick="App.toggleCap3Locale('${lid}')">
        <span class="cap2-group-num">${idx}</span>
        <span class="cap2-group-nome">${nome}</span>
        <span class="cap2-toggle-icon" style="margin-left:auto">${ic(li === 0 ? 'chevron_up' : 'chevron_down',13)}</span>
        <button class="cap3-rm-btn" onclick="event.stopPropagation();App.onCap3RemoveLocale('${fieldId}',${li})" title="Rimuovi locale">✕</button>
      </div>
      <div class="cap2-accordion-body${li === 0 ? ' open' : ''}" id="${lid}-body">
        ${_secOpen('blue', 'building', 'Dati del locale', 'Nome, caratteristiche, descrizione e superficie')}
        <div class="cap2-row-2col" style="margin-bottom:10px">
          <div>
            <label class="field-label">Nome locale</label>
            <input class="field-input" type="text" value="${escAttr(loc.nome||'')}"
              oninput="App.onCap3FieldChange('${fieldId}',${li},'nome',this.value)">
          </div>
          <div>
            <label class="field-label">Caratteristica (es. Fuori terra, Seminterrato)</label>
            <input class="field-input" type="text" value="${escAttr(loc.caratteristica||'')}"
              oninput="App.onCap3FieldChange('${fieldId}',${li},'caratteristica',this.value)">
          </div>
        </div>
        <div style="margin-bottom:10px">
          <label class="field-label">Descrizione</label>
          <textarea class="field-textarea" rows="3"
            oninput="App.onCap3FieldChange('${fieldId}',${li},'descrizione',this.value)"
            >${escHtml(loc.descrizione||'')}</textarea>
        </div>
        <div class="cap2-row-2col" style="margin-bottom:10px">
          <div>
            <label class="field-label">Attività svolte</label>
            <textarea class="field-textarea" rows="2"
              oninput="App.onCap3FieldChange('${fieldId}',${li},'attivita_svolte',this.value)"
              >${escHtml(loc.attivita_svolte||'')}</textarea>
          </div>
          <div>
            <label class="field-label">Superficie (m²)</label>
            <input class="field-input" type="number" value="${escAttr(String(loc.superficie_mq||''))}"
              oninput="App.onCap3FieldChange('${fieldId}',${li},'superficie_mq',this.value)">
          </div>
        </div>

        ${_secClose()}
        ${_secOpen('red', 'alert', 'Valutazione rischi Allegato IV', `Probabilità (P) × Danno (D) per «${nome}»`)}
        <div style="overflow-x:auto">
          <table class="risk-matrix">
            <thead>
              <tr>
                <th style="width:90px;text-align:left">Rif. All. IV</th>
                <th style="text-align:left">Rischio</th>
                <th>P &nbsp;×&nbsp; D</th>
                <th style="width:60px">R</th>
              </tr>
            </thead>
            <tbody>${rischiHtml}</tbody>
          </table>
        </div>
        ${_secClose()}
      </div>
    </div>`;
  }

  function initCap3Editor(fieldId, initialLocali) {
    if (!state.formValues[fieldId]) {
      state.formValues[fieldId] = { locali: JSON.parse(JSON.stringify(initialLocali)) };
    }
  }

  function toggleCap3Locale(lid) {
    const accordion = document.getElementById(lid);
    const fieldId = accordion?.dataset.fieldId;
    if (fieldId) {
      document.querySelectorAll(`.cap2-accordion[data-field-id="${fieldId}"] .cap2-accordion-body`)
        .forEach(b => {
          if (b.id !== `${lid}-body`) {
            b.classList.remove('open');
            const hdr = document.getElementById(b.id.replace('-body', ''))?.querySelector('.cap2-toggle-icon');
            if (hdr) hdr.innerHTML = ic('chevron_down', 13);
          }
        });
    }
    const body = document.getElementById(`${lid}-body`);
    if (!body) return;
    const isOpen = body.classList.toggle('open');
    const header = accordion?.querySelector('.cap2-toggle-icon');
    if (header) header.innerHTML = ic(isOpen ? 'chevron_up' : 'chevron_down', 13);
  }

  function onCap3FieldChange(fieldId, li, key, value) {
    _ensureCap3State(fieldId, li);
    const loc = state.formValues[fieldId].locali[li];
    loc[key] = value;
  }

  function onCap3RischioChange(fieldId, li, ri, prop, val) {
    _ensureCap3State(fieldId, li);
    const loc = state.formValues[fieldId].locali[li];
    if (!loc.rischi) loc.rischi = Array.from({length:16}, (_,i) => ({id:i+1,presente:false,p:0,d:0}));
    if (!loc.rischi[ri]) loc.rischi[ri] = {id:ri+1, presente:false, p:0, d:0};
    const rsc = loc.rischi[ri];
    const cur = parseInt(rsc[prop]) || 0;
    rsc[prop] = (cur === val) ? 0 : val;
    // Righe opzionali: la presenza è gestita dal toggle esplicito, non dal P×D.
    if (!CAP3_OPTIONAL_RI.has(ri)) {
      rsc.presente = rsc.p > 0 && rsc.d > 0;
    }

    const pxd = (rsc.p > 0 && rsc.d > 0) ? rsc.p * rsc.d : 0;
    const rc = pxd === 0 ? '' : pxd <= 3 ? 'r-low' : pxd <= 6 ? 'r-mild' : pxd <= 9 ? 'r-high' : 'r-vhigh';

    const rowEl = document.getElementById(`cap3-l${li}-r${ri}-row`);
    if (rowEl) {
      rowEl.querySelectorAll('.risk-btns').forEach((group, idx) => {
        const type = idx === 0 ? 'p' : 'd';
        const cur2 = parseInt(rsc[type]) || 0;
        group.querySelectorAll('.risk-btn').forEach(btn =>
          btn.classList.toggle('active', parseInt(btn.dataset.v) === cur2));
      });
    }

    const pxdEl = document.getElementById(`cap3-l${li}-r${ri}-pxd`);
    if (pxdEl) { pxdEl.textContent = pxd || '—'; pxdEl.className = `risk-pxd ${rc}`; }
    saveChapterDraft();
  }

  function onCap3PresenteToggle(fieldId, li, ri, present) {
    _ensureCap3State(fieldId, li);
    const loc = state.formValues[fieldId].locali[li];
    if (!loc.rischi) loc.rischi = Array.from({length:16}, (_,i) => ({id:i+1,presente:false,p:'',d:''}));
    if (!loc.rischi[ri]) loc.rischi[ri] = {id:ri+1, presente:false, p:'', d:''};
    const rsc = loc.rischi[ri];
    rsc.presente = !!present;
    if (!present) { rsc.p = ''; rsc.d = ''; }   // esclusa → niente valutazione
    // Ridisegna la riga (mostra/nasconde il blocco P×D)
    const rowEl = document.getElementById(`cap3-l${li}-r${ri}-row`);
    if (rowEl) {
      const tmp = document.createElement('tbody');
      tmp.innerHTML = _cap3RowHtml(fieldId, li, ri, RISCHI_ALLEGATO_IV_JS[ri], rsc);
      rowEl.replaceWith(tmp.firstElementChild);
    }
    saveChapterDraft();
  }

  function _ensureCap3State(fieldId, li) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = {locali:[]};
    if (!state.formValues[fieldId].locali) state.formValues[fieldId].locali = [];
    while (state.formValues[fieldId].locali.length <= li) {
      const i = state.formValues[fieldId].locali.length;
      state.formValues[fieldId].locali.push({
        idx: i+1, nome: '', descrizione: '', caratteristica: '',
        attivita_svolte: '', superficie_mq: '',
        rischi: Array.from({length:16}, (_,j) => ({id:j+1, presente:false, p:'', d:''})),
      });
    }
  }

  /* ── Procedure Picker ────────────────────────────────────────────────────── */

  function buildProcedurePicker(fieldId, list) {
    if (!list || list.length === 0) {
      return `<div class="procedure-empty">Nessun file .docx trovato nella cartella procedure.<br>Vai in <strong>Configurazione → Cartella Procedure</strong>.</div>`;
    }
    const total = list.length;
    const items = list.map(f => {
      const label = f.replace(/\.docx$/i, '');
      return `<label class="procedure-item">
        <input type="checkbox" value="${escAttr(f)}"
               onchange="App.onProcedureChange('${fieldId}')">
        <span>${escHtml(label)}</span>
      </label>`;
    }).join('');
    return `
      <div class="procedure-search-wrap">
        <input type="search" class="procedure-search"
               placeholder="Cerca procedura…"
               oninput="App.filterProcedures('${fieldId}', this.value)">
        <span class="procedure-count" id="proc-count-${fieldId}">${total} procedure</span>
      </div>
      <div class="procedure-grid" id="proc-grid-${fieldId}">${items}</div>`;
  }

  function filterProcedures(fieldId, query) {
    const grid = document.getElementById(`proc-grid-${fieldId}`);
    const counter = document.getElementById(`proc-count-${fieldId}`);
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const items = grid.querySelectorAll('.procedure-item');
    let visible = 0;
    items.forEach(item => {
      const label = item.querySelector('span')?.textContent?.toLowerCase() || '';
      const match = !q || label.includes(q);
      item.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    if (counter) {
      counter.textContent = q
        ? `${visible} di ${items.length} procedure`
        : `${items.length} procedure`;
    }
  }

  function initProcedurePicker(fieldId) {
    // Non azzerare se una selezione è già presente (es. ripristino da bozza salvata)
    if (!Array.isArray(state.formValues[fieldId])) state.formValues[fieldId] = [];
  }

  // Ri-spunta le procedure salvate. Va chiamata sia a fine caricamento dell'elenco sia
  // quando la bozza viene applicata: i due momenti possono arrivare in qualunque ordine.
  function _ripristinaProcedure(fieldId) {
    const saved = state.formValues[fieldId];
    const grid = document.getElementById(`proc-grid-${fieldId}`);
    if (!grid || !Array.isArray(saved)) return;
    const sel = new Set(saved);
    grid.querySelectorAll('input[type=checkbox]').forEach(cb => { cb.checked = sel.has(cb.value); });
  }

  function onProcedureChange(fieldId) {
    const grid = document.getElementById(`proc-grid-${fieldId}`);
    if (!grid) return;
    state.formValues[fieldId] = [...grid.querySelectorAll('input[type=checkbox]:checked')]
      .map(cb => cb.value);
  }

  /* ── Cap4 Editor (Attrezzature + Impianti) ──────────────────────────────── */

  // Righe tabella attrezzature (lette SEMPRE dallo stato, così la ricerca e
  // l'aggiunta/rimozione rigenerano coerentemente). Feedback Marco 2026-11-12.
  function _cap4AttrList(fieldId) {
    return (state.formValues[fieldId] && state.formValues[fieldId].attrezzature) || [];
  }

  function _cap4AttrRowsHtml(fieldId) {
    return _cap4AttrList(fieldId).map((a, i) => {
      const incl = a.selezionata !== false;
      const nome = a.nome || '';
      return `<div class="cap4-card${incl ? '' : ' off'}" data-cap4-row="${i}" data-nome="${escAttr(nome.toLowerCase())}">
        <div class="cap4-card__hd">
          <label class="cap4-incl" title="Includi nel DVR">
            <input type="checkbox" class="cap4-attr-incl" ${incl ? 'checked' : ''}
              onchange="App.onCap4AttrInclude('${fieldId}',${i},this.checked)">
            <span class="cap4-incl__box"></span>
          </label>
          <span class="cap4-card__ref">${a.ref || (i + 1)}</span>
          <span class="cap4-card__nome">${escHtml(nome)}</span>
          ${_rmH(`App.onCap4AttrRemove('${fieldId}',${i})`, 'Rimuovi')}
        </div>
        <div class="cap4-proc" id="cap4-proc-${fieldId}-${i}" data-cap4-sub="${i}">${_cap4ProcInner(fieldId, i)}</div>
      </div>`;
    }).join('');
  }

  // ── Scheda/procedura d'uso di ogni attrezzatura (stessa modalità del Cap14) ──
  // Il suggerimento è la procedura del catalogo (cartella «Procedure utilizzo attrezzature»)
  // col nome più simile. Si include con la spunta, oppure se ne cerca un'altra.
  function _cap4ProcCat() {
    return (state.cap4Procs || []).map((f, k) => ({ nome: f.replace(/\.docx$/i, '').trim(), file: f, k }));
  }
  function _cap4ProcInner(fieldId, i) {
    const a = _cap4AttrList(fieldId)[i]; if (!a) return '';
    const cat = _cap4ProcCat();
    const m = cat.length ? _c14Match(a.nome || '', cat) : null;
    const has = !!a.procedura;
    const cur = has ? a.procedura.replace(/\.docx$/i, '') : (m ? m.nome : (state.cap4Procs ? 'nessuna procedura corrispondente' : '…'));
    const dis = (!m && !has) ? ' disabled' : '';
    return `<label class="cap14-prod-use" title="Allega al documento la procedura d'uso di questa attrezzatura">
        <input type="checkbox" ${has ? 'checked' : ''}${dis} onchange="App.onCap4ProcUse('${fieldId}',${i},this.checked)">
        <span class="cap14-prod-scheda-lbl">${ic('file_text', 12)} Scheda/procedura nel documento:</span>
        <b class="cap14-prod-scheda-cur${has ? ' set' : ''}">${escHtml(cur)}</b></label>
      <input class="cap14-prod-schedasearch field-input" placeholder="Cerca un'altra procedura…"
        oninput="App.onCap4ProcSearch('${fieldId}',${i},this.value)">
      <div class="cap14-sr" id="cap4-procsr-${fieldId}-${i}"></div>`;
  }
  function _cap4ProcRefresh(fieldId, i) {
    const el = document.getElementById(`cap4-proc-${fieldId}-${i}`);
    if (el) el.innerHTML = _cap4ProcInner(fieldId, i);
    saveChapterDraft();
  }
  function onCap4ProcUse(fieldId, i, checked) {
    const a = _cap4AttrList(fieldId)[i]; if (!a) return;
    if (checked) {
      const m = _c14Match(a.nome || '', _cap4ProcCat());
      if (m) a.procedura = m.file;
    } else a.procedura = '';
    _cap4ProcRefresh(fieldId, i);
  }
  function onCap4ProcSearch(fieldId, i, q) {
    const box = document.getElementById(`cap4-procsr-${fieldId}-${i}`); if (!box) return;
    const t = _c14Tokens(q);
    if (!t.length) { box.innerHTML = ''; return; }
    const hits = _cap4ProcCat().filter(c => { const n = _c14Norm(c.nome); return t.every(x => n.includes(x)); }).slice(0, 8);
    box.innerHTML = hits.length
      ? hits.map(c => `<button type="button" class="cap14-sr-item" onclick="App.onCap4ProcPick('${fieldId}',${i},${c.k})">${escHtml(c.nome)}</button>`).join('')
      : '<span class="cap14-empty">Nessuna procedura trovata.</span>';
  }
  function onCap4ProcPick(fieldId, i, k) {
    const a = _cap4AttrList(fieldId)[i], f = (state.cap4Procs || [])[k];
    if (!a || !f) return;
    a.procedura = f; _cap4ProcRefresh(fieldId, i);
  }
  function onCap4ProcAllSuggested(fieldId) {
    const cat = _cap4ProcCat(); let n = 0;
    _cap4AttrList(fieldId).forEach(a => {
      if (a.selezionata === false || a.procedura) return;
      const m = _c14Match(a.nome || '', cat); if (m) { a.procedura = m.file; n++; }
    });
    saveChapterDraft(); _rerenderCap4Attr(fieldId);
    toast(n ? `Procedure suggerite aggiunte: ${n}` : 'Nessuna nuova procedura da aggiungere', n ? 'success' : 'info', 2200);
  }
  async function _loadCap4Procs(fieldId) {
    if (!state.cap4Procs) {
      try { state.cap4Procs = await call('get_procedure_list_cap4') || []; } catch (e) { state.cap4Procs = []; }
      _rerenderCap4Attr(fieldId);
    }
  }

  function _cap4AttrSectionHtml(fieldId) {
    const arr = _cap4AttrList(fieldId);
    const table = arr.length === 0
      ? `<div class="cap2-no-data">Nessuna attrezzatura. Aggiungine una qui sotto.</div>`
      : `<div class="cap4-attr-tablewrap cap4-cards">${_cap4AttrRowsHtml(fieldId)}</div>`;
    return `
      <div class="cap4-attr-bar">
        <button type="button" class="p-btn p-btn--sm" onclick="App.onCap4ProcAllSuggested('${fieldId}')"
                title="Per ogni attrezzatura inclusa, allega la procedura suggerita">Allega tutte le procedure suggerite</button>
      </div>
      <p class="cap14-note" id="cap4-attr-sum-${fieldId}">${_cap4AttrSummary(fieldId)}</p>
      <div class="cap4-attr-bar">
        <input type="text" class="field-input cap4-attr-new" id="cap4-attr-new-${fieldId}"
               placeholder="Aggiungi attrezzatura…"
               onkeydown="if(event.key==='Enter'){event.preventDefault();App.onCap4AttrAdd('${fieldId}')}">
        ${_addRowH(`App.onCap4AttrAdd('${fieldId}')`, 'Aggiungi')}
      </div>
      ${table}`;
  }

  function _cap4AttrSummary(fieldId) {
    const arr = _cap4AttrList(fieldId);
    const n = arr.filter(a => a.selezionata !== false).length;
    return `Nell'elenco: <b>${arr.length}</b> attrezzature · incluse nel DVR: <b>${n}</b>. Le attrezzature arrivano dal Cap. 2: togli la spunta per escluderne una, oppure aggiungine una nuova.`;
  }

  // Elenco mostrato solo su richiesta: con testo cercato → le corrispondenti; altrimenti, se attivo
  // «Mostra le incluse» → solo quelle incluse; altrimenti nessuna riga (elenco sintetico).
  function _cap4AttrApply(fieldId) {
    const wrap = document.getElementById(`cap4-attr-wrap-${fieldId}`);
    if (!wrap) return;
    const needle = (wrap.dataset.q || '').trim().toLowerCase();
    const showIncl = wrap.dataset.incl === '1';
    let vis = 0;
    wrap.querySelectorAll('[data-cap4-row]').forEach(tr => {
      const nome = tr.getAttribute('data-nome') || '';
      const incl = tr.querySelector('.cap4-attr-incl')?.checked;
      const ok = needle ? nome.includes(needle) : (!showIncl || incl);
      tr.style.display = ok ? '' : 'none';
      if (ok) vis++;
    });
    const sum = document.getElementById(`cap4-attr-sum-${fieldId}`);
    if (sum) sum.innerHTML = _cap4AttrSummary(fieldId) + (needle && !vis ? ' <b>Nessuna attrezzatura trovata.</b>' : '');
    const bt = document.getElementById(`cap4-attr-showincl-${fieldId}`);
    if (bt) bt.textContent = showIncl ? 'Mostra tutte' : 'Mostra solo le incluse';
  }

  function onCap4AttrFilter(fieldId, q) {
    const wrap = document.getElementById(`cap4-attr-wrap-${fieldId}`);
    if (!wrap) return;
    wrap.dataset.q = q || '';
    _cap4AttrApply(fieldId);
  }

  function onCap4AttrShowIncl(fieldId) {
    const wrap = document.getElementById(`cap4-attr-wrap-${fieldId}`);
    if (!wrap) return;
    wrap.dataset.incl = wrap.dataset.incl === '1' ? '0' : '1';
    _cap4AttrApply(fieldId);
  }

  function _rerenderCap4Attr(fieldId) {
    const wrap = document.getElementById(`cap4-attr-wrap-${fieldId}`);
    if (wrap) { wrap.innerHTML = _cap4AttrSectionHtml(fieldId); _cap4AttrApply(fieldId); }
  }

  function onCap4AttrAdd(fieldId) {
    const inp = document.getElementById(`cap4-attr-new-${fieldId}`);
    const nome = ((inp && inp.value) || '').trim();
    if (!nome) return;
    if (!state.formValues[fieldId]) state.formValues[fieldId] = { attrezzature: [] };
    if (!state.formValues[fieldId].attrezzature) state.formValues[fieldId].attrezzature = [];
    const arr = state.formValues[fieldId].attrezzature;
    if (arr.some(a => (a.nome || '').trim().toLowerCase() === nome.toLowerCase())) {
      toast('Attrezzatura già presente nella lista', 'error', 2200); return;
    }
    arr.push({ ref: arr.length + 1, nome, ce: 'Sì', ante_ce: 'No', selezionata: true });
    saveChapterDraft();
    _attrShareSave('4', fieldId);
    _rerenderCap4Attr(fieldId);
  }

  function onCap4AttrRemove(fieldId, idx) {
    const arr = state.formValues[fieldId] && state.formValues[fieldId].attrezzature;
    if (!arr || !arr[idx]) return;
    arr.splice(idx, 1);
    arr.forEach((a, i) => { a.ref = i + 1; });
    saveChapterDraft();
    _attrShareSave('4', fieldId);
    _rerenderCap4Attr(fieldId);
  }


  /* ── Cap4 · sezione IMPIANTI (elettrico / termico / aeraulico) ─────────────
     Valori preselezionati dal JSON di Presidia App (chiavi nuove, con ripiego sulle
     vecchie): ogni riga Sì/No è «Sì» se il JSON la indica, altrimenti «No», e il
     tecnico può cambiarla. «È soggetto» = almeno una riga «Sì». Alimenta il Word
     §4.1.2–§4.2 (elettrico), §5 (termico), §6 (aeraulico). */
  const CAP4_RIGHE = {
    progetto_el: [['sup_200','Superficie superiore a 200 mq'],['pot_6kw','Potenza impegnata superiore a 6 kW (dopo il 27/03/2008)'],
      ['uso_medico','Locale adibito ad uso medico (diversi da Gruppo 0)'],['norm_cei','Luogo con specifica norma CEI'],
      ['rischio_incendio','Luogo a maggior rischio in caso di incendio']],
    terra: [['uso_medico','Locale adibito ad uso medico (diversi da Gruppo 0)'],['rischio_incendio','Luogo a maggior rischio in caso di incendio'],
      ['cantiere_temp','Cantiere edile temporaneo o mobile'],['esplosione','Luogo soggetto a rischio di esplosione']],
    atmos: [['vol_200','Volumetria superiore a 200 metri cubi'],['esplosione','Struttura con rischio di esplosione'],
      ['guasto','Struttura in cui un guasto di un impianto interno può provocare un immediato pericolo']],
    progetto_term: [['gas_50kw','Potenza termica impianto gas superiore a 50 kW'],['clim_46kw','Impianto di climatizzazione superiore a 40000 frigorie/ora'],
      ['camini_ramif','Presenza di camini ramificati']],
    tipologia: [['ordinario','Impianto ordinario'],['umidif_suppl','Impianto con umidificazione supplementare'],
      ['clima_elevata','Impianto sito in area con clima a umidità elevata'],['fonti_esterne','Presenza di fonti di inquinamento esterne significative']],
    interventi: [['uta','Unità di trattamento dell\'aria (UTA)'],['condotte','Condotte'],['terminali','Terminali di mandata'],
      ['torri','Torri'],['microbiologico','Monitoraggio microbiologico dell\'impianto']],
  };

  function _cap4Imp(fieldId) {
    const fv = state.formValues[fieldId] || (state.formValues[fieldId] = {});
    return fv.impianti_sez || (fv.impianti_sez = { elettrico: {}, termico: {}, aeraulico: {} });
  }
  function _cap4ImpGet(fieldId, path) {
    return path.split('.').reduce((o, k) => (o == null ? o : o[k]), _cap4Imp(fieldId));
  }
  function _cap4SoggettoTxt(fieldId, path, si, no) {
    const o = _cap4ImpGet(fieldId, path) || {};
    return Object.values(o).some(v => v === 'Sì') ? si : no;
  }
  function _cap4ImpSiNo(fieldId, path) {
    const v = _cap4ImpGet(fieldId, path) === 'Sì';
    const f = (val) => `App.onCap4Imp('${fieldId}','${path}','${val}',this)`;
    return _segHtml([{ label: 'Sì', pressed: v, onclick: f('Sì') }, { label: 'No', pressed: !v, onclick: f('No') }], { sm: true, label: path });
  }
  function _cap4ImpScelta(fieldId, path, a, b, valA, valB) {
    const v = _cap4ImpGet(fieldId, path);
    const f = (val) => `App.onCap4Imp('${fieldId}','${path}','${val}',this)`;
    return _segHtml([{ label: a, pressed: v === valA, onclick: f(valA) }, { label: b, pressed: v !== valA, onclick: f(valB) }], { sm: true, label: path });
  }
  function _cap4ImpRighe(fieldId, base, chiave) {
    return CAP4_RIGHE[chiave].map(([cod, et]) => `
      <div class="p-row"><div class="p-row__text">${escHtml(et)}</div>
        <div class="p-row__control">${_cap4ImpSiNo(fieldId, base + '.' + cod)}</div></div>`).join('');
  }
  function _cap4ImpTesto(fieldId, path, label, ph) {
    return `<div class="cap4-isp-row"><label class="cap4-isp-lbl">${label}</label>
      <input class="field-input" type="text" id="cap4i-${fieldId}-${path.replace(/\./g, '-')}" value="${escAttr(_cap4ImpGet(fieldId, path) || '')}" placeholder="${escAttr(ph || '')}"
        onchange="App.onCap4Imp('${fieldId}','${path}',this.value)"></div>`;
  }
  // Messa a terra: se almeno una riga è «Sì» la verifica è ogni 2 anni, altrimenti ogni 5.
  function _cap4TerraAnni(fieldId) {
    const o = _cap4ImpGet(fieldId, 'elettrico.terra') || {};
    return Object.values(o).some(v => v === 'Sì') ? 2 : 5;
  }
  function _cap4TerraEsito(fieldId) { return `Verifica periodica ogni ${_cap4TerraAnni(fieldId)} anni`; }
  function _cap4Scadenza(dataIt, anni) {
    const t = String(dataIt || '').trim();
    let m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(t);
    if (m) {
      const d = +m[1], mo = +m[2], y = +m[3] + anni;
      const dt = new Date(y, mo - 1, d);
      if (dt.getMonth() !== mo - 1) dt.setDate(0);          // 29 febbraio → ultimo giorno del mese
      const p = n => String(n).padStart(2, '0');
      return `${p(dt.getDate())}/${p(dt.getMonth() + 1)}/${dt.getFullYear()}`;
    }
    m = /^Anno\s+(\d{4})$/i.exec(t);
    return m ? `Anno ${+m[1] + anni}` : '';
  }
  function _cap4TerraRicalcola(fieldId, anchePeriodicita) {
    const el = (_cap4Imp(fieldId).elettrico = _cap4Imp(fieldId).elettrico || {});
    const anni = _cap4TerraAnni(fieldId);
    if (anchePeriodicita) el.terra_periodicita = anni + ' anni';
    const n = parseInt(String(el.terra_periodicita || '').replace(/\D/g, '')) || anni;
    const sc = _cap4Scadenza(el.terra_data, n);
    if (sc) el.terra_scadenza = sc;
    const set = (k, v) => { const e = document.getElementById(`cap4i-${fieldId}-elettrico-${k}`); if (e) e.value = v || ''; };
    set('terra_periodicita', el.terra_periodicita); set('terra_scadenza', el.terra_scadenza);
    const es = document.getElementById('cap4-esito-terra-' + fieldId); if (es) es.textContent = _cap4TerraEsito(fieldId);
  }
  function _cap4Esito(id, txt, nota) {
    return `<div class="p-row"><div class="p-row__text"><b>Esito</b>
      <span class="p-row__note">${nota || '«È soggetto» se almeno una riga è «Sì»'}</span></div>
      <div class="p-row__control"><b id="${id}">${txt}</b></div></div>`;
  }
  function _cap4ImpiantiHtml(fieldId) {
    const F = fieldId;
    const titolo = (t) => `<div class="cap4-isp-title" style="margin:14px 0 4px">${t}</div>`;
    const el = `
      ${_secOpen('blue', 'check', 'Impianto elettrico', 'Dichiarazione, progetto, messa a terra, scariche atmosferiche')}
        <div class="p-row"><div class="p-row__text">Impianto elettrico<span class="p-row__note">Se «Non è presente» il capitolo non riporta la parte sull'impianto elettrico</span></div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'elettrico.presente', 'È presente', 'Non è presente', 'Sì', 'No')}</div></div>
        ${titolo('Dichiarazione di conformità')}
        <div class="p-row"><div class="p-row__text">Dichiarazione di conformità</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'elettrico.dichiarazione', 'Disponibile', 'Non disponibile', 'Disponibile', 'Non disponibile')}</div></div>
        ${titolo('Progetto dell\'impianto')}
        ${_cap4ImpRighe(F, 'elettrico.progetto', 'progetto_el')}
        ${_cap4Esito('cap4-esito-prog-el-' + F, _cap4SoggettoTxt(F, 'elettrico.progetto', 'È soggetto a progetto', 'Non è soggetto a progetto'))}
        ${titolo('Impianto di messa a terra')}
        ${_cap4ImpRighe(F, 'elettrico.terra', 'terra')}
        ${_cap4Esito('cap4-esito-terra-' + F, _cap4TerraEsito(F), 'Ogni 2 anni se almeno una riga è «Sì», altrimenti ogni 5 anni')}
        ${_cap4ImpTesto(F, 'elettrico.terra_periodicita', 'Periodicità', 'es. 2 anni')}
        ${_cap4ImpTesto(F, 'elettrico.terra_data', 'Data ultima verifica o di realizzazione', 'gg/mm/aaaa')}
        ${_cap4ImpTesto(F, 'elettrico.terra_scadenza', 'Prossima scadenza', 'gg/mm/aaaa')}
        ${titolo('Protezione dalle scariche atmosferiche')}
        ${_cap4ImpRighe(F, 'elettrico.atmos', 'atmos')}
        ${_cap4Esito('cap4-esito-atm-' + F, _cap4SoggettoTxt(F, 'elettrico.atmos', 'È soggetto a protezione dalle scariche atmosferiche', 'Non è soggetto a protezione dalle scariche atmosferiche'))}
        ${titolo('Impianti LPS')}
        <div class="p-row"><div class="p-row__text">Impianti di protezione dalle scariche atmosferiche</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'elettrico.lps', 'Sono installati', 'Non sono installati', 'Sì', 'No')}</div></div>
        ${titolo('Lavori sotto tensione')}
        <div class="p-row"><div class="p-row__text">Lavori sotto tensione</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'elettrico.lavori_tensione', 'Sono eseguiti', 'Non sono eseguiti', 'Sì', 'No')}</div></div>
      ${_secClose()}`;
    const te = `
      ${_secOpen('amber', 'tool', 'Impianto termico', 'Presenza, dichiarazione, progetto, manutenzione')}
        ${titolo('Impianto termico')}
        <div class="p-row"><div class="p-row__text">Impianto termico</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'termico.presente', 'È presente', 'Non è presente', 'Sì', 'No')}</div></div>
        ${titolo('Dichiarazione di conformità')}
        <div class="p-row"><div class="p-row__text">Dichiarazione di conformità</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'termico.dichiarazione', 'Disponibile', 'Non disponibile', 'Disponibile', 'Non disponibile')}</div></div>
        ${titolo('Progetto dell\'impianto')}
        ${_cap4ImpRighe(F, 'termico.progetto', 'progetto_term')}
        ${_cap4Esito('cap4-esito-prog-te-' + F, _cap4SoggettoTxt(F, 'termico.progetto', 'È soggetto a progetto', 'Non è soggetto a progetto'))}
        ${titolo('Manutenzione programmata')}
        <div class="p-row"><div class="p-row__text">Manutenzioni</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'termico.manutenzione_affidata', 'Affidate a ditta', 'Non affidate', 'Sì', 'No')}</div></div>
      ${_secClose()}`;
    const ae = `
      ${_secOpen('amber', 'layers', 'Impianto aeraulico', 'Presenza, ispezioni e interventi programmati')}
        ${titolo('Impianto aeraulico')}
        <div class="p-row"><div class="p-row__text">Impianto aeraulico</div>
          <div class="p-row__control">${_cap4ImpScelta(F, 'aeraulico.presente', 'Sono presenti', 'Non sono presenti', 'Sì', 'No')}</div></div>
        ${titolo('Ispezione visiva')}
        ${_cap4ImpTesto(F, 'aeraulico.resp_visiva', 'Responsabile della pianificazione', 'Nominativo…')}
        ${_cap4ImpTesto(F, 'aeraulico.esec_visiva', 'Esecutore', 'Nominativo…')}
        ${titolo('Tipologia dell\'impianto')}
        ${_cap4ImpRighe(F, 'aeraulico.tipologia', 'tipologia')}
        ${titolo('Ispezione tecnica')}
        ${_cap4ImpTesto(F, 'aeraulico.resp_tecnica', 'Responsabile della pianificazione', 'Nominativo…')}
        ${_cap4ImpTesto(F, 'aeraulico.esec_tecnica', 'Esecutore', 'Nominativo…')}
        ${titolo('Interventi programmati')}
        ${CAP4_RIGHE.interventi.slice(0, 4).map(([c, et]) => `
          <div class="p-row"><div class="p-row__text">${escHtml(et)}</div>
            <div class="p-row__control">${_cap4ImpSiNo(F, 'aeraulico.interventi.' + c)}</div></div>`).join('')}
        <div class="p-row"><div class="p-row__text">${escHtml(CAP4_RIGHE.interventi[4][1])}</div>
          <div class="p-row__control">${_cap4ImpSiNo(F, 'aeraulico.microbiologico')}</div></div>
      ${_secClose()}`;
    return el + te + ae;
  }

  function onCap4Imp(fieldId, path, value, btn) {
    const imp = _cap4Imp(fieldId);
    const ks = path.split('.');
    let o = imp;
    for (let i = 0; i < ks.length - 1; i++) { o = (o[ks[i]] && typeof o[ks[i]] === 'object') ? o[ks[i]] : (o[ks[i]] = {}); }
    o[ks[ks.length - 1]] = value;
    if (btn) {
      const grp = btn.closest('.p-seg');
      if (grp) grp.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    }
    if (path.startsWith('elettrico.terra.')) _cap4TerraRicalcola(fieldId, true);
    else if (path === 'elettrico.terra_data' || path === 'elettrico.terra_periodicita') _cap4TerraRicalcola(fieldId, false);
    const set = (id, txt) => { const e = document.getElementById(id + fieldId); if (e) e.textContent = txt; };
    set('cap4-esito-prog-el-', _cap4SoggettoTxt(fieldId, 'elettrico.progetto', 'È soggetto a progetto', 'Non è soggetto a progetto'));
    set('cap4-esito-atm-', _cap4SoggettoTxt(fieldId, 'elettrico.atmos', 'È soggetto a protezione dalle scariche atmosferiche', 'Non è soggetto a protezione dalle scariche atmosferiche'));
    set('cap4-esito-prog-te-', _cap4SoggettoTxt(fieldId, 'termico.progetto', 'È soggetto a progetto', 'Non è soggetto a progetto'));
    saveChapterDraft();
  }

  function buildCap4Editor(fieldId, data) {
    // Inizializza lo stato PRIMA di costruire, così la sezione attrezzature (con
    // ricerca/aggiungi/rimuovi) legge e rigenera sempre da state.formValues.
    if (!state.formValues[fieldId]) initCap4Editor(fieldId, data);
    const lavoriTensione = !!(data && data.lavori_tensione);
    const manutenzioneAffidata = (data && data.manutenzione_affidata !== undefined)
      ? data.manutenzione_affidata : true;
    const isp = (data && data.aeraulico_ispezioni) || {};
    const ispRow = (key, label) => `
      <div class="cap4-isp-row">
        <label class="cap4-isp-lbl">${label}</label>
        <input class="field-input" type="text" value="${escAttr(isp[key] || '')}"
          placeholder="Nominativo…"
          onchange="App.onCap4Ispezione('${fieldId}','${key}',this.value)">
      </div>`;

    return `
      ${_secOpen('green', 'tool', 'Attrezzature utilizzate in azienda', 'Includi o escludi le attrezzature e scegli la procedura di ciascuna')}
        <div id="cap4-attr-wrap-${fieldId}">${_cap4AttrSectionHtml(fieldId)}</div>
      ${_secClose()}
      ${_cap4ImpiantiHtml(fieldId)}`;
  }

  function initCap4Editor(fieldId, data) {
    if (!state.formValues[fieldId]) {
      const attrezzature = (data && data.attrezzature) || [];
      const aer = state.jsonRaw?.impianti?.aeraulico || {};
      state.formValues[fieldId] = {
        attrezzature: attrezzature.map(a => ({ ...a })),
        lavori_tensione: !!(data && data.lavori_tensione),
        manutenzione_affidata: (data && data.manutenzione_affidata !== undefined)
          ? !!data.manutenzione_affidata : true,
        aeraulico_ispezioni: {
          resp_visiva:  aer.resp_ispezione_visiva  || '',
          esec_visiva:  aer.esecut_ispezione_visiva || '',
          resp_tecnica: aer.resp_ispezione_tecnica || '',
          esec_tecnica: aer.esecut_ispezione_tecnica || '',
        },
        impianti_sez: JSON.parse(JSON.stringify((data && data.impianti_sez) || { elettrico: {}, termico: {}, aeraulico: {} })),
      };
    }
  }

  function onCap4Change(fieldId, prop, value) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = {};
    state.formValues[fieldId][prop] = value;
  }

  function onCap4AttrInclude(fieldId, idx, checked) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = { attrezzature: [] };
    if (!state.formValues[fieldId].attrezzature) state.formValues[fieldId].attrezzature = [];
    const arr = state.formValues[fieldId].attrezzature;
    if (!arr[idx]) arr[idx] = { ref: idx + 1, nome: '', ce: 'Sì', ante_ce: 'No' };
    arr[idx].selezionata = !!checked;
    document.querySelector(`#cap4-attr-wrap-${fieldId} [data-cap4-row="${idx}"]`)?.classList.toggle('off', !checked);
    saveChapterDraft();
    const _sm = document.getElementById(`cap4-attr-sum-${fieldId}`);
    if (_sm) _cap4AttrApply(fieldId);
  }

  function onCap4Ispezione(fieldId, key, value) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = {};
    if (!state.formValues[fieldId].aeraulico_ispezioni) state.formValues[fieldId].aeraulico_ispezioni = {};
    state.formValues[fieldId].aeraulico_ispezioni[key] = value;
    saveChapterDraft();
  }

  function onCap4AttrChange(fieldId, idx, key, value) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = { attrezzature: [] };
    if (!state.formValues[fieldId].attrezzature) state.formValues[fieldId].attrezzature = [];
    const arr = state.formValues[fieldId].attrezzature;
    if (!arr[idx]) arr[idx] = { ref: idx + 1, nome: '', ce: 'Sì', ante_ce: 'No' };
    arr[idx][key] = value;
    const siBtn = document.getElementById(`cap4-${fieldId}-${idx}-${key}-si`);
    const noBtn = document.getElementById(`cap4-${fieldId}-${idx}-${key}-no`);
    if (siBtn && noBtn) _segSet(siBtn.closest('.p-seg'), value === 'Sì' ? 0 : 1);
    saveChapterDraft();
  }

  /* ── Cap5 editor (tutto modificabile, valori preselezionati dal JSON) ─── */
  const CAP5_CATS = [
    ['divieto', 'Segnaletica di divieto'], ['avvertimento', 'Segnaletica di avvertimento'],
    ['prescrizione', 'Segnaletica di prescrizione'], ['salvataggio_soccorso', 'Segnaletica di salvataggio e soccorso'],
    ['informazione', 'Segnaletica di informazione'], ['antincendio', 'Segnaletica antincendio'],
    ['vie_circolazione', 'Segnaletica vie di circolazione'],
  ];
  const CAP5_OPZ = ['Presente e completa', 'Migliorabile', 'Non necessaria'];
  // [chiave stato, titolo, [[campo, etichetta]…]]
  const CAP5_ALTRI = [
    ['contenitori', 'Contenitori', [['attivo', 'Segnaletica necessaria in azienda'], ['presente', 'Segnaletica presente e completa'], ['conforme', 'Conforme all’allegato XXVI']]],
    ['tubazioni', 'Tubazioni', [['attivo', 'Segnaletica necessaria in azienda'], ['presente', 'Segnaletica presente e completa'], ['conforme', 'Conforme all’allegato XXVI']]],
    ['luminosi', 'Segnali luminosi', [['attivo', 'Segnali necessari in azienda'], ['presente', 'Presenti e completi'], ['conforme', 'Conformi all’allegato XXIX']]],
    ['acustici', 'Segnali acustici', [['attivo', 'Segnali necessari in azienda'], ['presente', 'Presenti e completi'], ['conforme', 'Conformi all’allegato XXX']]],
    ['verbale', 'Comunicazione verbale', [['attivo', 'Necessaria in azienda'], ['conforme', 'Conforme all’allegato XXXI'], ['formazione', 'Lavoratori formati all’uso']]],
    ['gestuali', 'Comunicazione con segnali gestuali', [['attivo', 'Necessaria in azienda'], ['conforme', 'Conforme all’allegato XXXII'], ['formazione', 'Lavoratori formati all’uso']]],
  ];

  function _cap5SezVuota() {
    const o = { categorie: {}, cartelli_sel: [], cartelli_extra: [], gestuali_attivita: '', fonti_contenitori: '', fonti_luminosi: '' };
    CAP5_CATS.forEach(([k]) => { o.categorie[k] = 'Non necessaria'; });
    CAP5_ALTRI.forEach(([k, , campi]) => { o[k] = {}; campi.forEach(([c]) => { o[k][c] = false; }); });
    return o;
  }
  function initCap5Editor(fieldId, data) {
    const d = data || {};
    const sez = d.seg_sez ? JSON.parse(JSON.stringify(d.seg_sez)) : _cap5SezVuota();
    state.formValues[fieldId] = {
      applicazione_in_azienda: d.applicazione_in_azienda !== false,
      impianto_termico: !!d.impianto_termico,
      serbatoio: !!d.serbatoio,
      categoria_ce: !!d.categoria_ce,
      gestuali: !!d.gestuali,
      seg_sez: sez,
    };
  }
  function _cap5Sez(fieldId) {
    const fv = state.formValues[fieldId] || (state.formValues[fieldId] = {});
    return fv.seg_sez || (fv.seg_sez = _cap5SezVuota());
  }
  function _cap5SiNo(fieldId, nome, campo) {
    const v = !!((_cap5Sez(fieldId)[nome] || {})[campo]);
    const f = (val) => `App.onCap5Sez('${fieldId}','${nome}.${campo}',${val},this)`;
    return _segHtml([{ label: 'Sì', pressed: v, onclick: f(true) }, { label: 'No', pressed: !v, onclick: f(false) }], { sm: true, label: nome + ' ' + campo });
  }

  function _cap5CartelliHtml(fieldId) {
    const sez = _cap5Sez(fieldId);
    const cat = state.cap5Catalog;
    if (!cat) return '<div class="cap2-no-data">Caricamento del catalogo cartelli…</div>';
    if (!cat.length) return '<div class="cap2-no-data">Catalogo cartelli non disponibile.</div>';
    const tutti = false;   // il catalogo non parte mai tutto selezionato: vale ciò che indica il JSON
    const sel = new Set(sez.cartelli_sel || []);
    const extra = sez.cartelli_extra || [];
    const opts = cat.map(c => `<option value="${c.key}">${escHtml(c.label)}</option>`).join('');
    return cat.map(c => {
      const ex = extra.map((e, i) => [e, i]).filter(([e]) => e.categoria === c.key);
      const grid = c.cartelli.map(s => `
        <label class="cap5-cart${(tutti || sel.has(s.id)) ? ' is-on' : ''}" title="${escAttr(s.testo || '')}">
          <input type="checkbox" ${(tutti || sel.has(s.id)) ? 'checked' : ''} onchange="App.onCap5Cartello('${fieldId}','${s.id}',this)">
          ${s.img ? `<img src="${s.img}" alt="">` : ''}${s.testo ? `<span>${escHtml(s.testo)}</span>` : ''}
        </label>`).join('');
      const exh = ex.map(([e, i]) => `
        <label class="cap5-cart cap5-cart--extra${e.incluso !== false ? ' is-on' : ''}">
          <input type="checkbox" ${e.incluso !== false ? 'checked' : ''} onchange="App.onCap5Extra('${fieldId}',${i},this)">
          ${/^http/.test(e.img || '') ? `<img src="${escAttr(e.img)}" alt="">` : ''}<span>${escHtml(e.nome || e.id)}</span>
          <em>indicato dal tecnico</em>
        </label>`).join('');
      return `${_secOpen('blue', 'shield', escHtml(c.label), 'Spunta i cartelli da inserire nel capitolo')}
        <div class="cap5-cart-bar">
          <button type="button" class="p-btn p-btn--sm" onclick="App.onCap5CartTutti('${fieldId}','${c.key}',true)">Seleziona tutti</button>
          <button type="button" class="p-btn p-btn--sm" onclick="App.onCap5CartTutti('${fieldId}','${c.key}',false)">Nessuno</button>
        </div>
        <div class="cap5-cart-grid">${grid}${exh}</div>
      ${_secClose()}`;
    }).join('') + `
      ${_secOpen('gray', 'plus', 'Aggiungi un altro cartello', 'Cartello non presente nel catalogo (compare con il solo nome)')}
        <div class="cap4-isp-row"><select class="field-input" id="cap5-add-cat-${fieldId}">${opts}</select>
          <input class="field-input" type="text" id="cap5-add-nome-${fieldId}" placeholder="Nome del cartello…">
          <button type="button" class="p-btn p-btn--sm" onclick="App.onCap5Aggiungi('${fieldId}')">Aggiungi</button></div>
      ${_secClose()}`;
  }
  async function _loadCap5Catalog(fieldId) {
    if (state.cap5Catalog) return;
    try {
      const r = await call('get_cap5_catalog');
      state.cap5Catalog = (r && r.ok) ? r.categorie : [];
    } catch (e) { state.cap5Catalog = []; }
    const el = document.getElementById('cap5-cart-' + fieldId);
    if (el) el.innerHTML = _cap5CartelliHtml(fieldId);
  }

  function buildCap5Editor(fieldId, data) {
    if (!state.formValues[fieldId]) initCap5Editor(fieldId, data);
    const ed = state.formValues[fieldId];
    const sez = _cap5Sez(fieldId);
    const applic = ed.applicazione_in_azienda !== false;
    const catRows = CAP5_CATS.map(([k, lbl]) => `
      <div class="p-row"><div class="p-row__text">${escHtml(lbl)}</div>
        <div class="p-row__control">${_segHtml(CAP5_OPZ.map(o => ({ label: o, pressed: sez.categorie[k] === o,
          onclick: `App.onCap5Sez('${fieldId}','categorie.${k}','${o}',this)` })), { sm: true, label: lbl })}</div></div>`).join('');
    const _fonte = (chiave, lbl) => `<div class="cap4-isp-row"><label class="cap4-isp-lbl">${lbl}</label>
      <input class="field-input" type="text" value="${escAttr(sez[chiave] || '')}"
        onchange="App.onCap5Sez('${fieldId}','${chiave}',this.value)"></div>`;
    // Tre sezioni = tre paragrafi del Word (2.2.1, 2.2.2, 2.2.3); dentro, le sotto-sezioni.
    const CAP5_GRUPPI = [
      ['Contenitori e tubazioni', ['contenitori', 'tubazioni'], 'chim', 'tool',
        'fonti_contenitori', 'Fonti di rischio'],
      ['Segnali luminosi e acustici', ['luminosi', 'acustici'], 'segn', 'info',
        'fonti_luminosi', 'Fonti di rischio'],
      ['Segnali gestuali e comunicazione verbale', ['verbale', 'gestuali'], 'gruppi', 'users',
        'gestuali_attivita', 'Attività interessate'],
    ];
    const altri = CAP5_GRUPPI.map(([titolo, voci, tono, icona, chiaveFonte, lblFonte]) => {
      const sotto = voci.map(nome => {
        const def = CAP5_ALTRI.find(x => x[0] === nome);
        return `<div class="cap5-sub"><div class="cap4-isp-title" style="margin:14px 0 4px">${def[1]}</div>
          ${def[2].map(([c, l]) => `<div class="p-row"><div class="p-row__text">${l}</div>
            <div class="p-row__control">${_cap5SiNo(fieldId, nome, c)}</div></div>`).join('')}</div>`;
      }).join('');
      return `<section class="sec sec--${tono}" style="margin:12px 0 0">
        <header class="sec__hd"><span class="sec__ic">${ic(icona, 16)}</span><span class="sec__tt"><b>${titolo}</b></span></header>
        <div class="sec__bd">${_fonte(chiaveFonte, lblFonte)}${sotto}</div>
      </section>`;
    }).join('');
    return `<div class="cap5-editor" id="cap5-editor-${fieldId}">
      ${_alertH('info', '', 'Tutti i valori sono quelli del sopralluogo (Presidia App) e si possono modificare. Quello che scegli qui finisce nel capitolo.')}
      ${_secOpen('green', 'shield', 'Applicazione in azienda', 'La segnaletica di sicurezza si applica in azienda')}
        <div class="p-row"><div class="p-row__text">Segnaletica applicata in azienda</div>
          <div class="p-row__control">${_segSiNo(applic, `App.onCap5Toggle('${fieldId}','applicazione_in_azienda',true)`, `App.onCap5Toggle('${fieldId}','applicazione_in_azienda',false)`, { sm: true, label: 'applicazione' })}</div></div>
      ${_secClose()}
      ${_secOpen('green', 'check', 'Verifica segnaletica', 'Stato della segnaletica per ogni categoria')}${catRows}${_secClose()}
      ${_secOpen('amber', 'info', 'Altri segnali', 'Contenitori e tubazioni, segnali luminosi e acustici, comunicazione verbale e gestuale')}${altri}
      ${_secClose()}
      <div class="cap4-isp-title" style="margin:18px 0 4px">Cartelli da inserire</div>
      <div id="cap5-cart-${fieldId}">${_cap5CartelliHtml(fieldId)}</div>
    </div>`;
  }

  function onCap5Toggle(fieldId, key, value) {
    const ed = state.formValues[fieldId] || {};
    ed[key] = value;
    state.formValues[fieldId] = ed;
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (outer) outer.innerHTML = buildCap5Editor(fieldId, ed);
    _loadCap5Catalog(fieldId);
    saveChapterDraft();
  }
  function onCap5Sez(fieldId, path, value, btn) {
    const sez = _cap5Sez(fieldId);
    const ks = path.split('.');
    let o = sez;
    for (let i = 0; i < ks.length - 1; i++) { o = (o[ks[i]] && typeof o[ks[i]] === 'object') ? o[ks[i]] : (o[ks[i]] = {}); }
    o[ks[ks.length - 1]] = value;
    if (btn) {
      const grp = btn.closest('.p-seg');
      if (grp) grp.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    }
    saveChapterDraft();
  }
  function _cap5TuttiId() { return (state.cap5Catalog || []).flatMap(c => c.cartelli.map(s => s.id)); }
  function onCap5Cartello(fieldId, id, cb) {
    const sez = _cap5Sez(fieldId);
    const set = new Set(sez.cartelli_sel == null ? [] : sez.cartelli_sel);
    if (cb.checked) set.add(id); else set.delete(id);
    sez.cartelli_sel = [...set];
    const lab = cb.closest('.cap5-cart'); if (lab) lab.classList.toggle('is-on', cb.checked);
    saveChapterDraft();
  }
  function onCap5CartTutti(fieldId, key, on) {
    const sez = _cap5Sez(fieldId);
    const set = new Set(sez.cartelli_sel == null ? [] : sez.cartelli_sel);
    const c = (state.cap5Catalog || []).find(x => x.key === key);
    if (c) c.cartelli.forEach(s => { if (on) set.add(s.id); else set.delete(s.id); });
    sez.cartelli_sel = [...set];
    const el = document.getElementById('cap5-cart-' + fieldId);
    if (el) el.innerHTML = _cap5CartelliHtml(fieldId);
    saveChapterDraft();
  }
  function onCap5Extra(fieldId, i, cb) {
    const e = (_cap5Sez(fieldId).cartelli_extra || [])[i];
    if (e) e.incluso = cb.checked;
    const lab = cb.closest('.cap5-cart'); if (lab) lab.classList.toggle('is-on', cb.checked);
    saveChapterDraft();
  }
  function onCap5Aggiungi(fieldId) {
    const nome = (document.getElementById('cap5-add-nome-' + fieldId) || {}).value || '';
    const cat = (document.getElementById('cap5-add-cat-' + fieldId) || {}).value || 'altra';
    if (!nome.trim()) return;
    const sez = _cap5Sez(fieldId);
    (sez.cartelli_extra = sez.cartelli_extra || []).push({ id: '', categoria: cat, nome: nome.trim(), img: '', incluso: true });
    const el = document.getElementById('cap5-cart-' + fieldId);
    if (el) el.innerHTML = _cap5CartelliHtml(fieldId);
    saveChapterDraft();
  }

  /* ── Cap8 — Videoterminali editor ───────────────────────────────────── */
  const CAP8_ARREDI_VOCI = [
    ['ampliamento_superficie', 'Ampliamento superficie di lavoro'],
    ['colore_piano',           'Adeguamento colore del piano di lavoro'],
    ['altezza_scrivania',      'Adeguamento altezza da terra del piano di lavoro'],
    ['basamento_solidita',     'Basamento e solidità seduta'],
    ['regolazioni_seduta',     'Regolazioni altezza seduta e/o profondità supporto lombare'],
  ];
  const CAP8_ATT_VOCI = [
    ['sostituzione_schermi',       'Sostituzione schermi'],
    ['altezza_schermi',            'Adeguamento altezza schermi (orizzonte visivo)'],
    ['sostituzione_tastiere',      'Sostituzione tastiere'],
    ['distanziamento_tastiere',    'Corretto distanziamento tastiere dal bordo scrivania'],
    ['posizionamento_tastiera',    'Posizionamento tastiera sul piano principale'],
    ['portatili_tastiera_esterna', 'Computer portatili: tastiera separata e monitor esterno'],
  ];
  const CAP8_AMB_VOCI = [
    ['eliminazione_rumore', 'Eliminazione problemi di rumore (stampanti ecc.)'],
    ['correnti_aria',       "Evitare correnti d'aria (porte, bocchette, ventilatori)"],
    ['illuminazione',       'Assicurare illuminazione adeguata (anti-riflesso)'],
  ];

  function _cap8PdRow(fieldId, section, pd) {
    const p = pd.p || 2, d = pd.d || 2, r = p * d;
    const rColor = r <= 2 ? '#16a34a' : r <= 4 ? '#ca8a04' : r <= 9 ? '#ea580c' : '#dc2626';
    return `
      <div style="display:flex;align-items:center;gap:18px;margin:10px 0 14px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:5px">
          <span style="font-size:12px;color:var(--gray-600);font-weight:600;min-width:14px">P:</span>
          ${[1,2,3,4].map(v => `
            <button id="${fieldId}-${section}-p-${v}"
                class="cap5-sino-btn cap5-sino-sm${p===v?' cap5-sino-si':''}"
                style="width:28px"
                onclick="App.onCap8Change('${fieldId}','${section}','p',${v})">${v}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:5px">
          <span style="font-size:12px;color:var(--gray-600);font-weight:600;min-width:14px">D:</span>
          ${[1,2,3,4].map(v => `
            <button id="${fieldId}-${section}-d-${v}"
                class="cap5-sino-btn cap5-sino-sm${d===v?' cap5-sino-si':''}"
                style="width:28px"
                onclick="App.onCap8Change('${fieldId}','${section}','d',${v})">${v}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-size:12px;color:var(--gray-600);font-weight:600">R =</span>
          <span id="${fieldId}-${section}-r-badge"
              style="font-size:14px;font-weight:700;color:${rColor};
                     background:${rColor}1a;border:1px solid ${rColor}55;
                     border-radius:8px;padding:2px 10px">${r}</span>
        </div>
      </div>`;
  }

  function _cap8CheckRows(fieldId, section, voci, sectionData) {
    return voci.map(([key, label]) => {
      const val = sectionData[key] === true;
      return `<tr>
        <td style="font-size:12.5px;padding:6px 8px">${escHtml(label)}</td>
        <td style="text-align:right;width:120px">${_segSiNo(!!val, `App.onCap8Change('${fieldId}','${section}','${key}',true)`, `App.onCap8Change('${fieldId}','${section}','${key}',false)`,
          { sm: true, label, idSi: `${fieldId}-${section}-${key}-si`, idNo: `${fieldId}-${section}-${key}-no` })}</td>
      </tr>`;
    }).join('');
  }

  function buildCap8Editor(fieldId, data) {
    const d = data || {};
    const arr = d.arredi       || {};
    const att = d.attrezzature || {};
    const amb = d.ambienti     || {};

    function mkSection(titleText, section, voci, sectionData, tone, icon, hint) {
      return `
        ${_secOpen(tone, icon, escHtml(titleText), hint)}
          ${_cap8PdRow(fieldId, section, sectionData)}
          <div style="overflow-x:auto">
            <table class="risk-matrix">
              <thead>
                <tr>
                  <th>Voce</th>
                  <th style="width:120px;text-align:right">Risposta</th>
                </tr>
              </thead>
              <tbody>${_cap8CheckRows(fieldId, section, voci, sectionData)}</tbody>
            </table>
          </div>
        ${_secClose()}`;
    }

    return (
      mkSection('Arredi della postazione',       'arredi',       CAP8_ARREDI_VOCI, arr, 'blue', 'building', 'Piano di lavoro e seduta') +
      mkSection('Attrezzature della postazione', 'attrezzature', CAP8_ATT_VOCI,    att, 'green', 'tool', 'Schermi, tastiere e portatili') +
      mkSection('Ambiente della postazione',     'ambienti',     CAP8_AMB_VOCI,    amb, 'amber', 'info', 'Rumore, correnti d\'aria e illuminazione')
    );
  }

  function initCap8Editor(fieldId, data) {
    if (!state.formValues[fieldId]) {
      const d = data || {};
      state.formValues[fieldId] = {
        arredi:       { p: 2, d: 2, ...(d.arredi       || {}) },
        attrezzature: { p: 2, d: 2, ...(d.attrezzature || {}) },
        ambienti:     { p: 2, d: 2, ...(d.ambienti     || {}) },
      };
    }
  }

  function onCap8Change(fieldId, section, key, value) {
    if (!state.formValues[fieldId]) state.formValues[fieldId] = {};
    if (!state.formValues[fieldId][section]) state.formValues[fieldId][section] = {};
    state.formValues[fieldId][section][key] = value;

    if (key === 'p' || key === 'd') {
      [1,2,3,4].forEach(v => {
        const btn = document.getElementById(`${fieldId}-${section}-${key}-${v}`);
        if (btn) btn.classList.toggle('cap5-sino-si', v === value);
      });
      const sec = state.formValues[fieldId][section] || {};
      const r = (sec.p || 2) * (sec.d || 2);
      const rColor = r <= 2 ? '#16a34a' : r <= 4 ? '#ca8a04' : r <= 9 ? '#ea580c' : '#dc2626';
      const badge = document.getElementById(`${fieldId}-${section}-r-badge`);
      if (badge) {
        badge.textContent = r;
        badge.style.color           = rColor;
        badge.style.background      = rColor + '1a';
        badge.style.borderColor     = rColor + '55';
      }
    } else if (typeof value === 'boolean') {
      const siBtn = document.getElementById(`${fieldId}-${section}-${key}-si`);
      const noBtn = document.getElementById(`${fieldId}-${section}-${key}-no`);
      if (siBtn && noBtn) _segSet(siBtn.closest('.p-seg'), value ? 0 : 1);
    }
  }

  /* ── Cap14 Editor (Chimico) ─────────────────────────────────────────── */

  function buildCap14Editor(fieldId, data) {
    const ed = state.formValues[fieldId] || data || {};
    const gruppi = ed.gruppi || [];
    const schede = Array.isArray(ed.schede_valutazione) ? ed.schede_valutazione : [];
    const tipoAtt = state.jsonRaw?.anagrafica?.tipologia_attivita
                 || state.jsonRaw?.anagrafica?.settore_ateco || '';
    const emptyMsg = tipoAtt
      ? `Nessun prodotto chimico è stato rilevato nel file JSON. Attività dell'azienda: <b>${escHtml(tipoAtt)}</b>. Individua i prodotti chimici tipici di questa attività e allega qui sotto le relative schede di valutazione.`
      : `Nessun prodotto chimico è stato rilevato nel file JSON.`;

    const schedeHtml = schede.map((p, idx) => {
      const fname = p.split('\\').pop() || p.split('/').pop() || p;
      return `<div class="cap14-sds-row">
        <span class="cap14-sds-label cap14-sds-label--set">${ic('paperclip', 13)} ${escHtml(fname)}</span>
        <button class="cap14-rm-scheda" onclick="App.removeSchedaValutazione('${fieldId}',${idx})" title="Rimuovi">✕</button>
      </div>`;
    }).join('');

    setTimeout(() => _loadCap14Catalog(fieldId), 0);
    return _sec('amber', 'flask', 'Prodotti chimici', 'Un elenco unico: a fianco di ciascun prodotto il gruppo omogeneo associato', `
        <ol class="cap14-how">
          <li><b>Controlla</b> i nomi e correggili</li>
          <li><b>Spunta la scheda</b> da inserire nel documento</li>
          <li><b>Aggiungi</b> i prodotti mancanti</li>
        </ol>
        <div id="cap14-prods-${fieldId}">${_cap14ProductsHtml(fieldId)}</div>`)
      + _sec('blue', 'paperclip', 'SDS esterne', 'Facoltativo — allega la scheda del fornitore (PDF, Word, Excel)', `
        ${schedeHtml}
        ${_addRowH(`App.pickSchedaValutazione('${fieldId}')`, 'Aggiungi SDS esterna')}`);
  }

  // ── Cap14: prodotti modificabili + scheda §3.2 inline (feedback Marco 2026-11-12)
  // Elenco UNICO dei prodotti (nessuna ripetizione): per ciascuno si mostrano i gruppi omogenei
  // associati e si possono cambiare. Dietro resta il modello per gruppo (gruppi[].prodotti_chimici):
  // ogni azione si propaga a tutte le occorrenze dello stesso prodotto.
  function _cap14Uniq(fieldId) {
    const gruppi = (state.formValues[fieldId] || {}).gruppi || [];
    const map = new Map();
    gruppi.forEach((g, gi) => (g.prodotti_chimici || []).forEach((pc, pi) => {
      const k = String(pc.nome || '').trim().toLowerCase();
      if (!map.has(k)) map.set(k, { gi, pi, pc, gruppi: new Set() });
      map.get(k).gruppi.add(gi);
    }));
    return [...map.values()];
  }
  function _cap14ForEachOcc(fieldId, nome, fn) {
    const k = String(nome || '').trim().toLowerCase();
    (((state.formValues[fieldId] || {}).gruppi) || []).forEach((g, gi) => {
      (g.prodotti_chimici || []).forEach((pc, pi) => {
        if (String(pc.nome || '').trim().toLowerCase() === k) fn(pc, g, gi, pi);
      });
    });
  }
  function _cap14PropagaScheda(fieldId, pc) {
    _cap14ForEachOcc(fieldId, pc.nome, o => {
      if (o !== pc) { o.scheda_file = pc.scheda_file; o.scheda_nome = pc.scheda_nome; }
    });
  }

  function _cap14ProductsHtml(fieldId) {
    const ed = state.formValues[fieldId] || {};
    const gruppi = ed.gruppi || [];
    const cat = state.chimicoCatalog || [];
    if (!gruppi.length) {
      return `<p class="cap14-empty">Nessun gruppo. I prodotti compaiono per fase di lavoro dal JSON.</p>`;
    }
    const uniq = _cap14Uniq(fieldId);
    const prods = uniq.map((u, n) => {
      const { gi, pi, pc } = u;
      const m = cat.length ? _c14Match(pc.nome || '', cat) : null;
      const hasScheda = !!pc.scheda_file;
      const sugName = m ? m.nome : '';
      const schedaLbl = hasScheda ? (pc.scheda_nome || pc.scheda_file)
        : (sugName || (cat.length ? 'nessuna scheda corrispondente' : '…'));
      const disabled = (!m && !hasScheda) ? ' disabled' : '';
      const chips = gruppi.map((g, gj) => {
        const on = u.gruppi.has(gj);
        return `<label class="cap14-gchip${on ? ' on' : ''}" title="${on ? 'Associato a questo gruppo' : 'Non associato'}">
          <input type="checkbox" ${on ? 'checked' : ''} onchange="App.onCap14ProdGroup('${fieldId}',${gi},${pi},${gj},this.checked)">${escHtml(g.nome || 'Gruppo')}</label>`;
      }).join('');
      return `<div class="cap14-product" data-gi="${gi}" data-pi="${pi}">
        <div class="cap14-prod-top">
          <span class="cap14-scheda-n">${n + 1}</span>
          <input class="cap14-prod-name field-input" value="${escAttr(pc.nome || '')}"
            placeholder="Nome prodotto…"
            onchange="App.onCap14ProdName('${fieldId}',${gi},${pi},this.value)">
          ${_rmH(`App.onCap14ProdRemove('${fieldId}',${gi},${pi})`, 'Elimina prodotto')}
        </div>
        <div class="cap14-gchips"><span class="cap14-gchips-l">Gruppo omogeneo:</span>${chips}</div>
        <div class="cap14-prod-scheda">
          <label class="cap14-prod-use" title="Aggiunge al documento la scheda §3.2 suggerita per questo prodotto">
            <input type="checkbox" ${hasScheda ? 'checked' : ''}${disabled}
              onchange="App.onCap14ProdUseSuggested('${fieldId}',${gi},${pi},this.checked)">
            <span class="cap14-prod-scheda-lbl">${ic('file_text', 12)} Scheda nel documento:</span>
            <b class="cap14-prod-scheda-cur${hasScheda ? ' set' : ''}">${escHtml(schedaLbl)}</b>
          </label>
          <input class="cap14-prod-schedasearch field-input" placeholder="Cerca un'altra scheda…"
            oninput="App.onCap14ProdSchedaSearch('${fieldId}',${gi},${pi},this.value)">
          <div class="cap14-sr" id="cap14-sr-${fieldId}-${gi}-${pi}"></div>
        </div>
      </div>`;
    }).join('');
    const addChips = gruppi.map((g, gj) =>
      `<label class="cap14-gchip"><input type="checkbox" id="cap14-newgrp-${fieldId}-${gj}" ${gruppi.length === 1 ? 'checked' : ''}>${escHtml(g.nome || 'Gruppo')}</label>`).join('');
    return `<div class="cap14-group-products">${prods || '<p class="cap14-empty">Nessun prodotto.</p>'}</div>
      <div class="cap14-prod-add cap14-prod-add--u">
        <input class="field-input" id="cap14-newprod-${fieldId}"
          placeholder="Aggiungi un prodotto…"
          onkeydown="if(event.key==='Enter'){event.preventDefault();App.onCap14ProdAdd('${fieldId}')}">
        <div class="cap14-gchips"><span class="cap14-gchips-l">Gruppo omogeneo:</span>${addChips}</div>
        ${_addRowH(`App.onCap14ProdAdd('${fieldId}')`, 'Aggiungi prodotto')}
      </div>`;
  }

  function onCap14ProdGroup(fieldId, gi, pi, gj, on) {
    const gruppi = (state.formValues[fieldId] || {}).gruppi || [];
    const rep = (gruppi[gi] || {}).prodotti_chimici?.[pi];
    if (!rep) return;
    const k = String(rep.nome || '').trim().toLowerCase();
    const g = gruppi[gj]; if (!g) return;
    if (!Array.isArray(g.prodotti_chimici)) g.prodotti_chimici = [];
    const idx = g.prodotti_chimici.findIndex(p => String(p.nome || '').trim().toLowerCase() === k);
    if (on && idx < 0) {
      g.prodotti_chimici.push({ nome: rep.nome, scheda_file: rep.scheda_file || '', scheda_nome: rep.scheda_nome || '' });
    } else if (!on && idx >= 0) {
      const tot = gruppi.filter(x => (x.prodotti_chimici || []).some(p => String(p.nome || '').trim().toLowerCase() === k)).length;
      if (tot <= 1) { toast('Il prodotto deve restare associato ad almeno un gruppo (o eliminalo)', 'error', 2600); _rerenderCap14Prods(fieldId); return; }
      g.prodotti_chimici.splice(idx, 1);
    }
    _cap14MarkCap2Stale(fieldId);
    _rerenderCap14Prods(fieldId);
    saveChapterDraft();
  }

  function _rerenderCap14Prods(fieldId) {
    const box = document.getElementById(`cap14-prods-${fieldId}`);
    if (box) box.innerHTML = _cap14ProductsHtml(fieldId);
  }

  // Elenco attrezzature UNIVOCO Cap2↔Cap4: ogni modifica si salva sul backend (fonte
  // unica per cliente) e l'altro capitolo si allinea all'apertura e all'export.
  let _attrShareT = null;
  function _attrShareSave(origine, fieldId) {
    const jp = state.currentClient?.json_path;
    const ed = state.formValues[fieldId] || {};
    if (!jp) return;
    let payload;
    if (origine === '4') {
      payload = (ed.attrezzature || []).map(a => (a.nome || '').trim()).filter(Boolean);
    } else {
      payload = {};
      (ed.gruppi || []).forEach(g => {
        const k = (g.nome || '').trim().toLowerCase();
        if (k) payload[k] = (g.attrezzature || []).map(x => String(x).trim()).filter(Boolean);
      });
    }
    clearTimeout(_attrShareT);
    _attrShareT = setTimeout(() =>
      call('sync_attrezzature_condivise', jp, origine, payload).catch(() => {}), 300);
  }

  // All'apertura di Cap2/Cap4: applica l'elenco condiviso sopra la bozza salvata.
  async function _attrShareApply(chapterId) {
    const jp = state.currentClient?.json_path;
    if (!jp || !['2', '4'].includes(String(chapterId))) return;
    const r = await call('get_attrezzature_condivise', jp);
    const sh = r && r.dati;
    if (!sh || !Array.isArray(sh.elenco)) return;
    const K = n => String(n || '').trim().replace(/\s+/g, ' ').toLowerCase();
    const ed4 = state.tablePrefill['cap4_editor'];
    if (String(chapterId) === '4' && ed4 && Array.isArray(ed4.attrezzature)) {
      const old = {}; ed4.attrezzature.forEach(a => { old[K(a.nome)] = a; });
      ed4.attrezzature = sh.elenco.map((n, i) => Object.assign(
        { ce: 'Sì', ante_ce: 'No', selezionata: true }, old[K(n)] || {}, { ref: i + 1, nome: n }));
    }
    const ed2 = state.tablePrefill['cap2_gruppi'];
    if (String(chapterId) === '2' && ed2 && Array.isArray(ed2.gruppi)) {
      ed2.gruppi.forEach(g => {
        const l = (sh.gruppi || {})[K(g.nome)];
        if (Array.isArray(l)) g.attrezzature = l.slice();
      });
    }
  }

  // #4: lista prodotti CONDIVISA Cap2↔Cap14. A ogni modifica nel Cap14 si salva
  // la lista (per nome gruppo); il backend la inietta nel prefill del Cap2, così
  // la selezione resta unica. L'export rigenera tutti i capitoli → Cap2 allineato.
  let _cap14ShareT = null;
  function _cap14SaveShared(fieldId) {
    const ed = state.formValues[fieldId] || {};
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    const gruppi = {};
    (ed.gruppi || []).forEach(g => {
      const key = (g.nome || '').trim().toLowerCase();
      if (!key) return;
      gruppi[key] = (g.prodotti_chimici || []).map(p => (p.nome || '').trim()).filter(Boolean);
    });
    clearTimeout(_cap14ShareT);
    _cap14ShareT = setTimeout(() =>
      call('imposta_chimici_condivisi', jp, gruppi).catch(() => {}), 400);
  }

  function _cap14MarkCap2Stale(fieldId) {
    _cap14SaveShared(fieldId);
    try {
      if (!state.currentClient) return;
      state.currentClient._cap2Stale = true;
      if (!state._cap2StaleToast) {
        state._cap2StaleToast = true;
        toast('Prodotti condivisi con il Cap 2: verrà riallineato alla generazione', 'info', 3500);
      }
    } catch (e) {}
  }

  function onCap14ProdName(fieldId, gi, pi, value) {
    const pc = (((state.formValues[fieldId] || {}).gruppi || [])[gi] || {}).prodotti_chimici?.[pi];
    if (!pc) return;
    const _vecchio = pc.nome;
    _cap14ForEachOcc(fieldId, _vecchio, o => { o.nome = value; });
    _cap14MarkCap2Stale(fieldId);
    saveChapterDraft();
  }

  function onCap14ProdRemove(fieldId, gi, pi) {
    const arr = (((state.formValues[fieldId] || {}).gruppi || [])[gi] || {}).prodotti_chimici;
    if (!arr || !arr[pi]) return;
    // elimina il prodotto da TUTTI i gruppi (nell'elenco unico compare una volta sola)
    const _k = String(arr[pi].nome || '').trim().toLowerCase();
    (((state.formValues[fieldId] || {}).gruppi) || []).forEach(g => {
      g.prodotti_chimici = (g.prodotti_chimici || []).filter(p => String(p.nome || '').trim().toLowerCase() !== _k);
    });
    _cap14MarkCap2Stale(fieldId);
    _rerenderCap14Prods(fieldId);
    saveChapterDraft();
  }

  function onCap14ProdAdd(fieldId) {
    const inp = document.getElementById(`cap14-newprod-${fieldId}`);
    const nome = ((inp && inp.value) || '').trim();
    if (!nome) return;
    const gruppi = (state.formValues[fieldId] || {}).gruppi || [];
    const scelti = gruppi.map((g, gj) => gj).filter(gj => document.getElementById(`cap14-newgrp-${fieldId}-${gj}`)?.checked);
    if (!scelti.length) { toast('Scegli almeno un gruppo omogeneo per il prodotto', 'error', 2600); return; }
    let aggiunti = 0;
    scelti.forEach(gj => {
      const g = gruppi[gj];
      if (!Array.isArray(g.prodotti_chimici)) g.prodotti_chimici = [];
      if (!g.prodotti_chimici.some(p => (p.nome || '').trim().toLowerCase() === nome.toLowerCase())) {
        g.prodotti_chimici.push({ nome }); aggiunti++;
      }
    });
    if (!aggiunti) { toast('Prodotto già presente nei gruppi scelti', 'error', 2200); return; }
    _cap14MarkCap2Stale(fieldId);
    _rerenderCap14Prods(fieldId);
    saveChapterDraft();
  }

  function onCap14ProdSchedaSearch(fieldId, gi, pi, q) {
    const box = document.getElementById(`cap14-sr-${fieldId}-${gi}-${pi}`);
    if (!box) return;
    const cat = state.chimicoCatalog || [];
    const qn = _c14Norm(q);
    if (!qn) { box.innerHTML = ''; return; }
    const res = cat.map((c, idx) => ({ c, idx }))
      .filter(({ c }) => _c14Norm(c.nome).includes(qn)).slice(0, 8);
    box.innerHTML = res.length
      ? res.map(({ c, idx }) =>
          `<div class="cap14-sr-item" onclick="App.onCap14ProdSchedaPick('${fieldId}',${gi},${pi},${idx})">${escHtml(c.nome)}</div>`).join('')
      : '<div class="cap14-sr-none">nessuna scheda nel database</div>';
  }

  // Spunta "usa scheda suggerita": aggiunge (o toglie) al documento la scheda
  // §3.2 corrispondente al prodotto. Unico modo per includere una scheda ora che
  // la sezione database in basso è stata rimossa (feedback Marco 2026-11-12).
  function onCap14ProdUseSuggested(fieldId, gi, pi, checked) {
    const ed = state.formValues[fieldId];
    const pc = ((ed || {}).gruppi || [])[gi]?.prodotti_chimici?.[pi];
    if (!pc) return;
    if (!Array.isArray(ed.schede_db)) ed.schede_db = [];
    if (checked) {
      let file = pc.scheda_file, nome = pc.scheda_nome;
      if (!file) {
        const m = _c14Match(pc.nome || '', state.chimicoCatalog || []);
        if (m) { file = m.file; nome = m.nome; }
      }
      if (file) {
        pc.scheda_file = file; pc.scheda_nome = nome;
        if (!ed.schede_db.includes(file)) ed.schede_db.push(file);
      }
    } else {
      if (pc.scheda_file) {
        const i = ed.schede_db.indexOf(pc.scheda_file);
        if (i >= 0) ed.schede_db.splice(i, 1);
      }
      pc.scheda_file = ''; pc.scheda_nome = '';
    }
    _cap14PropagaScheda(fieldId, pc);
    _rerenderCap14Prods(fieldId);
    saveChapterDraft();
  }

  function onCap14ProdSchedaPick(fieldId, gi, pi, catIdx) {
    const ed = state.formValues[fieldId];
    const pc = ((ed || {}).gruppi || [])[gi]?.prodotti_chimici?.[pi];
    const c = (state.chimicoCatalog || [])[catIdx];
    if (!pc || !c) return;
    pc.scheda_file = c.file;
    pc.scheda_nome = c.nome;
    _cap14PropagaScheda(fieldId, pc);
    if (!Array.isArray(ed.schede_db)) ed.schede_db = [];
    if (!ed.schede_db.includes(c.file)) ed.schede_db.push(c.file);
    ed._schede_db_seeded = true;   // non ri-seedare sovrascrivendo la scelta
    _rerenderCap14Prods(fieldId);
    _renderCap14Catalog(fieldId);
    saveChapterDraft();
  }

  // ── Cap14: database schede valutazione rischio chimico ───────────────────
  function _c14Norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const _C14_STOP = new Set(['per', 'di', 'da', 'e', 'a', 'il', 'la', 'lo', 'i',
    'gli', 'le', 'del', 'della', 'con', 'dei', 'in', 'su',
    // parole generiche di pulizia: troppo comuni, fanno rumore nel match
    'detergente', 'detersivo', 'prodotto', 'prodotti']);
  function _c14Tokens(s) {
    return _c14Norm(s).split(' ').filter(t => t && !_C14_STOP.has(t));
  }
  function _c14Match(prodNome, catalog) {
    const pt = _c14Tokens(prodNome);
    if (!pt.length) return null;
    const pn = _c14Norm(prodNome);
    let best = null, bestScore = 0;
    (catalog || []).forEach(c => {
      const ct = _c14Tokens(c.nome);
      if (!ct.length) return;
      const inter = pt.filter(t => ct.includes(t)).length;
      let score = inter / Math.max(pt.length, ct.length);
      const cn = _c14Norm(c.nome);
      if (pn === cn) score = 1;
      else if (pn.includes(cn) || cn.includes(pn)) score = Math.max(score, 0.8);
      if (score > bestScore) { bestScore = score; best = c; }
    });
    return bestScore >= 0.5 ? best : null;
  }

  async function _loadCap14Catalog(fieldId) {
    // Carica il database schede (per i suggerimenti §3.2 inline) e rigenera i
    // prodotti. NIENTE auto-spunta: le schede si aggiungono SOLO dalla spunta per
    // prodotto, in alto (feedback Marco 2026-11-12). La vecchia sezione database
    // in basso è stata rimossa.
    if (!state.chimicoCatalog) {
      try { state.chimicoCatalog = await call('get_chimico_catalog'); }
      catch (e) { state.chimicoCatalog = []; }
    }
    const ed = state.formValues[fieldId] || {};
    if (!Array.isArray(ed.schede_db)) ed.schede_db = [];
    _rerenderCap14Prods(fieldId);   // ora che il catalogo c'è, mostra le suggerite
  }

  function _renderCap14Catalog(fieldId) {
    const cont = document.getElementById(`cap14-catalog-${fieldId}`);
    if (!cont) return;
    const cat = state.chimicoCatalog || [];
    const ed = state.formValues[fieldId] || {};
    const sel = new Set(ed.schede_db || []);
    const q = _c14Norm(ed._catSearch || '');
    // Si passa l'INDICE nel catalogo (non il nome file): così l'onchange non si
    // rompe con nomi contenenti apici/virgolette (bug Sara 2026-11-02: le schede
    // aggiunte a mano non venivano aggiunte perché JSON.stringify(file) inseriva
    // doppi apici dentro l'attributo onchange="…" spezzandolo).
    const rows = cat
      .map((c, idx) => ({ c, idx }))
      .filter(({ c }) => !q || _c14Norm(c.nome).includes(q))
      .map(({ c, idx }) => {
        const on = sel.has(c.file);
        return `<label class="cap14-cat-row${on ? ' on' : ''}">
        <input type="checkbox" ${on ? 'checked' : ''}
          onchange="App.onCap14SchedaToggle('${fieldId}', ${idx})">
        <span>${escHtml(c.nome)}</span></label>`;
      }).join('');
    const nSel = sel.size;
    cont.innerHTML = `<div class="cap14-cat-count">${nSel} selezionate · ${cat.length} nel database</div>`
      + (rows || '<p class="cap14-note">Nessuna scheda corrisponde alla ricerca.</p>');
  }

  function onCap14SchedaToggle(fieldId, idx) {
    const ed = state.formValues[fieldId];
    if (!ed) return;
    // `idx` = indice nel catalogo (compatibile anche col vecchio nome file).
    let file = idx;
    if (typeof idx === 'number') {
      const c = (state.chimicoCatalog || [])[idx];
      if (!c) return;
      file = c.file;
    }
    if (!Array.isArray(ed.schede_db)) ed.schede_db = [];
    const i = ed.schede_db.indexOf(file);
    if (i >= 0) ed.schede_db.splice(i, 1); else ed.schede_db.push(file);
    _renderCap14Catalog(fieldId);
    saveChapterDraft();
  }

  function onCap14Search(fieldId, q) {
    const ed = state.formValues[fieldId];
    if (!ed) return;
    ed._catSearch = q;
    _renderCap14Catalog(fieldId);
  }

  function _c14Rebuild(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (outer) outer.innerHTML = buildCap14Editor(fieldId, state.formValues[fieldId]);
    saveChapterDraft();
  }

  function initCap14Editor(fieldId, data) {
    if (!state.formValues[fieldId]) {
      const d = JSON.parse(JSON.stringify(data || { gruppi: [] }));
      if (!Array.isArray(d.schede_valutazione)) d.schede_valutazione = [];
      if (!Array.isArray(d.schede_db)) d.schede_db = [];
      state.formValues[fieldId] = d;
    } else {
      const d = state.formValues[fieldId];
      if (!Array.isArray(d.schede_valutazione)) d.schede_valutazione = [];
      if (!Array.isArray(d.schede_db)) d.schede_db = [];
    }
  }

  async function pickSchedaValutazione(fieldId) {
    const path = await call('pick_sds_pdf');
    if (!path) return;
    const ed = state.formValues[fieldId];
    if (!ed) return;
    if (!Array.isArray(ed.schede_valutazione)) ed.schede_valutazione = [];
    ed.schede_valutazione.push(path);
    _c14Rebuild(fieldId);
  }

  function removeSchedaValutazione(fieldId, idx) {
    const ed = state.formValues[fieldId];
    if (!ed || !Array.isArray(ed.schede_valutazione)) return;
    ed.schede_valutazione.splice(idx, 1);
    _c14Rebuild(fieldId);
  }

  /* ══════════════════════════════════════════════════════════════════════
     CAP20 — Valutazione Rischio Incendio
     ══════════════════════════════════════════════════════════════════════ */

  const DPR151_ATTIVITA = [
    {n:1,  t:"Stabilimenti ed impianti ove si producono e/o impiegano gas infiammabili e/o comburenti con quantità globali in ciclo superiori a 25 Nm³/h"},
    {n:2,  t:"Impianti di compressione o di decompressione dei gas infiammabili e/o comburenti con potenzialità superiore a 50 Nm³/h"},
    {n:3,  t:"Impianti di riempimento, depositi, rivendite di gas infiammabili in recipienti mobili (≥0.75 m³ compressi; ≥75 kg disciolti/liquefatti)"},
    {n:4,  t:"Depositi di gas infiammabili in serbatoi fissi (≥0.75 m³ compressi; ≥0.3 m³ disciolti/liquefatti)"},
    {n:5,  t:"Depositi di gas comburenti compressi e/o liquefatti in serbatoi fissi e/o recipienti mobili ≥3 m³"},
    {n:6,  t:"Reti di trasporto e di distribuzione di gas infiammabili (pressione >0.5 MPa)"},
    {n:7,  t:"Centrali di produzione di idrocarburi liquidi e gassosi e di stoccaggio sotterraneo di gas naturale"},
    {n:8,  t:"Oleodotti con diametro superiore a 100 mm"},
    {n:9,  t:"Officine e laboratori con saldatura e taglio dei metalli utilizzanti gas infiammabili e/o comburenti, con oltre 5 addetti"},
    {n:10, t:"Stabilimenti ed impianti ove si producono e/o impiegano liquidi infiammabili e/o combustibili (p.i. ≤125°C) con quantitativi >1 m³"},
    {n:11, t:"Stabilimenti ed impianti per la preparazione di oli lubrificanti, diatermici e simili (p.i. >125°C) con quantitativi >5 m³"},
    {n:12, t:"Depositi e/o rivendite di liquidi infiammabili e/o combustibili e/o oli lubrificanti di capacità >1 m³"},
    {n:13, t:"Impianti fissi di distribuzione carburanti per autotrazione, nautica e aeronautica"},
    {n:14, t:"Officine o laboratori per la verniciatura con vernici infiammabili e/o combustibili con oltre 5 addetti"},
    {n:15, t:"Depositi e/o rivendite di alcoli con concentrazione >60% in volume di capacità >1 m³"},
    {n:16, t:"Stabilimenti di estrazione con solventi infiammabili e raffinazione di oli e grassi, con quantitativi >0.5 m³"},
    {n:17, t:"Stabilimenti ed impianti ove si producono, impiegano o detengono sostanze esplodenti"},
    {n:18, t:"Esercizi di minuta vendita e/o depositi di sostanze esplodenti e artifici pirotecnici"},
    {n:19, t:"Stabilimenti ed impianti ove si producono, impiegano o detengono sostanze instabili (perossidi organici inclusi)"},
    {n:20, t:"Stabilimenti ed impianti ove si producono, impiegano o detengono nitrati di ammonio e perossidi inorganici"},
    {n:21, t:"Stabilimenti con sostanze soggette ad accensione spontanea o che sviluppano gas infiammabili a contatto con acqua"},
    {n:22, t:"Stabilimenti ed impianti ove si produce acqua ossigenata con concentrazione >60%"},
    {n:23, t:"Stabilimenti ed impianti ove si produce, impiega e/o detiene fosforo e/o sesquisolfuro di fosforo"},
    {n:24, t:"Stabilimenti ed impianti per la macinazione e raffinazione dello zolfo; depositi di zolfo >10.000 kg"},
    {n:25, t:"Fabbriche di fiammiferi; depositi di fiammiferi >500 kg"},
    {n:26, t:"Stabilimenti ed impianti ove si produce, impiega o detiene magnesio, elektron e leghe ad alto tenore di magnesio"},
    {n:27, t:"Mulini per cereali e macinazioni >20.000 kg/g; depositi di cereali >50.000 kg"},
    {n:28, t:"Impianti per l'essiccazione di cereali e vegetali con depositi >50.000 kg"},
    {n:29, t:"Stabilimenti ove si producono surrogati del caffè"},
    {n:30, t:"Zuccherifici e raffinerie dello zucchero"},
    {n:31, t:"Pastifici e/o riserie con produzione giornaliera >50.000 kg"},
    {n:32, t:"Stabilimenti ed impianti ove si lavora e/o detiene foglia di tabacco con processi di essiccazione con oltre 100 addetti o >50.000 kg"},
    {n:33, t:"Stabilimenti ed impianti per la produzione della carta e dei cartoni con oltre 25 addetti o materiale >50.000 kg"},
    {n:34, t:"Depositi di carta, cartoni, archivi, biblioteche, depositi carta usata >5.000 kg"},
    {n:35, t:"Stabilimenti con carte fotografiche, pellicole cinematografiche e fotografiche con materiale >5.000 kg"},
    {n:36, t:"Depositi di legnami, paglia, fieno, canne, carbone, sughero e prodotti affini >50.000 kg"},
    {n:37, t:"Stabilimenti e laboratori per la lavorazione del legno con materiale >5.000 kg"},
    {n:38, t:"Stabilimenti ed impianti ove si producono, lavorano fibre tessili e tessuti con quantitativi >5.000 kg"},
    {n:39, t:"Stabilimenti per la produzione di arredi, abbigliamento, lavorazione pelle e calzaturifici con oltre 25 addetti"},
    {n:40, t:"Stabilimenti ed impianti per la preparazione del crine vegetale, lavorazione della paglia, sughero con quantitativi >5.000 kg"},
    {n:41, t:"Teatri e studi per le riprese cinematografiche e televisive"},
    {n:42, t:"Laboratori per la realizzazione di attrezzerie e scenografie, compresi depositi, di superficie >200 m²"},
    {n:43, t:"Stabilimenti per la produzione, lavorazione e rigenerazione della gomma e/o vulcanizzazione >5.000 kg; depositi pneumatici >10.000 kg"},
    {n:44, t:"Stabilimenti ed impianti ove si producono, lavorano materie plastiche >5.000 kg"},
    {n:45, t:"Stabilimenti ed impianti ove si producono e lavorano resine sintetiche, fitofarmaci, coloranti, farmaceutici con solventi infiammabili"},
    {n:46, t:"Depositi di fitofarmaci e/o concimi chimici a base di nitrati e/o fosfati >50.000 kg"},
    {n:47, t:"Stabilimenti ed impianti per la fabbricazione di cavi e conduttori elettrici isolati >10.000 kg; depositi cavi >10.000 kg"},
    {n:48, t:"Centrali termoelettriche, macchine elettriche fisse con liquidi isolanti combustibili >1 m³"},
    {n:49, t:"Gruppi per la produzione di energia elettrica sussidiaria con motori endotermici e cogenerazione di potenza >25 kW"},
    {n:50, t:"Stabilimenti ed impianti ove si producono lampade elettriche, pile ed accumulatori con oltre 5 addetti"},
    {n:51, t:"Stabilimenti siderurgici e per la produzione di altri metalli con oltre 5 addetti; lavorazioni a caldo di metalli con oltre 5 addetti"},
    {n:52, t:"Stabilimenti con oltre 5 addetti per costruzione aeromobili, veicoli a motore, materiale rotabile; cantieri navali con oltre 5 addetti"},
    {n:53, t:"Officine per la riparazione di veicoli a motore (superficie coperta >300 m²) o materiale rotabile/aeromobili (>1000 m²)"},
    {n:54, t:"Officine meccaniche per lavorazioni a freddo con oltre 25 addetti"},
    {n:55, t:"Attività di demolizioni di veicoli e simili con depositi di superficie >3000 m²"},
    {n:56, t:"Stabilimenti ed impianti ove si producono laterizi, maioliche, porcellane e simili con oltre 25 addetti"},
    {n:57, t:"Cementifici con oltre 25 addetti"},
    {n:58, t:"Pratiche di cui al D.Lgs. 230/95 soggette a provvedimenti autorizzativi"},
    {n:59, t:"Autorimesse adibite al ricovero di mezzi per il trasporto di materie fissili speciali e radioattive"},
    {n:60, t:"Impianti di deposito delle materie nucleari e attività assoggettate agli artt. 33 e 52 del D.Lgs. 230/95"},
    {n:61, t:"Impianti nei quali siano detenuti combustibili nucleari o prodotti o residui radioattivi"},
    {n:62, t:"Impianti relativi all'impiego pacifico dell'energia nucleare"},
    {n:63, t:"Stabilimenti per la produzione di sapone, candele, cere e paraffina, acidi grassi, glicerina con oltre 500 kg in lavorazione/deposito"},
    {n:64, t:"Centri informatici di elaborazione e/o archiviazione dati con oltre 25 addetti"},
    {n:65, t:"Locali di spettacolo, impianti sportivi, palestre con capienza >100 persone o superficie >200 m²"},
    {n:66, t:"Alberghi, pensioni, motel, studentati, ostelli, B&B, dormitori, case per ferie con oltre 25 posti-letto; campeggi >400 persone"},
    {n:67, t:"Scuole di ogni ordine, grado e tipo, collegi, accademie con oltre 100 persone; asili nido con oltre 30 persone"},
    {n:68, t:"Strutture sanitarie in regime di ricovero con oltre 25 posti letto; strutture ambulatoriali con superficie >500 m²"},
    {n:69, t:"Locali adibiti ad esposizione e/o vendita all'ingrosso o al dettaglio, fiere, con superficie lorda >400 m²"},
    {n:70, t:"Locali adibiti a deposito di superficie lorda >1000 m² con materiali combustibili >5000 kg"},
    {n:71, t:"Aziende ed uffici con oltre 300 persone presenti"},
    {n:72, t:"Edifici sottoposti a tutela ai sensi del D.Lgs. 42/2004 (biblioteche, archivi, musei, gallerie, mostre)"},
    {n:73, t:"Edifici e/o complessi edilizi a uso terziario e/o industriale con presenza >300 persone o superficie >5000 m²"},
    {n:74, t:"Impianti per la produzione di calore alimentati a combustibile con potenzialità >116 kW"},
    {n:75, t:"Autorimesse pubbliche e private, parcheggi pluriplano e meccanizzati di superficie >300 m²; natanti/aeromobili >500 m²; rotabili >1000 m²"},
    {n:76, t:"Tipografie, litografie, stampa in offset e attività similari con oltre 5 addetti"},
    {n:77, t:"Edifici destinati ad uso civile con altezza antincendio superiore a 24 m"},
    {n:78, t:"Aerostazioni, stazioni ferroviarie e marittime con superficie >5000 m²; metropolitane sotterranee"},
    {n:79, t:"Interporti con superficie superiore a 20.000 m²"},
    {n:80, t:"Gallerie stradali di lunghezza >500 m e ferroviarie >2000 m"},
  ];

  /* ── Cap20 helpers ─────────────────────────────────────────────────── */

  function _c20Sn(fieldId, aIdx, section, idx, value) {
    return `${_segHtml([{ label: 'Sì', pressed: !!(value === true), onclick: `App.onCap20Sn('${fieldId}',${aIdx},'${section}',${idx},true)` }, { label: 'No', pressed: !!(value === false), onclick: `App.onCap20Sn('${fieldId}',${aIdx},'${section}',${idx},false)` }], { sm: true })}`;
  }

  function _c20Row(label, snHtml) {
    return `<tr><td class="c20-lbl">${escHtml(label)}</td><td class="c20-val">${snHtml}</td></tr>`;
  }


  /* ── Cap0 — Formalizzazione: capitoli applicabili (filtro DVR) ──────────── */
  // DVR super G: capitoli esclusi di default (ri-attivabili a mano).
  const SUPER_G_ESCLUSI = ['6', '7', '10', '11', '17', '19', '22'];

  function initCap0Editor(fieldId, data) {
    const suggerita = (data && data.applicabilita) || {};
    if (!state.formValues[fieldId]) {
      state.formValues[fieldId] = {
        applicabilita: { ...suggerita },
        data_emissione: (data && data.data_emissione) || '',
        super_g: false,
        _proposta: { ...suggerita },
      };
    } else {
      const ed = state.formValues[fieldId];
      if (ed.data_emissione === undefined) ed.data_emissione = (data && data.data_emissione) || '';
      if (!ed._proposta) ed._proposta = { ...suggerita };
      if (ed.super_g === undefined) ed.super_g = false;
    }
  }

  function buildCap0Editor(fieldId) {
    setTimeout(() => _loadCap0(fieldId), 0);
    const ed = state.formValues[fieldId] || {};
    const sg = !!ed.super_g;
    return `<div class="cap0-editor">
      ${_alertH('info', '', 'Seleziona i <b>capitoli applicabili</b> a questo cliente. I capitoli impostati su <b>NO</b> non verranno generati nel DVR. La proposta qui sotto è calcolata automaticamente dai rischi del cliente: puoi modificarla.')}
      <div class="c20-field-row c20-field-row--full" style="margin:4px 0 10px">
        <label class="c20-field-lbl" style="flex:1">Data emissione (sopralluogo)</label>
        <input class="c20-input" style="max-width:180px" value="${escAttr(ed.data_emissione||'')}"
          oninput="App.onCap0DataEmissione('${fieldId}',this.value)"
          placeholder="gg/mm/aaaa">
      </div>
      <div id="cap0-list-${fieldId}" class="cap0-list">
        <div style="color:var(--gray-600);font-size:12px;padding:12px">Caricamento capitoli…</div>
      </div>
    </div>`;
  }

  async function _setCapEscluso(cid, escluso) {
    if (!state.currentClient) return;
    if (!state.currentClient.capitoli_esclusi) state.currentClient.capitoli_esclusi = {};
    if (escluso) state.currentClient.capitoli_esclusi[String(cid)] = true;
    else delete state.currentClient.capitoli_esclusi[String(cid)];
    try {
      await call('imposta_capitolo_escluso',
        state.currentClient.json_path || '', String(cid), !!escluso);
    } catch (e) {}
  }

  async function _loadCap0(fieldId) {
    const cont = document.getElementById(`cap0-list-${fieldId}`);
    if (!cont) return;
    if (!state.cap0Meta) {
      try { state.cap0Meta = await call('get_cap0_chapters'); }
      catch (e) { state.cap0Meta = []; }
    }
    const meta = state.cap0Meta || [];
    const ed = state.formValues[fieldId] || (state.formValues[fieldId] = { applicabilita: {} });
    const appl = ed.applicabilita || (ed.applicabilita = {});
    const escl = (state.currentClient && state.currentClient.capitoli_esclusi) || {};
    const hasEscl = Object.keys(escl).length > 0;

    // Capitoli core sempre SI; per gli implementati opzionali le esclusioni sono
    // autorevoli (se già impostate), altrimenti vale la proposta dai rischi.
    meta.forEach(m => {
      // Anche i capitoli «sempre inclusi» restano modificabili: vale l'esclusione se impostata
      if (m.core) appl[m.id] = !escl[m.id];
      else if (m.implementato && hasEscl) appl[m.id] = !escl[m.id];
    });

    // Seed una-tantum: nessuna esclusione ancora → applica la proposta ai
    // capitoli generati (i NO diventano esclusi → non prodotti nel DVR).
    // Feedback 2026-10-09: nessun capitolo è più "base sempre incluso" — Rumore
    // e Vibrazioni seguono la derivazione dai dati come gli altri (restano
    // ri-attivabili a mano dal tecnico).
    if (!hasEscl && state.currentClient) {
      for (const m of meta) {
        if (m.implementato && !m.core && appl[m.id] === false) {
          await _setCapEscluso(m.id, true);
        }
      }
    }

    cont.innerHTML = meta.map(m => {
      const on = appl[m.id] !== false;
      const badge = !m.implementato
        ? '<span class="cap0-badge">informativo (non generato)</span>'
        : '';
      const btns = `${_segHtml([{ label: 'Sì', pressed: !!(on), onclick: `App.onCap0Toggle('${fieldId}','${m.id}',true)` }, { label: 'No', pressed: !!(!on), onclick: `App.onCap0Toggle('${fieldId}','${m.id}',false)` }], { sm: true })}`;
      return `<div class="cap0-row" id="cap0-row-${fieldId}-${m.id}"
                style="display:flex;align-items:center;gap:10px;padding:9px 10px">
        <span class="cap0-cap-id" style="min-width:52px;font-weight:600;color:var(--gray-600)">Cap. ${m.id}</span>
        <span class="cap0-cap-title" style="flex:1;font-size:13px">${escHtml(m.titolo)} ${badge}</span>
        ${btns}
      </div>`;
    }).join('');
  }

  function onCap0DataEmissione(fieldId, value) {
    const ed = state.formValues[fieldId] || (state.formValues[fieldId] = { applicabilita: {} });
    ed.data_emissione = value;
  }

  async function onCap0SuperG(fieldId, on) {
    const ed = state.formValues[fieldId] || (state.formValues[fieldId] = { applicabilita: {} });
    ed.super_g = !!on;
    if (!ed.applicabilita) ed.applicabilita = {};
    const base = ed._proposta || {};
    // super G ON → i capitoli esclusi vanno a NO; OFF → ripristina la proposta
    // automatica dai dati (SI/NO derivato). In entrambi i casi aggiorna le
    // esclusioni reali (capitoli_esclusi) così la generazione li rispetta.
    for (const cid of SUPER_G_ESCLUSI) {
      const applicabile = on ? false : (base[cid] !== false);
      ed.applicabilita[cid] = applicabile;
      await _setCapEscluso(cid, !applicabile);
    }
    // Ri-renderizza l'intero editor Cap0 (aggiorna i bottoni Tipo DVR, la nota
    // e la lista capitoli); _loadCap0 è richiamato dal setTimeout interno.
    const list = document.getElementById(`cap0-list-${fieldId}`);
    const wrap = list ? list.closest('.cap0-editor') : null;
    if (wrap) wrap.outerHTML = buildCap0Editor(fieldId);
  }

  async function onCap0Toggle(fieldId, cid, applicabile) {
    const ed = state.formValues[fieldId] || (state.formValues[fieldId] = { applicabilita: {} });
    if (!ed.applicabilita) ed.applicabilita = {};
    ed.applicabilita[cid] = applicabile;
    const m = (state.cap0Meta || []).find(x => x.id === String(cid));
    if (m && m.implementato) {
      await _setCapEscluso(cid, !applicabile);
    }
    const row = document.getElementById(`cap0-row-${fieldId}-${cid}`);
    if (row) _segSet(row.querySelector('.p-seg'), applicabile ? 0 : 1);
    saveChapterDraft();
  }

  // Intestazione colorata con icona per le sezioni del Cap20 (stesso stile del Cap2)
  function _c20Open(titolo) {
    const { tone, icon } = _secTopic(titolo, 'file_text');
    return `<div class="c20-section sec sec--${tone}"><div class="sec__hd"><span class="sec__ic">${ic(icon, 16)}</span><span class="sec__tt"><b>${escHtml(titolo)}</b></span></div>`;
  }

  function buildCap20Editor(fieldId, data) {
    if (!data) return '<p class="c20-empty">Nessun dato incendio nel JSON.</p>';
    const d = state.formValues[fieldId];
    if (!d) return '';

    // Default: vista COMPLETA ed EDITABILE (feedback 2026-10-09 — "non posso
    // cambiare niente, tutto è bloccato"). Tutte le sezioni (pericoli, contesto,
    // occupanti, beni, misure, classificazione) sono mostrate e modificabili,
    // precompilate dal JSON dove disponibile. La modalità compatta (solo i campi
    // da completare) resta disponibile OPZIONALMENTE col pulsante in fondo.
    const haJson = !!(state.tablePrefill && state.tablePrefill[fieldId]);
    const compatto = haJson && state.c20Compact === true;

    let html = `<div class="c20-editor" id="c20-${fieldId}">`;

    if (compatto) {
      html += `<div class="c20-compact-intro">
        I dati della valutazione incendio (pericoli, contesto, occupanti, misure,
        classificazione) sono già stati letti dal file JSON e il livello di rischio
        viene calcolato automaticamente. <b>Completa solo le informazioni qui sotto.</b>
      </div>`;
      (d.aree || []).forEach((area, aIdx) => {
        html += _buildCap20AreaCompact(fieldId, aIdx, area);
      });
      html += _buildCap20GlobalCompact(fieldId, d);
      html += `<button class="c20-showfull-btn" onclick="App.toggleCap20Full('${fieldId}')">
        Mostra e modifica TUTTI i dati (pericoli, classificazione, misure…) ▾</button>`;
      html += '</div>';
      return html;
    }

    // ── Modalità completa (DEFAULT) ────────────────────────────────────
    html += _alertH('info', '', 'Tutti i dati della valutazione incendio sono <b>modificabili</b> qui sotto (precompilati dal file JSON dove presente). Il livello di rischio è calcolato automaticamente dalla classificazione.');
    // ── Per-area sections ──────────────────────────────────────────────
    (d.aree || []).forEach((area, aIdx) => {
      html += _buildCap20Area(fieldId, aIdx, area, d.aree.length);
    });
    html += _addBlockH(`App.onCap20AddArea('${fieldId}')`, 'Aggiungi area omogenea');

    // ── Global sections ────────────────────────────────────────────────
    html += _buildCap20Global(fieldId, d);
    if (haJson) {
      html += `<button class="c20-showfull-btn" onclick="App.toggleCap20Full('${fieldId}')">
        Mostra solo i campi da completare (vista compatta) ▴</button>`;
    }
    html += '</div>';
    return html;
  }

  function toggleCap20Full(fieldId) {
    state.c20Compact = !state.c20Compact;
    _updateCap20(fieldId);
  }

  // ── Modalità compatta: card area con i SOLI campi mancanti dal JSON ──────
  function _buildCap20AreaCompact(fieldId, aIdx, area) {
    const n = area.numero || (aIdx + 1);
    const desc = area.descrizione ? ` — ${escHtml(area.descrizione)}` : '';
    const rientra = area.dpr_rientra === 'rientra';
    const pickerRow = rientra ? `
      <div class="c20-field-row c20-field-row--full">
        <label class="c20-field-lbl">Attività DPR 151/2011</label>
        <div class="c20-dpr-picker">
          <input class="c20-dpr-search" id="c20-dpr-search-${fieldId}-${aIdx}"
            placeholder="Cerca attività (n° o parola chiave)…"
            value="${escAttr(area.dpr_attivita||'')}"
            oninput="App.onCap20DprSearch('${fieldId}',${aIdx},this.value)"
            onblur="App.onCap20DprBlur('${fieldId}',${aIdx})"
            autocomplete="off">
          <div class="c20-dpr-dropdown" id="c20-dpr-dd-${fieldId}-${aIdx}" style="display:none"></div>
        </div>
      </div>` : '';
    return `<div class="c20-area" id="c20-area-${fieldId}-${aIdx}">
      <div class="c20-area-hdr" style="cursor:default">
        <span>AREA OMOGENEA N° ${n}${desc}</span>
      </div>
      <div class="c20-area-body open"><div class="c20-area-fields">
        ${_c20GruppiRow(fieldId, aIdx, area)}
        <div class="c20-field-row">
          <label class="c20-field-lbl">Area soggetta a CPI</label>
          ${_segHtml([{ label: 'Sì', pressed: !!(area.cpi), onclick: `App.onCap20Field('${fieldId}',${aIdx},'cpi',true)` }, { label: 'No', pressed: !!(!area.cpi), onclick: `App.onCap20Field('${fieldId}',${aIdx},'cpi',false)` }], { sm: true })}
        </div>
        <div class="c20-field-row">
          <label class="c20-field-lbl">DPR 151/2011</label>
          ${_segHtml([{ label: 'Rientra', pressed: !!(rientra), onclick: `App.onCap20Dpr('${fieldId}',${aIdx},'rientra')` }, { label: 'Non rientra', pressed: !!(!rientra), onclick: `App.onCap20Dpr('${fieldId}',${aIdx},'non_rientra')` }], { sm: true })}
        </div>
        ${pickerRow}
      </div></div>
    </div>`;
  }

  function onCap20Dpr(fieldId, aIdx, value) {
    state.formValues[fieldId].aree[aIdx].dpr_rientra = value;
    const card = document.getElementById(`c20-area-${fieldId}-${aIdx}`);
    const haJson = !!(state.tablePrefill && state.tablePrefill[fieldId]);
    if (card && haJson && state.c20Compact === true) {
      // Modalità compatta: ri-renderizza la card (mostra/nasconde il picker)
      card.outerHTML = _buildCap20AreaCompact(
        fieldId, aIdx, state.formValues[fieldId].aree[aIdx]);
    } else {
      _refreshCap20Btns(fieldId, aIdx, 'dpr_rientra', value);
    }
  }

  function _buildCap20GlobalCompact(fieldId, d) {
    const lf = String(d.livello_formazione || '1');
    return `<div class="c20-global">
      ${_c20Open(`Da completare`)}
        <div class="c20-area-fields" style="padding:12px 16px">
          <div class="c20-field-row">
            <label class="c20-field-lbl">Sono presenti cantieri temporanei o mobili?</label>
            ${_segHtml([{ label: 'Sì', pressed: !!(d.has_cantieri), onclick: `App.onCap20Global('${fieldId}','has_cantieri',true)` }, { label: 'No', pressed: !!(!d.has_cantieri), onclick: `App.onCap20Global('${fieldId}','has_cantieri',false)` }], { sm: true })}
          </div>
          <div class="c20-field-row c20-field-row--full">
            <label class="c20-field-lbl">Gruppi per formazione LIVELLO ${lf}</label>
            <input class="c20-input" value="${escAttr(d['gruppi_livello_'+lf]||'')}"
              oninput="App.onCap20Global('${fieldId}','gruppi_livello_${lf}',this.value)"
              placeholder="es. OPERAI; IMPIEGATI (facoltativo)">
          </div>
        </div>
      </div>
    </div>`;
  }

  // ── Cap20 Strategia antincendio (Punto 4 DM 3/9/2021): catalogo voci (id = chiavi del JSON Presidia App) ──
  const C20_STRAT_CAT = [
 {
  "id": "compartimentazione",
  "t": "Compartimentazione",
  "r": "Punto 4.1 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "comp_verso_altre",
    "Compartimentazione verso altre attività"
   ],
   [
    "comp_interna",
    "Compartimentazione all’interno del luogo di lavoro"
   ]
  ]
 },
 {
  "id": "esodo",
  "t": "Esodo",
  "r": "Punto 4.2 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "esodo_superfici",
    "Tutte le superfici di calpestio delle vie d’esodo non sono sdrucciolevoli, non presentano avvallamenti o sporgenze pericolose e sono in condizioni tali da rendere sicuro il movimento ed il transito degli occupanti"
   ],
   [
    "esodo_aperture",
    "Le aperture di smaltimento dell’incendio o di evacuazione di fumo e calore non sono sottostanti o adiacenti alle vie di esodo esterne"
   ],
   [
    "esodo_porte",
    "Le porte installate lungo le vie d’esodo sono facilmente identificabili ed apribili da parte di tutti gli occupanti"
   ],
   [
    "esodo_segnaletica",
    "Il sistema d’esodo è facilmente riconosciuto ed impiegato dagli occupanti grazie ad apposita segnaletica di sicurezza"
   ],
   [
    "esodo_illuminazione",
    "Lungo le vie d’esodo è stato installato un impianto di illuminazione di sicurezza"
   ],
   [
    "esodo_porte_pubblico",
    "Solo per attività aperte al pubblico: le porte ad apertura manuale lungo le vie d’esodo impiegate da > 25 occupanti si aprono nel senso dell’esodo e sono dotate di dispositivo di apertura UNI EN 1125 o equivalente"
   ],
   [
    "affollamento_07",
    "Affollamento massimo occupanti (< 0,7 persone/m² di superficie lorda)",
    1
   ],
   [
    "vie_esodo_ok",
    "Numero delle vie di esodo indipendenti / presenza eventuale corridoio cieco ammissibile (≥ 2 / 1 (vie di esodo))",
    1
   ],
   [
    "corridoio_30m",
    "Se presente corridoio cieco: lunghezza ≤ 30 m"
   ],
   [
    "corridoio_45m",
    "Corridoio cieco: lunghezza ≤ 45 m se presente IRAI e altezza dei locali serviti dal corridoio ≥ 5 m"
   ],
   [
    "percorsi_60m",
    "Percorsi d’esodo da qualsiasi punto: lunghezza ≤ 60 m"
   ],
   [
    "altezza_2m",
    "Altezza vie di esodo ≥ 2 m"
   ],
   [
    "larghezza_ok",
    "Larghezza vie di esodo / presenza eventuale varchi: ≥ 90 cm / ≥ 80 cm; ≥ 70 cm per affollamenti ≤ 10; ≥ 60 cm per locali con presenza occasionale"
   ]
  ]
 },
 {
  "id": "gestione",
  "t": "Gestione della sicurezza antincendio",
  "r": "Punto 4.3 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "gest_deposito",
    "Corretto deposito ed impiego dei materiali combustibili, di sostanze e miscele pericolose"
   ],
   [
    "gest_ventilazione",
    "Ventilazione degli ambienti ove siano presenti sostanze infiammabili, mantenimento della disponibilità di vie d’esodo sgombre e sicuramente fruibili"
   ],
   [
    "gest_innesco",
    "Riduzione delle sorgenti di innesco (limitazioni nell’uso di fiamme libere senza le opportune precauzioni, rispetto del divieto di fumo ove previsto, divieto di impiego di apparecchiature e attrezzature di lavoro malfunzionanti o impropriamente impiegate)"
   ],
   [
    "gest_divieti",
    "Verifica dell’osservanza dei divieti, delle limitazioni e delle condizioni normali di esercizio che scaturiscono dalla valutazione del rischio d’incendio"
   ],
   [
    "gest_efficienza",
    "Mantenimento in efficienza di impianti, attrezzature e altri sistemi di sicurezza antincendio (estintori ed eventuali porte resistenti al fuoco, IRAI, impianti automatici di inibizione controllo o estinzione dell’incendio)"
   ],
   [
    "gest_misure",
    "Attuazione delle misure di gestione della sicurezza antincendio in esercizio e in emergenza"
   ],
   [
    "gest_segnaletica",
    "Apposizione di segnaletica di sicurezza (divieti, avvertimenti, evacuazione)"
   ],
   [
    "gest_lavori_caldo",
    "Gestione dei lavori di manutenzione, valutazione dei relativi rischi aggiuntivi e di interferenza, con particolare riguardo a lavorazioni pericolose ai fini dell’incendio (lavori a caldo)"
   ]
  ]
 },
 {
  "id": "controllo",
  "t": "Controllo dell'incendio",
  "r": "Punto 4.4 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "est_13a",
    "Presenti estintori di capacità estinguente minima (≥ 13A da 6 kg o 6 litri)"
   ],
   [
    "est_89b",
    "Nel caso di presenza di liquidi infiammabili o solidi liquefattibili (cera, paraffina, materiale plastico liquefacibile): capacità estinguente minima (≥ 89B (oltre a capacità estinguente di classe A))"
   ],
   [
    "est_cdf",
    "Installazione estintori per altri fuochi o rischi specifici (C, D, F)"
   ],
   [
    "estintori_abc",
    "Estintori installati: estintori polvere ABC",
    1
   ],
   [
    "estintori_co2",
    "Estintori installati: estintori anidride carbonica",
    1
   ],
   [
    "estintori_idrici",
    "Estintori installati: estintori idrici",
    1
   ],
   [
    "estintori_schiuma",
    "Estintori installati: estintori schiuma",
    1
   ],
   [
    "estintori_schiuma_f",
    "Estintori installati: estintori schiuma classe F",
    1
   ],
   [
    "estintori_carrellati",
    "Estintori installati: estintori carrellati",
    1
   ],
   [
    "est_dist_30m",
    "Distanza di raggiungimento massima estintore (≤ 30 m)"
   ],
   [
    "est_posizione",
    "Gli estintori sono collocati in posizione facilmente visibile e raggiungibile, lungo i percorsi d’esodo in prossimità delle uscite, e in prossimità di eventuali ambiti a rischio specifico (depositi, archivi)"
   ],
   [
    "est_idrici",
    "Nei luoghi di lavoro al chiuso, nei confronti dei principi di incendio di classe A o classe B, sono utilizzati estintori idrici"
   ],
   [
    "est_non_cond",
    "In prossimità degli impianti o apparecchiature elettriche in tensione, sono installati estintori con agente estinguente privo di conducibilità elettrica (polvere, anidride carbonica)"
   ],
   [
    "idranti_sprinkler",
    "Prevista l’installazione di una rete idranti o sprinkler in esito alla valutazione dei rischi di incendio"
   ],
   [
    "est_manutenzione",
    "Manutenzione estintori attiva"
   ]
  ]
 },
 {
  "id": "rivelazione",
  "t": "Rivelazione ed allarme",
  "r": "Punto 4.5 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "allarme_segnali",
    "Prevista che l’allarme venga trasmesso tramite segnali convenzionali codificati nelle procedure di emergenza (a voce, suono di campana, accensione di segnali luminosi)"
   ],
   [
    "allarme_sicurezza",
    "Prevista la messa in sicurezza degli impianti tecnologici (arresto di impianti di produzione, chiusura delle valvole di adduzione di gas o liquidi combustibili, distacco dell’alimentazione elettrica)"
   ],
   [
    "irai",
    "Prevista l’installazione di un impianto di rivelazione allarme incendi (IRAI) almeno su spazi comuni, vie di esodo e aree con beni da proteggere"
   ]
  ]
 },
 {
  "id": "fumi",
  "t": "Controllo di fumi e calore",
  "r": "Punto 4.6 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "fumi_aperture",
    "Prevista la possibilità di smaltire fumi e calore in caso d’incendio attraverso la presenza di aperture che possono coincidere con gli infissi (finestre, lucernari, porte)"
   ],
   [
    "fumi_piano",
    "Presente un piano di emergenza che stabilisce le modalità di apertura in caso di incendio delle aperture di smaltimento di fumo e calore"
   ]
  ]
 },
 {
  "id": "operativita",
  "t": "Operatività antincendio",
  "r": "Punto 4.7 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "op_accessi",
    "Distanza massima dagli accessi dell’attività da parte dei mezzi di soccorso (< 50 m)"
   ],
   [
    "op_accessi_protetti",
    "Previsti accessi protetti da parte dei mezzi di soccorso a tutti i piani dell’attività e disponibilità di agenti estinguenti per i soccorritori"
   ]
  ]
 },
 {
  "id": "impianti",
  "t": "Sicurezza degli impianti tecnologici e di servizio",
  "r": "Punto 4.8 Allegato I DM 3 settembre 2021",
  "v": [
   [
    "imp_el_conf",
    "Impianto elettrico: documentazione di conformità presente"
   ],
   [
    "imp_ter_conf",
    "Impianto termico: documentazione di conformità presente"
   ],
   [
    "imp_clim_conf",
    "Impianto di climatizzazione: documentazione di conformità presente"
   ],
   [
    "imp_disattivabili",
    "Gli impianti tecnologici e di servizio sono disattivabili, o gestibili, a seguito di incendio"
   ]
  ]
 }
];

  // ── Cap20 §4 Strategia antincendio: domande caricate dal template ────────
  function _c20StrategiaSection(fieldId, d) {
    // Mostrata SEMPRE: il tecnico deve poter compilare la strategia a
    // prescindere dal livello di rischio calcolato (feedback 2026-10-09 —
    // "avevo compilato la sezione ma nel documento è rimasto tutto su No").
    // Le risposte compilate qui vengono riportate nel §4.1 del documento.
    setTimeout(() => _loadCap20Strategia(fieldId), 0);
    return `${_c20Open(`Strategia antincendio (§4) — rispondi per misura`)}
      <div id="c20-strategia-${fieldId}" class="c20-strategia-body" style="padding:12px 16px">
        <div style="color:var(--gray-600);font-size:12px">Caricamento misure…</div>
      </div>
    </div>`;
  }

  async function _loadCap20Strategia(fieldId) {
    const cont = document.getElementById(`c20-strategia-${fieldId}`);
    if (!cont) return;
    if (!state.c20StrategiaQ) {
      try { state.c20StrategiaQ = await call('get_cap20_strategia'); }
      catch (e) { state.c20StrategiaQ = []; }
    }
    const domande = state.c20StrategiaQ || [];
    const d = state.formValues[fieldId] || {};
    const risposte = d.strategia || {};
    if (!domande.length) {
      cont.innerHTML = '<div style="color:var(--gray-600);font-size:12px">Misure non disponibili.</div>';
      return;
    }
    cont.innerHTML = domande.map((q, i) => {
      const val = risposte[i] || '';
      const opt = (v, l) => ({ label: l, pressed: val === v, onclick: `App.onCap20Strategia('${fieldId}',${i},'${v}')` });
      return `<div class="p-row c20-strategia-row">
        <div class="p-row__text">${escHtml(q.testo || ('Misura ' + (i + 1)))}</div>
        <div class="p-row__control">${_segHtml([opt('Si', 'Sì'), opt('No', 'No')].concat(q.na ? [opt('N/A', 'N/A')] : []), { sm: true, label: q.testo || ('Misura ' + (i + 1)) })}</div>
      </div>`;
    }).join('');
  }

  function onCap20Strategia(fieldId, idx, val) {
    const d = state.formValues[fieldId]; if (!d) return;
    if (!d.strategia) d.strategia = {};
    d.strategia[idx] = val;
    const rows = document.querySelectorAll(`#c20-strategia-${fieldId} .c20-strategia-row`);
    const row = rows[idx];
    if (row) {
      const map = { 'Si': 0, 'No': 1, 'N/A': 2 };
      _segSet(row.querySelector('.p-seg'), map[val]);
    }
    saveChapterDraft();
  }

  // ── Cap20: gruppi omogenei per area (selezione OBBLIGATORIA a chip) ──────
  function _c20GruppiSelezionati(area) {
    return String(area.gruppi_omogenei || '')
      .split(/\s*[;,]\s*/).map(s => s.trim()).filter(Boolean);
  }

  function _c20GruppiRow(fieldId, aIdx, area) {
    const nomi = _availableGroupNames();
    const sel = _c20GruppiSelezionati(area);
    if (!nomi.length) {
      // Fallback: nessun gruppo nel JSON → testo libero
      return `<div class="c20-field-row">
        <label class="c20-field-lbl">Gruppi omogenei presenti nell'area *</label>
        <input class="c20-input" value="${escAttr(area.gruppi_omogenei||'')}"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'gruppi_omogenei',this.value)"
          placeholder="es. OPERAI; IMPIEGATI">
      </div>`;
    }
    // Anche eventuali nomi legacy salvati ma non più nel JSON restano selezionabili
    const tutti = [...nomi];
    sel.forEach(n => { if (!tutti.includes(n)) tutti.push(n); });
    const chips = tutti.map(nm => `
      <button class="field-sn-btn${sel.includes(nm) ? ' field-sn-active' : ''}"
        onclick="App.onCap20Gruppo('${fieldId}',${aIdx},'${escAttr(nm)}')">${escHtml(nm)}</button>`
    ).join('');
    const warn = sel.length ? '' : `<div class="c20-gruppi-warn">
      Informazione obbligatoria: seleziona il gruppo o i gruppi omogenei presenti in quest'area.</div>`;
    return `<div class="c20-field-row c20-field-row--full">
      <label class="c20-field-lbl">Gruppi omogenei presenti nell'area *</label>
      <div class="c20-gruppi-chips" id="c20-gruppi-${fieldId}-${aIdx}">${chips}${warn}</div>
    </div>`;
  }

  function onCap20Gruppo(fieldId, aIdx, nome) {
    const area = state.formValues[fieldId].aree[aIdx];
    const sel = _c20GruppiSelezionati(area);
    const pos = sel.indexOf(nome);
    if (pos >= 0) sel.splice(pos, 1); else sel.push(nome);
    area.gruppi_omogenei = sel.join(', ');
    // Rebuild della sola riga chip (l'accordion resta aperto)
    const box = document.getElementById(`c20-gruppi-${fieldId}-${aIdx}`);
    if (box) {
      const row = box.closest('.c20-field-row');
      if (row) { row.outerHTML = _c20GruppiRow(fieldId, aIdx, area); return; }
    }
    saveChapterDraft();
  }

  function _buildCap20Area(fieldId, aIdx, area, totalAree) {
    const n = area.numero || (aIdx + 1);
    const desc = area.descrizione ? ` — ${escHtml(area.descrizione)}` : '';
    let html = `<div class="c20-area" id="c20-area-${fieldId}-${aIdx}">
      <div class="c20-area-hdr" onclick="App.toggleC20Area('${fieldId}',${aIdx})">
        <span>AREA OMOGENEA N° ${n}${desc}</span>
        <span class="c20-area-acts">
          <button type="button" class="c20-area-act" title="Duplica quest'area" aria-label="Duplica area omogenea ${n}"
            onclick="event.stopPropagation();App.onCap20DupArea('${fieldId}',${aIdx})">${ic('copy', 15)}</button>
          <button type="button" class="c20-area-act c20-area-act--del" title="Elimina quest'area" aria-label="Elimina area omogenea ${n}"
            onclick="event.stopPropagation();App.onCap20DelArea('${fieldId}',${aIdx})">${ic('trash', 15)}</button>
        </span>
        <span class="c20-toggle-icon">${ic(aIdx === 0 ? 'chevron_up' : 'chevron_down', 13)}</span>
      </div>
      <div class="c20-area-body${aIdx === 0 ? ' open' : ''}">
      <div class="c20-area-fields">`;

    // Basic info
    html += `
      <div class="c20-field-row">
        <label class="c20-field-lbl">Nome area</label>
        <input class="c20-input" value="${escAttr(area.nome||'')}" placeholder="es. Unità operativa"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'nome',this.value)">
      </div>
      <div class="c20-field-row">
        <label class="c20-field-lbl">Locale</label>
        <input class="c20-input" value="${escAttr(area.locale||'')}"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'locale',this.value)">
      </div>
      <div class="c20-field-row">
        <label class="c20-field-lbl">Descrizione area</label>
        <input class="c20-input" value="${escAttr(area.descrizione||'')}"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'descrizione',this.value)">
      </div>
      ${_c20GruppiRow(fieldId, aIdx, area)}
      <div class="c20-field-row">
        <label class="c20-field-lbl">Area soggetta a CPI</label>
        ${_segHtml([{ label: 'Sì', pressed: !!(area.cpi), onclick: `App.onCap20Field('${fieldId}',${aIdx},'cpi',true)` }, { label: 'No', pressed: !!(!area.cpi), onclick: `App.onCap20Field('${fieldId}',${aIdx},'cpi',false)` }], { sm: true })}
      </div>
      <div class="c20-field-row">
        <label class="c20-field-lbl">DPR 151/2011</label>
        ${_segHtml([{ label: 'Rientra', pressed: !!(area.dpr_rientra === 'rientra'), onclick: `App.onCap20Field('${fieldId}',${aIdx},'dpr_rientra','rientra')` }, { label: 'Non rientra', pressed: !!(area.dpr_rientra !== 'rientra'), onclick: `App.onCap20Field('${fieldId}',${aIdx},'dpr_rientra','non_rientra')` }], { sm: true })}
      </div>
      <div class="c20-field-row c20-field-row--full">
        <label class="c20-field-lbl">Attività DPR 151/2011</label>
        <div class="c20-dpr-picker">
          <input class="c20-dpr-search" id="c20-dpr-search-${fieldId}-${aIdx}"
            placeholder="Cerca attività (n° o parola chiave)…"
            value="${escAttr(area.dpr_attivita||'')}"
            oninput="App.onCap20DprSearch('${fieldId}',${aIdx},this.value)"
            onblur="App.onCap20DprBlur('${fieldId}',${aIdx})"
            autocomplete="off">
          <div class="c20-dpr-dropdown" id="c20-dpr-dd-${fieldId}-${aIdx}" style="display:none"></div>
        </div>
      </div>`;

    html += '</div>';

    // ── A — PERICOLI DI INCENDIO ──────────────────────────────────────
    const aMatLabels  = ['Nessun materiale combustibile','Carta','Materiali di imballaggio',
      'Materiali plastici in genere','Materiali sotto forma di schiuma',
      'Legno (trucioli, polveri, manufatti)','Arredi combustibili',
      'Pareti, rivestimenti, solai combustibili'];
    const aSostLabels = ['Nessuna sostanza o materiale infiammabile','Vernici e solventi infiammabili',
      'Adesivi infiammabili','Metano','Propano','Ossigeno','Acetilene','Benzina','Gasolio',
      'Manufatti infiammabili','Prodotti chimici infiammabili o reagenti'];
    const aSorgLabels = ['Nessuna sorgente di innesco','Impianto elettrico','Impianto termico',
      'Macchine con produzione di calore','Fiamme o scintille da processi di lavoro',
      'Sorgenti causate da attriti','Uso di fiamme libere (lavori a caldo)',
      'Possibile formazione di atmosfere esplosive'];

    html += `${_c20Open(`A — Pericoli di incendio`)}
      <div class="c20-3col">`;

    html += `<div><div class="c20-col-hdr">Materiali combustibili</div>`;
    aMatLabels.forEach((lbl, i) => {
      html += `<div class="c20-check-row">
        ${_c20Sn(fieldId, aIdx, 'a_mat', i, (area.a_mat||[])[i])}
        <span class="c20-check-lbl">${escHtml(lbl)}</span></div>`;
    });
    html += `<div class="c20-check-row c20-altro-row">
      <span class="c20-altro-lbl">Altro:</span>
      <input class="c20-altro-input" value="${escAttr((area.a_mat||[])[8]||'')}"
        oninput="App.onCap20ArrText('${fieldId}',${aIdx},'a_mat',8,this.value)">
    </div></div>`;

    html += `<div><div class="c20-col-hdr">Sostanze infiammabili</div>`;
    aSostLabels.forEach((lbl, i) => {
      html += `<div class="c20-check-row">
        ${_c20Sn(fieldId, aIdx, 'a_sost', i, (area.a_sost||[])[i])}
        <span class="c20-check-lbl">${escHtml(lbl)}</span></div>`;
    });
    html += `<div class="c20-check-row c20-altro-row">
      <span class="c20-altro-lbl">Altro:</span>
      <input class="c20-altro-input" value="${escAttr((area.a_sost||[])[11]||'')}"
        oninput="App.onCap20ArrText('${fieldId}',${aIdx},'a_sost',11,this.value)">
    </div></div>`;

    html += `<div><div class="c20-col-hdr">Sorgenti di innesco</div>`;
    aSorgLabels.forEach((lbl, i) => {
      html += `<div class="c20-check-row">
        ${_c20Sn(fieldId, aIdx, 'a_sorg', i, (area.a_sorg||[])[i])}
        <span class="c20-check-lbl">${escHtml(lbl)}</span></div>`;
    });
    html += `<div class="c20-check-row c20-altro-row">
      <span class="c20-altro-lbl">Altro:</span>
      <input class="c20-altro-input" value="${escAttr((area.a_sorg||[])[8]||'')}"
        oninput="App.onCap20ArrText('${fieldId}',${aIdx},'a_sorg',8,this.value)">
    </div></div>`;

    html += `</div></div>`;

    // ── B — CONTESTO E AMBIENTE ───────────────────────────────────────
    const bLabels = [
      "L'accessibilità e la viabilità al contesto lavorativo risulta limitata",
      "La tipologia della struttura e l'assenza di trattamenti ignifughi comportano pericolo",
      "La volumetria dell'ambiente risulta angusta con superfici circoscritte e altezze limitate",
      "Il contesto lavorativo è situato nei piani interrati con percorsi elevati per uscire",
      "La compartimentazione tra le aree non è idonea a evitare la propagazione dell'incendio",
      "L'aerazione, ventilazione e le superfici finestrate non sono sufficienti per smaltire fumi",
    ];
    html += `${_c20Open(`B — Contesto e ambiente`)}
      <table class="c20-table">`;
    bLabels.forEach((lbl, i) => {
      html += _c20Row(lbl, _c20Sn(fieldId, aIdx, 'b', i, (area.b||[])[i]));
    });
    html += `</table></div>`;

    // ── C — OCCUPANTI ────────────────────────────────────────────────
    const cTipLabels = [
      'Lavoratori in aree a rischio specifico di incendio',
      'Lavoratori incapaci di reagire prontamente in caso di incendio',
      "Lavoratori ignari del pericolo causato da un incendio (aree isolate, vie di esodo difficili)",
      'Persone la cui mobilità, udito o vista sia limitata',
      "Persone che non hanno familiarità con i luoghi e con le relative vie di esodo",
      'Persone che possono essere incapaci di reagire prontamente in caso di incendio',
    ];
    html += `${_c20Open(`C — Numero e tipologia occupanti`)}
      <div class="c20-occ-row">
        <label>Lavoratori (nr):</label>
        <input type="number" class="c20-num" value="${area.num_lavoratori||0}"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'num_lavoratori',+this.value)">
        <label style="margin-left:16px">Altri occupanti (nr):</label>
        <input type="number" class="c20-num" value="${area.num_altri||0}"
          oninput="App.onCap20Field('${fieldId}',${aIdx},'num_altri',+this.value)">
      </div>
      <table class="c20-table">`;
    cTipLabels.forEach((lbl, i) => {
      html += _c20Row(lbl, _c20Sn(fieldId, aIdx, 'c_tip', i, (area.c_tip||[])[i]));
    });
    html += `</table></div>`;

    // ── D — BENI ESPOSTI ─────────────────────────────────────────────
    const dLabels = [
      'Presenza di beni tutelati di valore storico, culturale, architettonico o artistico',
      'Presenza di beni di valore economico elevato (beni in deposito, in vendita, in esposizione)',
    ];
    html += `${_c20Open(`D — Beni esposti a rischi di incendio`)}
      <table class="c20-table">`;
    dLabels.forEach((lbl, i) => {
      html += _c20Row(lbl, _c20Sn(fieldId, aIdx, 'd', i, (area.d||[])[i]));
    });
    html += `</table></div>`;

    // ── E — ELIMINAZIONE/RIDUZIONE ───────────────────────────────────
    const e1Labels = [
      'Rimozione o significativa riduzione dei materiali facilmente combustibili',
      'Sostituzione dei materiali pericolosi con altri meno pericolosi',
      'Immagazzinamento dei materiali infiammabili in locali con strutture resistenti al fuoco',
      'Rimozione o sostituzione dei materiali di rivestimento che favoriscono la propagazione',
      "Riparazione dei rivestimenti degli arredi imbottiti per evitare l'innesco diretto",
      "Controllo del luogo di lavoro e provvedimenti per l'eliminazione dei rifiuti e degli scarti",
    ];
    const e2Labels = [
      'Rimozione delle sorgenti di calore non necessarie',
      'Utilizzo di sorgenti di calore sicure: adeguamento impianto termico al DM 37/2008',
      'Sostituzione delle sorgenti di calore con altre più sicure',
      "Controllo dell'utilizzo dei generatori di calore secondo le istruzioni dei costruttori",
      'Schermaggio delle sorgenti di calore valutate pericolose tramite elementi resistenti al fuoco',
      'Installazione e mantenimento in efficienza dei dispositivi di protezione',
      'Controllo della conformità degli impianti elettrici alle normative tecniche vigenti',
      'Pulizia e riparazione dei condotti di ventilazione e canne fumarie',
      'Divieto di fumo',
    ];
    const e3Labels = [
      "Migliorare l'accessibilità e la viabilità al contesto lavorativo",
      'Installazione di materiali per garantire il trattamento ignifugo delle strutture',
      'Individuare spazi con superfici e altezze idonee in cui trasferire le postazioni di lavoro',
      'Individuare misure di compartimentazione idonea tra le aree',
      'Aumentare la ventilazione dei locali o la superficie finestrata',
    ];
    const e4Labels = [
      "Ridurre il numero massimo degli occupanti consentito all'interno dei locali",
      'Addestrare i lavoratori ad affrontare situazioni di rischio incendio',
      'Spostare le postazioni di lavoro dei lavoratori con limitata capacità motoria vicino alle uscite',
    ];
    const e5Labels = [
      'Posizionare i beni tutelati e di valore economico elevato in compartimenti appositamente progettati',
      'Aumentare le misure per la pronta estinzione: estintori, idranti, impianto rivelazione e allarme',
    ];

    const eSubs = [
      {key:'e1', label:'E1 — Misure per ridurre i pericoli causati da materiali e sostanze infiammabili', items:e1Labels},
      {key:'e2', label:'E2 — Misure per ridurre i pericoli causati da sorgenti di innesco', items:e2Labels},
      {key:'e3', label:'E3 — Misure per ridurre i pericoli causati dal contesto e dall\'ambiente', items:e3Labels},
      {key:'e4', label:'E4 — Misure per ridurre i pericoli causati dal numero e dalla tipologia degli occupanti', items:e4Labels},
      {key:'e5', label:'E5 — Misure per ridurre danni nei confronti di beni esposti a rischio', items:e5Labels},
    ];

    html += `${_c20Open(`E — Eliminazione/riduzione pericoli incendi`)}`;
    eSubs.forEach(({key, label, items}) => {
      html += `<div class="p-h3 c20-subsection-hdr">${escHtml(label)}</div>
        <table class="c20-table">`;
      items.forEach((lbl, i) => {
        html += _c20Row(lbl, _c20Sn(fieldId, aIdx, key, i, (area[key]||[])[i]));
      });
      html += `</table>`;
    });
    html += `</div>`;

    // ── CLASSIFICAZIONE ──────────────────────────────────────────────
    const classifLabels = [
      "L'azienda rientra in quelle elencate nel DPR 151/2011, soggette ai controlli dei VVF",
      'Affollamento complessivo ≥ 100 occupanti',
      'Superficie lorda complessiva ≥ 1000 m²',
      'Piani situati a quota inferiore a -5 m e superiore a 24 m',
      'Detenzione o trattamento di materiali combustibili in quantità significative (qf > 900 MJ/m²)',
      'Detenzione o trattamento di sostanze o miscele pericolose in quantità significative',
      'Presenza di lavorazioni pericolose ai fini dell\'incendio',
    ];
    const vLabels = [
      'V.1 — Aree a rischio specifico (impianti in pressione, alte temperature, reazioni chimiche)',
      'V.2 — Aree a rischio per atmosfere esplosive (gas, vapori, polveri combustibili)',
      'V.3 — Vani degli ascensori (locali macchinario, vani di corsa)',
      'V.4 — Uffici: oltre 25 presenti e fino a 300 (DM 22 febbraio 2006)',
      'V.5 — Centrali termiche alimentate a combustibili gassosi >35 kW e ≤116 kW',
      'V.6 — Stabilimenti e impianti di stoccaggio e trattamento rifiuti',
      'V.7 — Attività di intrattenimento e di spettacolo in genere',
    ];

    const cl = area.classificazione || {};
    const _clKeys = ['c1','c2','c3','c4','c5','c6','c7','v1','v2','v3','v4','v5','v6','v7'];
    const calcolato = _clKeys.some(k => cl[k]) ? 'Non Basso' : 'Basso';
    // Livello EFFETTIVO: quello indicato dal tecnico (cl.livello) ha la precedenza
    // sul calcolo (feedback 2026-10-13 — "deve leggere quello che indicano i tecnici").
    const livello = cl.livello || calcolato;
    html += `${_c20Open(`Classificazione del livello di rischio`)}
      <table class="c20-table">`;
    classifLabels.forEach((lbl, i) => {
      html += _c20Row(lbl, _c20Sn(fieldId, aIdx, 'cl_c', i, cl[`c${i+1}`]));
    });
    html += `<tr class="c20-subsect-sep"><td colspan="2" class="c20-subsect-label">Regole tecniche verticali</td></tr>`;
    vLabels.forEach((lbl, i) => {
      html += _c20Row(lbl, _c20Sn(fieldId, aIdx, 'cl_v', i, cl[`v${i+1}`]));
    });
    html += `</table>
      <div class="c20-livello-row">
        <span class="c20-livello-lbl">Livello di rischio incendio (impostalo tu — suggerito dal calcolo: <b>${calcolato.toUpperCase()}</b>):</span>
        ${_segHtml([{ label: 'BASSO', pressed: !!(livello==='Basso'), onclick: `App.onCap20Livello('${fieldId}',${aIdx},'Basso')` }, { label: 'NON BASSO', pressed: !!(livello!=='Basso'), onclick: `App.onCap20Livello('${fieldId}',${aIdx},'Non Basso')` }], { sm: true })}
      </div>
    </div>`;

    html += _c20StrategiaAreaHtml(fieldId, aIdx, livello, n);
    html += `</div></div></div>`;
    return html;
  }

  // Strategia antincendio SPECIFICA DELL'AREA: si apre solo se il rischio è BASSO (struttura da definire: per ora spazio bianco).
  // Se il rischio è NON BASSO l'area si chiude qui e la gestione dell'emergenza è unica, in fondo al capitolo.
  function _c20StrategiaAreaHtml(fieldId, aIdx, livello, n) {
    const basso = livello === 'Basso';
    return `<div id="c20-strat-${fieldId}-${aIdx}" class="c20-strat-area">${basso
      ? `${_c20Open(`Strategia antincendio dell'area ${n}`)}
          ${_c20StratBody(fieldId, aIdx)}
        </div>`
      : `<div class="c20-strat-chiusa">${ic('check', 13)} Rischio non basso: per quest’area non si apre la strategia antincendio. Si passa alla gestione dell’emergenza, unica per tutte le aree, in fondo al capitolo.</div>`}</div>`;
  }

  function _c20SV(area, id, crea) {
    if (!Array.isArray(area.strategia_voci)) { if (!crea) return null; area.strategia_voci = []; }
    let v = area.strategia_voci.find(x => x && x.id === id);
    if (!v && crea) {
      let lab = '';
      for (const b of C20_STRAT_CAT) for (const r of b.v) if (r[0] === id) lab = r[1];
      v = { id, voce: lab, valore: null, numero: null, adeguamento_necessario: null, descrizione_intervento: '' };
      area.strategia_voci.push(v);
    }
    return v;
  }
  function _c20StratConta(area) {
    return (area.strategia_voci || []).filter(v => v && (v.valore === true || v.adeguamento_necessario === true)).length;
  }
  function _c20StratBody(fieldId, aIdx) {
    const area = state.formValues[fieldId].aree[aIdx];
    const tot = C20_STRAT_CAT.reduce((n, b) => n + b.v.length, 0);
    const blocchi = C20_STRAT_CAT.map((b, bi) => {
      const righe = b.v.map(r => {
        const id = r[0], lab = r[1], conNum = r.length > 2;
        const v = _c20SV(area, id, false) || {};
        const on = v.valore === true || v.adeguamento_necessario === true;
        const a = `'${fieldId}',${aIdx},'${id}'`;
        return `<div class="c20-sv" data-id="${id}">
          <div class="c20-sv__txt">${escHtml(lab)}</div>
          <div class="c20-sv__ctl">
            ${conNum ? `<label class="c20-sv__num"><span>n.</span><input type="number" min="0" value="${escAttr(v.numero ?? '')}" aria-label="Numero: ${escAttr(lab)}"
              oninput="App.onCap20StratField(${a},'numero',this.value)"></label>` : ''}
            <button type="button" role="checkbox" class="c20-adeg${on ? ' on' : ''}" aria-checked="${on}" aria-label="${escAttr(lab)}"
              onclick="App.onCap20StratAdeg(${a},this)">Adeguamento necessario</button>
          </div>
        </div>`;
      }).join('');
      return `<div class="c20-sv-blk"><div class="c20-sv-blk__hd"><b>${escHtml(b.t)}</b><span>${escHtml(b.r)}</span></div>${righe}</div>`;
    }).join('');
    return `<div class="c20-sv-wrap">
      <div class="c20-sv-sum">${ic('info', 14)} <span>${tot} punti. Spunta i punti indicati dal tecnico: nel Word compare una X, se non è spuntato resta vuoto. Tutto è modificabile e sovrascrive il JSON.</span>
        <b class="c20-sv-cnt" id="c20-svcnt-${fieldId}-${aIdx}">${_c20StratConta(area)} da adeguare</b></div>
      ${blocchi}
    </div>`;
  }
  function onCap20StratField(fieldId, aIdx, id, key, val) {
    const area = state.formValues[fieldId].aree[aIdx];
    const v = _c20SV(area, id, true);
    if (key === 'numero') v.numero = (val === '' ? null : Number(val));
    else v[key] = val;
    if (key === 'valore') {
      const row = document.querySelector(`#c20-strat-${fieldId}-${aIdx} .c20-sv[data-id="${id}"] .p-seg`);
      _segSet(row, val === true ? 0 : val === false ? 1 : 2);
    }
    saveChapterDraft();
  }
  function onCap20StratAdeg(fieldId, aIdx, id, btn) {
    const area = state.formValues[fieldId].aree[aIdx];
    const v = _c20SV(area, id, true);
    const on = !(v.valore === true || v.adeguamento_necessario === true);
    v.valore = on; v.adeguamento_necessario = on;
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-checked', on);
        const c = document.getElementById(`c20-svcnt-${fieldId}-${aIdx}`);
    if (c) c.textContent = `${_c20StratConta(area)} da adeguare`;
    saveChapterDraft();
  }

  function _cap20AreaVuota(numero) {
    return {
      numero, nome: '', locale: '', descrizione: '', gruppi_omogenei: '', cpi: false,
      dpr_rientra: 'non_rientra', dpr_attivita: '',
      a_mat: [false,false,false,false,false,false,false,false,''],
      a_sost: [false,false,false,false,false,false,false,false,false,false,false,''],
      a_sorg: [false,false,false,false,false,false,false,false,''],
      b: [false,false,false,false,false,false], num_lavoratori: 0, num_altri: 0,
      c_tip: [false,false,false,false,false,false], d: [false,false],
      e1: [false,false,false,false,false,false], e2: [false,false,false,false,false,false,false,false,false],
      e3: [false,false,false,false,false], e4: [false,false,false], e5: [false,false],
      classificazione: { c1:false,c2:false,c3:false,c4:false,c5:false,c6:false,c7:false,
        v1:false,v2:false,v3:false,v4:false,v5:false,v6:false,v7:false, livello: 'Basso' },
    };
  }
  function _cap20Rinumera(d) { (d.aree || []).forEach((a, i) => { a.numero = i + 1; }); }
  function onCap20AddArea(fieldId) {
    const d = state.formValues[fieldId]; if (!d) return;
    d.aree = d.aree || [];
    d.aree.push(_cap20AreaVuota(d.aree.length + 1));
    state.c20Compact = false;
    saveChapterDraft(); _updateCap20(fieldId);
    setTimeout(() => document.getElementById(`c20-area-${fieldId}-${d.aree.length - 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }
  function onCap20DupArea(fieldId, aIdx) {
    const d = state.formValues[fieldId]; if (!d || !d.aree[aIdx]) return;
    const c = JSON.parse(JSON.stringify(d.aree[aIdx]));
    c.nome = c.nome ? c.nome + ' (copia)' : '';
    d.aree.splice(aIdx + 1, 0, c);
    _cap20Rinumera(d); saveChapterDraft(); _updateCap20(fieldId);
  }
  function onCap20DelArea(fieldId, aIdx) {
    const d = state.formValues[fieldId]; if (!d || !d.aree[aIdx]) return;
    if (d.aree.length <= 1) { toast('Deve restare almeno un\'area omogenea', 'error'); return; }
    const a = d.aree[aIdx];
    if (!window.confirm(`Eliminare l'area omogenea n° ${a.numero || aIdx + 1}${a.nome ? ' — ' + a.nome : ''}?`)) return;
    d.aree.splice(aIdx, 1);
    _cap20Rinumera(d); saveChapterDraft(); _updateCap20(fieldId);
  }

  function toggleC20Area(fieldId, aIdx) {
    document.querySelectorAll(`#c20-${fieldId} .c20-area`).forEach((a, idx) => {
      if (idx !== aIdx) {
        a.querySelector('.c20-area-body')?.classList.remove('open');
        const icon = a.querySelector('.c20-toggle-icon');
        if (icon) icon.innerHTML = ic('chevron_down', 13);
      }
    });
    const body = document.querySelector(`#c20-area-${fieldId}-${aIdx} .c20-area-body`);
    if (!body) return;
    const isOpen = body.classList.toggle('open');
    const icon = document.querySelector(`#c20-area-${fieldId}-${aIdx} .c20-toggle-icon`);
    if (icon) icon.innerHTML = ic(isOpen ? 'chevron_up' : 'chevron_down', 13);
  }

  function _buildCap20Global(fieldId, d) {
    const pe = d.piano_emergenza || {};
    const necessario = pe.necessario !== false;
    const lf = d.livello_formazione || '1';
    const idon = d.idoneita_tecnica || 'non_necessaria';

    let html = `<div class="c20-global">
      <div class="c20-area-title c20-global-title">${ic('shield', 16)} <span>Gestione dell'emergenza — unica per tutte le aree</span></div>

      ${_c20Open(`Necessità piano di emergenza e prove di evacuazione`)}
        <table class="c20-table">
          <tr><td class="c20-lbl">Luoghi di lavoro ove sono occupati almeno 10 lavoratori</td>
            <td class="c20-val">${_segHtml([{ label: 'Sì', pressed: !!(pe.c1), onclick: `App.onCap20PE('${fieldId}','c1',true)` }, { label: 'No', pressed: !!(!pe.c1), onclick: `App.onCap20PE('${fieldId}','c1',false)` }], { sm: true })}</td></tr>
          <tr><td class="c20-lbl">Luoghi di lavoro aperti al pubblico con presenza contemporanea >50 persone</td>
            <td class="c20-val">${_segHtml([{ label: 'Sì', pressed: !!(pe.c2), onclick: `App.onCap20PE('${fieldId}','c2',true)` }, { label: 'No', pressed: !!(!pe.c2), onclick: `App.onCap20PE('${fieldId}','c2',false)` }], { sm: true })}</td></tr>
          <tr><td class="c20-lbl">Luoghi di lavoro che rientrano nell'allegato I al DPR 151/2011</td>
            <td class="c20-val">${_segHtml([{ label: 'Sì', pressed: !!(pe.c3), onclick: `App.onCap20PE('${fieldId}','c3',true)` }, { label: 'No', pressed: !!(!pe.c3), onclick: `App.onCap20PE('${fieldId}','c3',false)` }], { sm: true })}</td></tr>
        </table>
        <div class="c20-pe-result">
          Piano di emergenza e prove di evacuazione:
          <strong>${necessario ? 'NECESSARI' : 'Non necessari'}</strong>
          <span class="c20-pe-ovr">${_segHtml([
            { label: 'Necessari', pressed: necessario, onclick: `App.onCap20PEOvr('${fieldId}',true)` },
            { label: 'Non necessari', pressed: !necessario, onclick: `App.onCap20PEOvr('${fieldId}',false)` }], { sm: true, label: 'Esito piano di emergenza (modificabile)' })}</span>
        </div>
      </div>

      ${_c20Open(`Livello di rischio ai fini della formazione antincendio`)}
        <div class="c20-lf-groups">
          ${[1,2,3].map(l => {
            const on = (d.livelli_formazione || [String(lf)]).map(String).includes(String(l));
            return `<div class="p-row">
              <div class="p-row__text">Livello ${l}<span class="p-row__note">Se più gruppi hanno lo stesso livello si stampa una riga sola; con livelli diversi, una riga per livello</span></div>
              <div class="p-row__control">${_segHtml([
                { label: 'Presente', pressed: on, onclick: `App.onCap20LF('${fieldId}',${l},true)` },
                { label: 'No', pressed: !on, onclick: `App.onCap20LF('${fieldId}',${l},false)` }], { sm: true, label: 'Livello ' + l })}</div>
            </div>
            <div class="c20-field-row">
              <label class="c20-field-lbl">Gruppi LIVELLO ${l}:</label>
              <input class="c20-input" value="${escAttr(d['gruppi_livello_'+l]||'')}" placeholder="es. Autoriparatori, Addetti magazzino"
                oninput="App.onCap20Global('${fieldId}','gruppi_livello_${l}',this.value)">
            </div>`; }).join('')}
        </div>
      </div>

      ${_c20Open(`Idoneità tecnica degli addetti al servizio antincendio`)}
        <div class="c20-idon-row">${_segHtml([
          { label: 'Necessaria', pressed: idon === 'necessaria', onclick: `App.onCap20Idon('${fieldId}','necessaria',this)` },
          { label: 'Non necessaria', pressed: idon !== 'necessaria', onclick: `App.onCap20Idon('${fieldId}','non_necessaria',this)` }],
          { label: 'Idoneità tecnica' })}</div>
      </div>

      ${_c20Open(`Cantieri`)}
        <div class="c20-field-row">
          <label class="c20-field-lbl">Sono presenti cantieri temporanei o mobili?</label>
          ${_segHtml([{ label: 'Sì', pressed: !!(d.has_cantieri), onclick: `App.onCap20Global('${fieldId}','has_cantieri',true)` }, { label: 'No', pressed: !!(!d.has_cantieri), onclick: `App.onCap20Global('${fieldId}','has_cantieri',false)` }], { sm: true })}
        </div>
      </div>
    </div>`;
    return html;
  }

  function initCap20Editor(fieldId, data) {
    if (!state.formValues[fieldId]) {
      const d = data || {};
      const defaultArea = {
        numero:1, locale:'', descrizione:'', gruppi_omogenei:'', cpi:false,
        dpr_rientra:'non_rientra', dpr_attivita:'',
        a_mat:  [false,false,false,false,false,false,false,false,''],
        a_sost: [false,false,false,false,false,false,false,false,false,false,false,''],
        a_sorg: [false,false,false,false,false,false,false,false,''],
        b: [false,false,false,false,false,false],
        num_lavoratori:0, num_altri:0,
        c_tip: [false,false,false,false,false,false],
        d: [false,false],
        e1:[false,false,false,false,false,false],
        e2:[false,false,false,false,false,false,false,false,false],
        e3:[false,false,false,false,false],
        e4:[false,false,false], e5:[false,false],
        classificazione:{c1:false,c2:false,c3:false,c4:false,c5:false,c6:false,c7:false,
          v1:false,v2:false,v3:false,v4:false,v5:false,v6:false,v7:false,livello:'Basso'},
      };
      state.formValues[fieldId] = {
        aree: (d.aree && d.aree.length > 0)
          ? d.aree.map(a => ({...defaultArea, ...a,
              classificazione: {...defaultArea.classificazione, ...(a.classificazione||{})}}))
          : [defaultArea],
        piano_emergenza: {c1:false, c2:false, c3:false, necessario:false, ...(d.piano_emergenza||{})},
        livello_formazione: d.livello_formazione || '1',
        livelli_formazione: (Array.isArray(d.livelli_formazione) && d.livelli_formazione.length) ? d.livelli_formazione.map(String) : [String(d.livello_formazione || '1')],
        gruppi_livello_1: d.gruppi_livello_1 || '',
        gruppi_livello_2: d.gruppi_livello_2 || '',
        gruppi_livello_3: d.gruppi_livello_3 || '',
        idoneita_tecnica: d.idoneita_tecnica || 'non_necessaria',
        has_cantieri: d.has_cantieri || false,
        strategia: d.strategia || {},
      };
    }
  }


  function _updateCap20(fieldId) {
    const wrapper = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (!wrapper) return;
    const newHtml = buildCap20Editor(fieldId, state.formValues[fieldId]);
    const editorEl = wrapper.querySelector('.c20-editor');
    if (editorEl) editorEl.outerHTML = newHtml;
    // scroll preservation is not needed here
  }

  function onCap20Field(fieldId, aIdx, key, value) {
    state.formValues[fieldId].aree[aIdx][key] = value;
    if (key === 'cpi' || key === 'dpr_rientra') { _refreshCap20Btns(fieldId, aIdx, key, value); _c20SyncC1(fieldId, aIdx); }
    if (key === 'num_lavoratori' || key === 'num_altri') {
      // Auto-update piano emergenza c1
      const total = state.formValues[fieldId].aree.reduce((s,a)=>s+(a.num_lavoratori||0),0);
      state.formValues[fieldId].piano_emergenza.c1 = total >= 10;
      _refreshCap20PE(fieldId);
    }
    saveChapterDraft();
  }

  function onCap20Sn(fieldId, aIdx, section, idx, value) {
    const area = state.formValues[fieldId].aree[aIdx];
    if (section === 'cl_c') {
      area.classificazione[`c${idx+1}`] = value;
      _autoCalcLivello(fieldId, aIdx);
    } else if (section === 'cl_v') {
      area.classificazione[`v${idx+1}`] = value;
      _autoCalcLivello(fieldId, aIdx);
    } else {
      if (!area[section]) area[section] = [];
      area[section][idx] = value;
    }
    // Aggiorna il selettore: i bottoni non hanno id → si trovano dall'onclick e si imposta aria-pressed
    // (bug 2026-10-09: prima si cercava un id inesistente e il click non evidenziava nulla).
    const siSel = `[onclick="App.onCap20Sn('${fieldId}',${aIdx},'${section}',${idx},true)"]`;
    const anchor = document.querySelector(siSel);
    const grp = anchor ? anchor.closest('.p-seg') : null;
    if (grp) _segSet(grp, value === true ? 0 : (value === false ? 1 : -1));
    // Update livello display if classification changed
    if (section === 'cl_c' || section === 'cl_v') _refreshLivelloDisplay(fieldId, aIdx);
    saveChapterDraft();
  }

  function _autoCalcLivello(fieldId, aIdx) {
    const cl = state.formValues[fieldId].aree[aIdx].classificazione;
    // Se il tecnico ha scelto il livello a mano, NON lo sovrascriviamo col calcolo.
    if (cl._livello_manuale) return;
    const nonBasso = ['c1','c2','c3','c4','c5','c6','c7','v1','v2','v3','v4','v5','v6','v7']
      .some(k => cl[k]);
    cl.livello = nonBasso ? 'Non Basso' : 'Basso';
  }

  function _refreshLivelloDisplay(fieldId, aIdx) {
    const livello = state.formValues[fieldId].aree[aIdx].classificazione.livello || 'Basso';
    // Aggiorna i due bottoni BASSO / NON BASSO del selettore livello.
    const btn = document.querySelector(`[onclick="App.onCap20Livello('${fieldId}',${aIdx},'Basso')"]`);
    const grp = btn ? btn.closest('.p-seg') : null;
    if (grp) _segSet(grp, livello === 'Basso' ? 0 : 1);
    const box = document.getElementById(`c20-strat-${fieldId}-${aIdx}`);
    if (box) {
      const a = state.formValues[fieldId].aree[aIdx];
      box.outerHTML = _c20StrategiaAreaHtml(fieldId, aIdx, livello, a.numero || (aIdx + 1));
    }
  }

  function onCap20Livello(fieldId, aIdx, livello) {
    const cl = state.formValues[fieldId].aree[aIdx].classificazione;
    cl.livello = livello;
    cl._livello_manuale = true;   // scelta esplicita del tecnico → vince sul calcolo
    _refreshLivelloDisplay(fieldId, aIdx);
    saveChapterDraft();
  }

  function onCap20ArrText(fieldId, aIdx, section, idx, value) {
    const area = state.formValues[fieldId].aree[aIdx];
    if (!area[section]) area[section] = [];
    area[section][idx] = value;
  }

  function _refreshCap20Btns(fieldId, aIdx, key, value) {
    // I bottoni (cpi / dpr_rientra) non hanno id → si trovano dall'onclick esatto e si imposta aria-pressed.
    const lit = (value === true) ? 'true'
      : (value === false) ? 'false' : `'${value}'`;
    const sel = `[onclick="App.onCap20Field('${fieldId}',${aIdx},'${key}',${lit})"]`;
    const btn = document.querySelector(sel);
    const grp = btn ? btn.closest('.p-seg') : null;
    if (grp) {
      grp.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    }
  }

  function _refreshCap20PE(fieldId) {
    const pe = state.formValues[fieldId].piano_emergenza;
    if (!pe.manuale) pe.necessario = !!(pe.c1 || pe.c2 || pe.c3);
    const resultEl = document.querySelector('.c20-pe-result strong');
    if (resultEl) resultEl.textContent = pe.necessario ? 'Necessari' : 'Non necessari';
    const ov = document.querySelector(`[onclick*="onCap20PEOvr('${fieldId}',true)"]`);
    if (ov) _segSet(ov.closest('.p-seg'), pe.necessario ? 0 : 1);
    ['c1','c2','c3'].forEach(k => {
      const si = document.querySelector(`[onclick*="onCap20PE('${fieldId}','${k}',true)"]`);
      const no = document.querySelector(`[onclick*="onCap20PE('${fieldId}','${k}',false)"]`);
      _segSet((si || no)?.closest('.p-seg'), pe[k] ? 0 : 1);
    });
  }

  function onCap20PE(fieldId, key, value) {
    state.formValues[fieldId].piano_emergenza[key] = value;
    state.formValues[fieldId].piano_emergenza.manuale = false;   // cambiando un criterio torna il calcolo
    state.formValues[fieldId].piano_emergenza.necessario =
      ['c1','c2','c3'].some(k => state.formValues[fieldId].piano_emergenza[k]);
    _refreshCap20PE(fieldId);
    saveChapterDraft();
  }
  function onCap20PEOvr(fieldId, necessario) {
    const pe = state.formValues[fieldId].piano_emergenza;
    pe.necessario = !!necessario; pe.manuale = true;
    _refreshCap20PE(fieldId);
    saveChapterDraft();
  }

  function onCap20LF(fieldId, livello, presente) {
    const d = state.formValues[fieldId];
    let lst = (Array.isArray(d.livelli_formazione) ? d.livelli_formazione : [String(d.livello_formazione || '1')]).map(String);
    const l = String(livello);
    lst = lst.filter(x => x !== l);
    if (presente) lst.push(l);
    if (!lst.length) lst = [l];                    // almeno un livello
    lst = [...new Set(lst)].sort();
    d.livelli_formazione = lst;
    d.livello_formazione = lst[lst.length - 1];    // compatibilità: il più alto
    saveChapterDraft();
    _updateCap20(fieldId);
  }

  function onCap20Idon(fieldId, valore, btn) {
    state.formValues[fieldId].idoneita_tecnica = valore;
    const grp = btn && btn.closest('.p-seg');
    if (grp) grp.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    saveChapterDraft();
  }

  // «Area soggetta a CPI» (o DPR 151 «Rientra») → nella classificazione compare in automatico
  // «L'azienda rientra in quelle elencate nel DPR 151/2011» (riga c1) e il livello si ricalcola.
  function _c20SyncC1(fieldId, aIdx) {
    const a = state.formValues[fieldId].aree[aIdx];
    const cl = a.classificazione || (a.classificazione = {});
    const dovuto = !!(a.cpi || a.dpr_rientra === 'rientra');
    if (dovuto && !cl.c1) { cl.c1 = true; cl._c1_auto = true; }
    else if (!dovuto && cl.c1 && cl._c1_auto) { cl.c1 = false; cl._c1_auto = false; }
    else return false;
    _autoCalcLivello(fieldId, aIdx);
    const anchor = document.querySelector(`[onclick="App.onCap20Sn('${fieldId}',${aIdx},'cl_c',0,true)"]`);
    const grp = anchor ? anchor.closest('.p-seg') : null;
    if (grp) _segSet(grp, cl.c1 ? 0 : 1);
    _refreshLivelloDisplay(fieldId, aIdx);
    return true;
  }

  function onCap20Global(fieldId, key, value) {
    state.formValues[fieldId][key] = value;
    if (key === 'idoneita_tecnica') {
      _segSet(document.querySelector(`#c20-${fieldId} .c20-idon-row .p-seg`), value === 'necessaria' ? 0 : 1);
    }
    if (key === 'has_cantieri') {
      const si = document.querySelector(`[onclick*="onCap20Global('${fieldId}','has_cantieri',true)"]`);
      const no = document.querySelector(`[onclick*="onCap20Global('${fieldId}','has_cantieri',false)"]`);
      _segSet((si || no)?.closest('.p-seg'), value ? 0 : 1);
    }
  }

  /* ── DPR 151 searchable picker ─────────────────────────────────────── */
  function onCap20DprSearch(fieldId, aIdx, query) {
    state.formValues[fieldId].aree[aIdx].dpr_attivita = query;
    const ddId = `c20-dpr-dd-${fieldId}-${aIdx}`;
    const dd = document.getElementById(ddId);
    if (!dd) return;
    const q = query.trim().toLowerCase();
    if (!q) { dd.style.display = 'none'; return; }
    const matches = DPR151_ATTIVITA.filter(a =>
      String(a.n).includes(q) || a.t.toLowerCase().includes(q)
    ).slice(0, 15);
    if (!matches.length) { dd.style.display = 'none'; return; }
    dd.innerHTML = matches.map(a =>
      `<div class="c20-dpr-item" onmousedown="App.onCap20DprSelect('${fieldId}',${aIdx},${a.n},'${escJs(String(a.n)+' — '+a.t)}')">${escHtml(a.n + ' — ' + a.t.substring(0,100))}</div>`
    ).join('');
    dd.style.display = 'block';
  }

  function onCap20DprSelect(fieldId, aIdx, n, fullText) {
    state.formValues[fieldId].aree[aIdx].dpr_attivita = fullText;
    const inp = document.getElementById(`c20-dpr-search-${fieldId}-${aIdx}`);
    if (inp) inp.value = fullText;
    const dd = document.getElementById(`c20-dpr-dd-${fieldId}-${aIdx}`);
    if (dd) dd.style.display = 'none';
  }

  function onCap20DprBlur(fieldId, aIdx) {
    setTimeout(() => {
      const dd = document.getElementById(`c20-dpr-dd-${fieldId}-${aIdx}`);
      if (dd) dd.style.display = 'none';
    }, 200);
  }

  /* ══════════════════════════════════════════════════════════════════════
     CAP 6 — MMC (Movimentazione Manuale dei Carichi)
     ══════════════════════════════════════════════════════════════════════ */

  function initCap6Editor(fieldId, data) {
    // Nuovo modello Ed. 2.0: per ogni gruppo omogeneo il tecnico sceglie le
    // movimentazioni-tipo (dal catalogo MMC) e le varianti demografiche.
    // Lista gruppi SEMPRE dal JSON vivo (self-healing); le movimentazioni scelte
    // dal tecnico si conservano per nome gruppo. Evita il falso "Nessun gruppo".
    // VALUTAZIONE MISTA: l'editor a modelli mostra SOLO i gruppi a valutazione
    // 'template' (quelli 'approfondita' hanno le schede libere, non il catalogo).
    const gruppi = _mergeGruppiFromJson(data, 'movimentazioni', 'mmc', 'mmc',
      g => _cap6ModoGruppo(g && g.nome) !== 'libera');
    state.formValues[fieldId] = { gruppi };
    // Catalogo MMC dal backend (movimentazioni + varianti). Caricato una sola
    // volta; se torna vuoto (errore transitorio) si ritenta alla prossima apertura.
    if (!Array.isArray(state.mmcCatalog) || !state.mmcCatalog.length) {
      state.mmcCatalog = [];
      call('get_mmc_catalog').then(cat => {
        state.mmcCatalog = Array.isArray(cat) ? cat : [];
        _c6Rerender(fieldId);
      }).catch(() => { state.mmcCatalog = []; _c6Rerender(fieldId); });
    }
  }

  function _c6Rerender(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (!outer) return;
    // IMPORTANTE: ri-monta ANCHE il box delle schede native, altrimenti un
    // rerender (catalogo MMC caricato in async, toggle varianti) cancella le
    // schede di calcolo e la maschera resta "vuota" finché non si riesce.
    outer.innerHTML = buildCap6Editor(fieldId, state.formValues[fieldId])
      + `<div id="cap6-native-${fieldId}" class="cap6-native"><div class="cap14-note">Caricamento schede di calcolo…</div></div>`;
    // Se le schede sono già in memoria, ridisegna da lì (preserva modifiche non
    // ancora salvate); altrimenti ricarica dal backend.
    if (Array.isArray(state.cap6Schede)) setTimeout(() => _renderCap6Native(fieldId), 0);
    else setTimeout(() => _loadCap6Native(fieldId), 0);
  }

  // Nomi dei gruppi omogenei realmente presenti nel JSON (ciclo_lavoro).
  // Usato ovunque un record debba RIFERIRE un gruppo esistente (Cap6/7/10).
  function _availableGroupNames() {
    return (state.jsonRaw?.ciclo_lavoro?.gruppi || [])
      .map(g => g.nome)
      .filter(Boolean);
  }

  // ── Riconciliazione gruppi omogenei Cap6/Cap7 (SELF-HEALING) ───────────────
  // La lista dei gruppi omogenei è SEMPRE quella del JSON vivo del cliente
  // (`ciclo_lavoro.gruppi`): il prefill/la bozza salvata forniscono soltanto le
  // SCELTE del tecnico (movimentazioni Cap6 / schede Cap7), riportate sul gruppo
  // corrispondente per NOME. Così, se il JSON ha gruppi, l'editor li mostra
  // SEMPRE — anche con bozze vecchie, JSON re-importati o numero gruppi cambiato
  // (prima la lista veniva "congelata" nel prefill e non si riallineava mai,
  // facendo comparire a torto "Nessun gruppo omogeneo nel JSON").
  //   selKey  = 'movimentazioni' (Cap6) | 'schede' (Cap7)
  //   flagKey = 'mmc' (Cap6) | 'mr' (Cap7)   riskFlag = campo in g.rischi
  function _mergeGruppiFromJson(data, selKey, flagKey, riskFlag, keepFn) {
    const keep = (typeof keepFn === 'function') ? keepFn : (() => true);
    const jsonGruppi = (state.jsonRaw?.ciclo_lavoro?.gruppi || []);
    const saved = (data && Array.isArray(data.gruppi)) ? data.gruppi : [];
    // Nessun gruppo nel JSON (o JSON non ancora caricato): usa la bozza com'è.
    if (!jsonGruppi.length) return saved.filter(g => keep(g));
    const byName = {};
    saved.forEach(g => { if (g && g.nome != null) byName[String(g.nome)] = g; });
    const out = jsonGruppi.map((g, i) => {
      const nome = g.nome || `Gruppo ${i + 1}`;
      if (!keep({ nome })) return null;   // numero resta quello del JSON (i + 1)
      const prev = byName[String(nome)];
      const sel = (prev && Array.isArray(prev[selKey])) ? prev[selKey] : [];
      const rec = { numero: i + 1, nome,
                    [flagKey]: !!(g.rischi && g.rischi[riskFlag]) };
      rec[selKey] = sel;
      return rec;
    }).filter(Boolean);
    // Gruppi con il rischio pertinente per primi (stabile), come il backend.
    out.sort((a, b) => (a[flagKey] ? 0 : 1) - (b[flagKey] ? 0 : 1) || a.numero - b.numero);
    return out;
  }

  // Costruisce un menu a tendina dei gruppi disponibili (o un input testo di
  // fallback se il JSON non ha gruppi). `onChangeAttr` è il codice JS per onchange.

  // Etichetta breve della variante demografica (sesso + fascia d'età).
  function _c6VarLabel(v) {
    const eta = (v.eta || '').replace(/\s+/g, ' ').trim();
    return `${v.sesso || ''}${eta ? ' ' + eta : ''}`.trim() || (v.label || v.key);
  }

  // ── Info dal JSON del tecnico esterno (Cap6/Cap7) ──────────────────────────
  // Mostrano al tecnico interno TUTTO ciò che il tecnico esterno ha scritto sul
  // gruppo omogeneo (mansione, descrizione attività, addetti, attrezzature) e le
  // valutazioni specifiche di MMC/movimenti ripetitivi, così può scegliere le
  // schede giuste con cognizione di causa. Dati letti da `state.jsonRaw`.
  function _normNome(s) { return String(s == null ? '' : s).trim().toLowerCase(); }

  // Gruppo grezzo del ciclo_lavoro per nome (match tollerante a spazi/maiuscole).
  function _gruppoRawByName(nome) {
    const gs = (state.jsonRaw && state.jsonRaw.ciclo_lavoro && state.jsonRaw.ciclo_lavoro.gruppi) || [];
    return gs.find(g => _normNome(g.nome) === _normNome(nome)) || null;
  }

  function _demoChips(cat) {
    if (!cat) return [];
    const out = [];
    if (cat.uomini) out.push('Uomini');
    if (cat.donne) out.push('Donne');
    if (cat.minori || cat.minorenni) out.push('Minori');
    if (cat.stranieri) out.push('Stranieri');
    if (cat.disabili) out.push('Disabili');
    return out;
  }

  function _fasciaEtaLabel(v) {
    const m = { '20_45': '20–45 anni', 'meno_20': 'meno di 20 anni',
                'oltre_45': 'oltre 45 anni', 'over_45': 'oltre 45 anni',
                'under_20': 'meno di 20 anni' };
    const k = String(v == null ? '' : v).trim();
    return m[k] || k.replace(/_/g, ' ');
  }
  function _genereLabel(v) {
    const m = { 'M': 'Uomini', 'F': 'Donne', 'MF': 'Uomini e donne', 'FM': 'Uomini e donne' };
    const k = String(v == null ? '' : v).trim().toUpperCase();
    return m[k] || String(v == null ? '' : v);
  }
  function _attrNomi(raw) {
    return ((raw && raw.attrezzature) || [])
      .map(a => (typeof a === 'string' ? a : (a && a.nome) || '')).filter(Boolean);
  }

  // Carichi movimentati valutati dal tecnico esterno (varie strutture JSON:
  // mmc.valutazioni dict-per-id o lista, mmc.schede lista).
  function _mmcEntries() {
    const m = (state.jsonRaw && state.jsonRaw.mmc) || {};
    const out = [];
    const fromVal = v => v && out.push({
      descr: v.denominazione_carico || v.descrizione || '',
      peso: v.peso_kg, sesso: v.genere || v.sesso,
      eta: v.fascia_eta || v.eta, distanza: v.distanza_trasporto,
      gruppo: v.gruppo || '' });
    const val = m.valutazioni;
    if (Array.isArray(val)) val.forEach(fromVal);
    else if (val && typeof val === 'object') Object.values(val).forEach(fromVal);
    if (Array.isArray(m.schede)) m.schede.forEach(fromVal);
    if (Array.isArray(m.valutazioni_lista)) m.valutazioni_lista.forEach(fromVal);
    return out;
  }

  // Movimenti ripetitivi valutati dal tecnico esterno.
  function _mrEntries() {
    const m = (state.jsonRaw && state.jsonRaw.movimenti_ripetitivi) || {};
    const out = [];
    const push = v => v && out.push({
      fase: v.fase_lavoro || v.fase || '',
      frequenza: v.frequenza, forza: v.forza,
      spalla: v.postura_spalla, gomito: v.postura_gomito,
      polso: v.postura_polso, mano: v.postura_mano_dito,
      durata: v.durata_ore, gruppo: v.gruppo || '' });
    const val = m.valutazioni;
    if (Array.isArray(val)) val.forEach(push);
    else if (val && typeof val === 'object') Object.values(val).forEach(push);
    if (Array.isArray(m.valutazioni_lista)) m.valutazioni_lista.forEach(push);
    return out;
  }

  // Voci pertinenti a un gruppo: quelle marcate col suo nome + quelle senza
  // gruppo (il tecnico esterno spesso non le associa) come riferimento comune.
  function _entriesForGruppo(entries, nome) {
    const mine = entries.filter(e => _normNome(e.gruppo) === _normNome(nome) && _normNome(e.gruppo));
    const shared = entries.filter(e => !_normNome(e.gruppo));
    return mine.concat(shared);
  }

  function _infoTag(txt) { return txt ? `<span class="c6-tag">${escHtml(String(txt))}</span>` : ''; }

  // Pannello info comune (descrizione, addetti, attrezzature, rischio).
  function _gruppoInfoHead(raw, riskLabel, hasRisk) {
    const descr = ((raw && raw.descrizione) || '').trim();
    const demo = _demoChips(raw && raw.categorie_lavoratori);
    const attr = _attrNomi(raw);
    return `
      ${descr ? `<div class="c6-info-descr">${escHtml(descr)}</div>` : ''}
      <div class="c6-info-chips">
        ${hasRisk ? `<span class="c6-chip c6-chip-risk">${escHtml(riskLabel)}</span>` : ''}
        ${demo.map(d => `<span class="c6-chip">${escHtml(d)}</span>`).join('')}
      </div>
      ${attr.length ? `<div class="c6-info-kv"><span class="c6-info-k">Attrezzature</span>
        <span class="c6-info-v">${escHtml(attr.join(', '))}</span></div>` : ''}`;
  }

  function _c6InfoPanel(g) {
    const raw = _gruppoRawByName(g.nome) || {};
    const evals = _entriesForGruppo(_mmcEntries(), g.nome);
    const hasRisk = !!(raw.rischi && raw.rischi.mmc) || !!g.mmc;
    const evalHtml = evals.length ? `
      <div class="c6-info-sec">
        <div class="c6-info-sec-t">${ic('grid', 13)} Carichi valutati dal tecnico esterno</div>
        <ul class="c6-eval-list">${evals.map(e => `<li>
          <span class="c6-eval-main">${escHtml(e.descr || 'Movimentazione carichi')}</span>
          <span class="c6-eval-tags">
            ${_infoTag(e.peso != null && e.peso !== '' ? `${e.peso} kg` : '')}
            ${_infoTag(e.sesso ? _genereLabel(e.sesso) : '')}
            ${_infoTag(e.eta ? _fasciaEtaLabel(e.eta) : '')}
            ${_infoTag(e.distanza != null && e.distanza !== '' ? `trasporto ${e.distanza} m` : '')}
          </span></li>`).join('')}</ul>
      </div>` : `<div class="c6-info-none">Il tecnico esterno non ha dettagliato i carichi per questo gruppo. Scegli le schede in base alla descrizione dell'attività.</div>`;
    return `<div class="c6-info">${_gruppoInfoHead(raw, 'Rischio MMC segnalato', hasRisk)}${evalHtml}</div>`;
  }

  function _c7InfoPanel(g) {
    const raw = _gruppoRawByName(g.nome) || {};
    const evals = _entriesForGruppo(_mrEntries(), g.nome);
    const hasRisk = !!(raw.rischi && raw.rischi.movimenti_ripetitivi) || !!g.mr;
    const evalHtml = evals.length ? `
      <div class="c6-info-sec">
        <div class="c6-info-sec-t">${ic('bar_chart', 13)} Movimenti ripetitivi valutati dal tecnico esterno</div>
        <ul class="c6-eval-list">${evals.map(e => `<li>
          <span class="c6-eval-main">${escHtml(e.fase || 'Attività ripetitiva')}</span>
          <span class="c6-eval-tags">
            ${_infoTag(e.frequenza ? `frequenza: ${e.frequenza}` : '')}
            ${_infoTag(e.forza ? `forza: ${e.forza}` : '')}
            ${_infoTag(e.spalla ? `spalla: ${e.spalla}` : '')}
            ${_infoTag(e.gomito ? `gomito: ${e.gomito}` : '')}
            ${_infoTag(e.polso ? `polso: ${e.polso}` : '')}
            ${_infoTag(e.mano ? `mano/dita: ${e.mano}` : '')}
            ${_infoTag(e.durata != null && e.durata !== '' ? `durata: ${e.durata} h` : '')}
          </span></li>`).join('')}</ul>
      </div>` : `<div class="c6-info-none">Il tecnico esterno non ha dettagliato le fasi ripetitive per questo gruppo. Scegli le schede in base alla descrizione dell'attività.</div>`;
    return `<div class="c6-info">${_gruppoInfoHead(raw, 'Rischio movimenti ripetitivi segnalato', hasRisk)}${evalHtml}</div>`;
  }

  /* Modalità di valutazione MMC di UN gruppo: 'template' | 'libera' | null.
     Legame per NOME gruppo via valutazioni_gruppi; modalita_gruppi ha come chiave
     il nome OPPURE l'id del gruppo (l'id si risolve tramite valutazioni_gruppi). */
  // Gruppi per cui il back-office ha premuto «Seleziona template» (solo Cap6/mmc).
  function _cap6Override() {
    const v = state.currentClient && state.currentClient.cap6_template_gruppi;
    return Array.isArray(v) ? v : [];
  }
  function _cap6ModoGruppo(nome, root) {
    if ((!root || root === 'mmc') && _cap6Override().includes(nome)) return 'template';
    const mmc = (state.jsonRaw && state.jsonRaw[root || 'mmc']) || {};
    const norm = t => {
      t = String(t || '').trim().toLowerCase();
      if (t === 'template') return 'template';
      return ['approfondita', 'libera', 'completa', 'approfondito'].includes(t) ? 'libera' : null;
    };
    const id2nome = {};
    let found = null;
    (mmc.valutazioni_gruppi || []).forEach(vg => {
      if (!vg) return;
      if (vg.gruppo_id && vg.gruppo_nome) id2nome[vg.gruppo_id] = vg.gruppo_nome;
      if (vg.gruppo_nome === nome) { const n = norm(vg.tipo_valutazione); if (n) found = n; }
    });
    if (!found && mmc.modalita_gruppi && typeof mmc.modalita_gruppi === 'object') {
      for (const [k, v] of Object.entries(mmc.modalita_gruppi)) {
        if ((id2nome[k] || k) === nome) { const n = norm(v); if (n) { found = n; break; } }
      }
    }
    return found;
  }

  /* Approccio MMC del JSON (speculare al backend _cap6_modalita):
     'template' | 'approfondita' (valutazione libera) | 'misto' | 'vuoto'. */
  function _cap6Modalita() {
    const mmc = (state.jsonRaw && state.jsonRaw.mmc) || {};
    const vals = new Set();
    const modal = mmc.modalita_gruppi;
    if (modal && typeof modal === 'object') {
      Object.values(modal).forEach(v => vals.add(String(v).trim().toLowerCase()));
    }
    (mmc.valutazioni_gruppi || []).forEach(vg => {
      const t = String((vg && vg.tipo_valutazione) || '').trim().toLowerCase();
      if (t) vals.add(t);
    });
    const ov = _cap6Override();
    let hasSchede = Array.isArray(mmc.schede) && mmc.schede.length > 0;
    let hasTemplate = vals.has('template');
    let hasAppro = ['approfondita', 'libera', 'completa', 'approfondito'].some(k => vals.has(k)) || hasSchede;
    if (ov.length) {
      // gruppi forzati a template: non contano più come valutazione libera
      hasTemplate = true;
      const liberi = (mmc.valutazioni_gruppi || []).filter(vg => vg && vg.gruppo_nome && !ov.includes(vg.gruppo_nome)
        && ['approfondita', 'libera', 'completa', 'approfondito'].includes(String(vg.tipo_valutazione || '').trim().toLowerCase()));
      hasSchede = (mmc.schede || []).some(sc => {
        const m = (sc && sc.mansioni) || [];
        return !(m.length && m.every(x => ov.includes(x)));
      });
      hasAppro = liberi.length > 0 || hasSchede;
    }
    if (hasTemplate && hasAppro) return 'misto';
    if (hasTemplate) return 'template';
    if (hasAppro) return 'approfondita';
    if (Array.isArray(mmc.gruppi_selezionati) && mmc.gruppi_selezionati.length) return 'template';
    return 'vuoto';
  }

  // Banner "approccio" a tendina: 2 righe di riassunto SEMPRE visibili + una
  // spiegazione approfondita (per un tecnico nuovo) dentro un <details>.
  function _apprBanner(cls, badge, summary, moreHtml) {
    const tone = ({ template: 'info', libera: 'success', misto: 'warning', vuoto: 'warning' })[cls] || 'info';
    const titolo = String(badge || '').trim();
    const t = titolo ? titolo.charAt(0).toUpperCase() + titolo.slice(1).toLowerCase() + '.' : '';
    return `<details class="appr-box">
      <summary class="appr-head">${_alertH(tone, t, summary, `<span class="appr-caret" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>`)}</summary>
      <div class="appr-more">${moreHtml}</div>
    </details>`;
  }

  function _cap6Banner(mod) {
    if (mod === 'approfondita') {
      return _apprBanner('libera', 'Valutazione libera',
        'Il tecnico esterno ha svolto la valutazione completa <b>a mano</b>: i dati sono già nel file. Le schede di calcolo qui sotto sono precompilate con quei dati.',
        `<p><b>Cosa significa.</b> Per la movimentazione manuale dei carichi, il tecnico che ha fatto il sopralluogo ha misurato i carichi reali (peso, altezze, distanze, frequenza dei gesti, durata del turno) e li ha inseriti nel file del cliente.</p>
         <p><b>Cosa devi fare tu.</b> Controlla le schede di calcolo qui sotto: alcuni fattori sono già impostati dai dati del tecnico, altri (altezza delle mani, angolo di torsione, giudizio sulla presa…) il software non può ricavarli dal file e partono da un valore di default — correggili dove serve. L'indice di sollevamento (NIOSH) e l'esito del trasporto si aggiornano dal vivo.</p>
         <p><b>Cosa succede in automatico.</b> In fase di esportazione le schede vengono disegnate in modo nativo dentro il Word del DVR, senza aprire Excel.</p>`);
    }
    if (mod === 'template') {
      return _apprBanner('template', 'Valutazione a modelli',
        'Il tecnico esterno ha indicato <b>attività standard</b>: scegli qui sotto i modelli di movimentazione corrispondenti. I calcoli sono già pronti nei modelli.',
        `<p><b>Cosa significa.</b> Il tecnico del sopralluogo non ha misurato ogni singolo gesto, ma ha indicato il <i>tipo</i> di attività svolta (es. «sollevamento scatole», «trasporto sacchi»).</p>
         <p><b>Cosa devi fare tu.</b> Apri ogni gruppo omogeneo e seleziona, dal catalogo, i modelli che corrispondono alle attività reali del cliente. Ogni modello contiene già un foglio di calcolo validato (NIOSH per il sollevamento, massa cumulativa per il trasporto). Puoi scegliere più modelli per lo stesso gruppo.</p>
         <p><b>Cosa succede in automatico.</b> In esportazione il software legge i valori dal modello e disegna le schede di calcolo direttamente nel Word, senza aprire Excel.</p>`);
    }
    if (mod === 'misto') {
      return _apprBanner('misto', 'Valutazione mista',
        'Alcuni gruppi a <b>modelli di catalogo</b>, altri a <b>valutazione libera</b>. Gestisci qui sotto i gruppi a modelli; gli altri sono già compilati.',
        `<p><b>Cosa significa.</b> Il tecnico esterno ha usato approcci diversi a seconda del gruppo omogeneo: per alcuni ha scelto modelli standard, per altri ha svolto la valutazione completa a mano.</p>
         <p><b>Cosa devi fare tu.</b> Usa la maschera di selezione qui sotto per i gruppi a modelli di catalogo; le schede dei gruppi a valutazione libera sono già compilate con i dati del tecnico (controllale).</p>
         <p><b>Cosa succede in automatico.</b> In esportazione tutte le schede vengono disegnate in modo nativo nel Word, senza Excel.</p>`);
    }
    return _apprBanner('vuoto', 'Nessun dato',
      'Il file non contiene dati di <b>movimentazione manuale dei carichi</b>: puoi comunque scegliere un <b>template</b> o aggiungere una <b>valutazione specifica</b>.',
      `<p>Il tecnico esterno non ha compilato la sezione sulla movimentazione manuale dei carichi. Se il rischio non è presente per questo cliente, il capitolo può restare senza schede di calcolo.</p>
       <p><b>Se il rischio c'è puoi comunque procedere da qui:</b> scegli i <b>template</b> per ogni gruppo omogeneo nell'elenco, oppure usa <b>«Aggiungi valutazione specifica»</b> in fondo per inserire tu i dati (peso, frequenza, durata, distanza…).</p>`);
  }

  function buildCap6Editor(fieldId, data) {
    const mod = _cap6Modalita();
    const banner = _cap6Banner(mod);

    // VALUTAZIONE LIBERA: la maschera di catalogo NON deve comparire. Le schede
    // di calcolo (box nativo qui sotto) sono costruite dai dati del tecnico.
    if (mod === 'approfondita') {
      return `<div class="c6-editor" id="c6-editor-${fieldId}">${banner}</div>`;
    }

    const ed = state.formValues[fieldId] || { gruppi: [] };
    const gruppi = ed.gruppi || [];
    const cat = state.mmcCatalog;

    if (!Array.isArray(cat)) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Caricamento catalogo movimentazioni…</div></div>`;
    }
    if (!cat.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Catalogo MMC non trovato nella cartella dei modelli (sottocartella <code>MMC/</code>). Controlla la cartella dei template.</div></div>`;
    }
    if (!gruppi.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Nessun gruppo omogeneo nel JSON del cliente: non è possibile assegnare le movimentazioni.</div></div>`;
    }

    const totSchede = gruppi.reduce((a, g) =>
      a + (g.movimentazioni || []).reduce((b, m) => b + (m.varianti || []).length, 0), 0);

    return `<div class="c6-editor" id="c6-editor-${fieldId}">
      ${banner}
      ${_alertH('info', 'Come si usa la sezione?', `Apri ogni <b>gruppo omogeneo</b>: sotto trovi le <b>informazioni scritte dal tecnico esterno</b> (mansione, attività, addetti e i carichi valutati) per aiutarti a scegliere. In base a queste, seleziona le <b>movimentazioni</b> svolte e, per ciascuna, le <b>varianti demografiche</b> (sesso ed età). Ogni variante genera una scheda di valutazione (n° <b>N-S</b>); ogni movimentazione un foglio di calcolo del trasporto (n° <b>N-T</b>).`)}
      ${gruppi.map((g, gi) => _buildC6Gruppo(fieldId, gi, g, cat)).join('')}
      <div class="c6-tot">Totale: <b>${totSchede}</b> scheda/e di valutazione selezionata/e</div>
    </div>`;
  }

  function _buildC6Gruppo(fieldId, gi, g, cat) {
    const movs = g.movimentazioni || [];
    const nSchede = movs.reduce((b, m) => b + (m.varianti || []).length, 0);
    const nMov = movs.filter(m => (m.varianti || []).length).length;
    // Si apre da solo SOLO il primo gruppo; poi vale ciò che l'utente apre/chiude
    // (lo stato si conserva anche quando la maschera si ridisegna).
    const open = (state.cap6OpenTop ? state.cap6OpenTop.has(g.nome) : gi === 0) ? ' open' : '';
    return `<details class="c6-gruppo"${open} data-nome="${escAttr(g.nome || '')}" ontoggle="App.c6TopToggle(this)">
      <summary class="c6-gruppo-hdr">
        <span class="c6-gruppo-tit"><b>Gruppo ${g.numero}</b> — ${escHtml(g.nome || '')}</span>
        <span class="c6-gruppo-badge${nSchede ? ' on' : ''}">${nMov} mov · ${nSchede} scheda/e</span>
      </summary>
      ${_cap6Override().includes(g.nome) ? `<div class="c6-ovr">
        <span>Per questo gruppo il tecnico esterno aveva fatto una <b>valutazione specifica</b>: qui si usano invece i modelli del catalogo.</span>
        <button type="button" class="c6n-group-tpl" onclick="App.cap6UsaTemplate('${fieldId}', 0, false, ['${escAttr(g.nome)}'])">Torna alla valutazione specifica</button></div>` : ''}
      <div class="c6-sec-wrap">
      ${_secOpen('blue', 'file_text', 'Informazioni del tecnico', 'Mansione, attività e carichi indicati nel sopralluogo')}
      ${_c6InfoPanel(g)}
      ${_secClose()}
      ${_secOpen('green', 'check', 'Movimentazioni svolte', 'Scegli le movimentazioni e le varianti (sesso · età)')}
      <div class="c6-mov-list">
        ${cat.map(m => _buildC6MovRow(fieldId, gi, g, m)).join('')}
      </div>
      ${_secClose()}
      </div>
    </details>`;
  }

  function _buildC6MovRow(fieldId, gi, g, m) {
    const sel = (g.movimentazioni || []).find(x => x.mov_key === m.key);
    const selVar = sel ? (sel.varianti || []) : [];
    const active = selVar.length > 0;
    const chips = (m.varianti || []).map(v => {
      const on = selVar.includes(v.key);
      return `<button type="button" class="c6-var-chip${on ? ' on' : ''}"
        onclick="App.onC6VarToggle('${fieldId}',${gi},'${escAttr(m.key)}','${escAttr(v.key)}')"
        title="${escAttr(v.label || '')}">${escHtml(_c6VarLabel(v))}</button>`;
    }).join('');
    return `<div class="c6-mov-row${active ? ' active' : ''}">
      <div class="c6-mov-name">${escHtml(m.nome)}</div>
      <div class="c6-mov-vars">${chips}</div>
    </div>`;
  }

  /* «Seleziona template» (gruppo con valutazione specifica) e ritorno. Per i gruppi
     scelti la valutazione specifica del tecnico NON viene usata: valgono i modelli
     del catalogo scelti nell'editor. Reversibile; salvato per cliente. */
  // Apertura di un gruppo nell'elenco SOPRA → si apre sotto la scheda di calcolo del
  // gruppo corrispondente e si chiudono le altre (accordion). Lo stato di ogni gruppo
  // aperto dall'utente si conserva anche se la maschera si ridisegna.
  function c6TopToggle(el) {
    state.cap6OpenTop = new Set([...document.querySelectorAll('details.c6-gruppo[data-nome]')]
      .filter(d => d.open).map(d => d.dataset.nome));
    if (!el.open) return;
    const nome = String(el.dataset.nome || '').trim();
    const calc = [...document.querySelectorAll('details.c6n-group[data-key]')];
    const hit = calc.find(d => {
      try { return JSON.parse(d.dataset.nomi || '[]').some(x => String(x).trim() === nome); }
      catch (e) { return false; }
    });
    if (!hit) return;
    calc.forEach(d => { d.open = (d === hit); });
    state.cap6OpenCalc = new Set([hit.dataset.key]);
  }
  function c6CalcToggle() {
    state.cap6OpenCalc = new Set([...document.querySelectorAll('details.c6n-group[data-key]')]
      .filter(d => d.open).map(d => d.dataset.key));
  }

  async function cap6UsaTemplate(fieldId, gi, on, nomiDiretti) {
    const c = state.currentClient;
    if (!c) return;
    const nomi = nomiDiretti || (state.cap6GroupMans || [])[gi] || [];
    if (!nomi.length) return;
    const cur = new Set(Array.isArray(c.cap6_template_gruppi) ? c.cap6_template_gruppi : []);
    nomi.forEach(n => on ? cur.add(n) : cur.delete(n));
    c.cap6_template_gruppi = [...cur];
    if (c.json_path) {
      try { await call('imposta_cap6_template_gruppo', c.json_path, nomi, !!on); } catch (e) {}
    }
    // ricostruisce l'elenco gruppi dell'editor (mantiene le scelte già fatte) e le schede libere
    initCap6Editor(fieldId, state.formValues[fieldId]);
    state.cap6Schede = null;
    _c6Rerender(fieldId);
    saveChapterDraft();
    toast(on ? 'Gruppo passato ai template: scegli i modelli qui sotto'
             : 'Ripristinata la valutazione specifica del tecnico', 'success', 3200);
  }

  function onC6VarToggle(fieldId, gi, movKey, varKey) {
    const ed = state.formValues[fieldId];
    if (!ed || !ed.gruppi || !ed.gruppi[gi]) return;
    const g = ed.gruppi[gi];
    if (!Array.isArray(g.movimentazioni)) g.movimentazioni = [];
    let mov = g.movimentazioni.find(m => m.mov_key === movKey);
    if (!mov) { mov = { mov_key: movKey, varianti: [] }; g.movimentazioni.push(mov); }
    const i = mov.varianti.indexOf(varKey);
    if (i >= 0) mov.varianti.splice(i, 1);
    else mov.varianti.push(varKey);
    // Movimentazione senza varianti → si rimuove (nessuna scheda/trasporto).
    if (!mov.varianti.length) {
      g.movimentazioni = g.movimentazioni.filter(m => m.mov_key !== movKey);
    }
    _c6Rerender(fieldId);
    saveChapterDraft();
  }

  /* ── Cap6 — Schede di calcolo NATIVE (NIOSH, senza Excel) ──────────────── */
  async function _loadCap6Native(fieldId) {
    const box = document.getElementById(`cap6-native-${fieldId}`);
    if (!box) return;
    const jp = state.currentClient?.json_path;
    if (!jp) { box.innerHTML = ''; return; }
    let r;
    try { r = await call('get_cap6_schede', jp); } catch (e) { r = null; }
    if (!r || !r.ok) { box.innerHTML = `<div class="cap14-note">${escHtml(r?.error || 'Schede non disponibili')}</div>`; return; }
    state.cap6Tables = r.tables || {};
    if (state.currentClient && Array.isArray(r.override_template)) state.currentClient.cap6_template_gruppi = r.override_template;
    state.cap6Schede = r.schede || [];
    _renderCap6Native(fieldId);
  }

  function _renderCap6Native(fieldId) {
    const box = document.getElementById(`cap6-native-${fieldId}`);
    if (!box) return;
    const schede = state.cap6Schede || [];
    if (!schede.length) {
      const mod = _cap6Modalita();
      if (mod === 'template' || mod === 'misto') {
        box.innerHTML = `<div class="p-h3 cap2-section-label">Schede di calcolo</div>
          <p class="cap14-note">Approccio <b>template</b>: le schede di calcolo vengono lette dai modelli del catalogo e <b>disegnate in modo nativo all'esportazione</b> (nessun Excel). Seleziona movimentazioni e varianti qui sopra.</p>${_cap6AddHtml(fieldId)}`;
      } else {
        box.innerHTML = `<div class="p-h3 cap2-section-label">Schede di calcolo</div>
          <p class="cap14-note">Nessuna valutazione specifica nel file del cliente. Scegli i template qui sopra oppure aggiungi una valutazione specifica.</p>${_cap6AddHtml(fieldId)}`;
      }
      return;
    }
    // Raggruppa le schede per GRUPPO OMOGENEO, conservando l'indice originale
    // (serve agli handler). Tutti i gruppi vengono mostrati, anche se è uno solo.
    // Le schede sono raggruppate per MOVIMENTAZIONE (come nel Word: più S + la T),
    // non per gruppo omogeneo; il gruppo compare nell'intestazione.
    const groups = [];
    const byKey = new Map();
    schede.forEach((s, i) => {
      const key = String(s.mov !== undefined && s.mov !== null ? s.mov : ('g:' + (s.gruppo || '')));
      let g = byKey.get(key);
      if (!g) {
        g = { nome: (s.gruppo || '').trim(), mov: s.mov, libera: s.origine === 'libera',
              gnum: s.gruppo_num || '', descr: s.descrizione || s.carico || '', items: [] };
        byKey.set(key, g); groups.push(g);
      }
      if (!g.descr) g.descr = s.descrizione || s.carico || '';
      g.items.push({ s, i });
    });
    // nomi dei gruppi di ogni blocco (per il pulsante «Seleziona template»)
    state.cap6GroupMans = groups.map(g => {
      const f = (g.items[0] && g.items[0].s) || {};
      return (Array.isArray(f.mansioni) && f.mansioni.length) ? f.mansioni : (g.nome ? [g.nome] : []);
    });
    // Aperto solo il PRIMO gruppo; quando si apre un gruppo nell'elenco sopra si apre
    // quello corrispondente (vedi c6TopToggle). Lo stato si conserva nei ridisegni.
    const groupsHtml = groups.map((g, gi) => {
      const key = g.nome || '—';
      const open = (state.cap6OpenCalc ? state.cap6OpenCalc.has(key) : gi === 0) ? ' open' : '';
      return `
      <details class="c6n-group c6n-group--acc"${open} data-key="${escAttr(key)}" data-nomi="${escAttr(JSON.stringify(state.cap6GroupMans[gi] || []))}" ontoggle="App.c6CalcToggle(this)">
        <summary class="c6n-group-hdr">
          <span class="c6n-group-tag">Movimentazione ${gi + 1}</span>
          <span class="c6n-group-nome">${escHtml(g.descr || 'Movimentazione')} <small style="opacity:.75">· ${g.gnum ? 'Gruppo ' + escHtml(String(g.gnum)) + ' — ' : ''}${escHtml(g.nome || '')}</small></span>
          <span class="c6n-group-badge">${g.items.length} scheda/e</span>
          <button type="button" class="c6n-group-tpl" title="Usa i modelli del catalogo al posto della valutazione specifica del tecnico"
            onclick="event.preventDefault();event.stopPropagation();App.cap6UsaTemplate('${fieldId}', ${gi}, true)">Seleziona template</button>
          <span class="c6n-group-caret" aria-hidden="true"></span>
        </summary>
        <div class="c6n-group-body">
          ${g.items.map(({ s, i }) => s.tipo === 'T' ? _cap6SchedaTHtml(s, i) : _cap6SchedaSHtml(s, i)).join('')}
          ${g.libera && typeof g.mov === 'number' ? `<div class="c6n-addrow">
            <b>Aggiungi una scheda S a questa movimentazione</b> (si aggancia alla stessa scheda T):
            <select id="c6add-sex-${g.mov}"><option value="M">Maschi</option><option value="F">Femmine</option></select>
            <select id="c6add-eta-${g.mov}"><option value="20-45">20–45 anni</option><option value="altro">Oltre 45 anni</option></select>
            ${_addRowH(`App.cap6AddS(${g.mov})`, 'Aggiungi scheda S')}
            <button type="button" class="btn btn-ghost btn-sm c6n-delmov" onclick="App.cap6DelMov(${g.mov})">Elimina movimentazione</button>
          </div>` : ''}
        </div>
      </details>`;
    }).join('');

    box.innerHTML = `<div class="p-h3 cap2-section-label">Schede di calcolo — MMC</div>
      ${groupsHtml}
      ${_cap6AddHtml(fieldId)}
      ${schede.some(x => x.origine === 'libera') ? '<div style="margin:6px 0"><button type="button" class="btn btn-ghost btn-sm" onclick="App.cap6Ripristina()">↺ Ripristina le schede originali</button></div>' : ''}
      <div class="c6n-misure-bar">
        <button type="button" class="btn btn-primary c6n-misure-btn" onclick="App.openCap6Misure()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Misure di prevenzione e protezione</button>
        <span class="cap14-note">Valgono per tutte le schede di tutti i gruppi: verranno spuntate nel modello SCHEDA MOVIMENTAZIONE CARICHI.</span>
      </div>`;
  }

  // Valutazione libera: il back-office può aggiungere/eliminare schede S.
  function _cap6FieldId() {
    const el = document.querySelector('[id^="cap6-native-"]');
    return el ? el.id.replace('cap6-native-', '') : null;
  }
  async function _cap6Reload() {
    const fid = _cap6FieldId();
    state.cap6Schede = null;
    if (fid) await _loadCap6Native(fid);
  }
  async function cap6AddS(mov) {
    const jp = state.currentClient?.json_path; if (!jp) return;
    const sx = document.getElementById('c6add-sex-' + mov)?.value || 'M';
    const eta = document.getElementById('c6add-eta-' + mov)?.value || '20-45';
    const r = await call('cap6_aggiungi_scheda_s', jp, mov, sx, eta);
    if (!r || !r.ok) { toast((r && r.error) || 'Impossibile aggiungere la scheda', 'error'); return; }
    await _cap6Reload();
  }
  async function cap6DelS(i) {
    const jp = state.currentClient?.json_path; const s = (state.cap6Schede || [])[i];
    if (!jp || !s) return;
    if (!window.confirm(`Eliminare la scheda ${s.n}?`)) return;
    const r = await call('cap6_elimina_scheda', jp, s.id, false);
    if (!r || !r.ok) { toast((r && r.error) || 'Impossibile eliminare', 'error'); return; }
    await _cap6Reload();
  }
  async function cap6DelMov(mov) {
    const jp = state.currentClient?.json_path;
    const s = (state.cap6Schede || []).find(x => x.mov === mov);
    if (!jp || !s) return;
    if (!window.confirm('Eliminare l\'intera movimentazione (tutte le schede S e la scheda T)?')) return;
    const r = await call('cap6_elimina_scheda', jp, s.id, true);
    if (!r || !r.ok) { toast((r && r.error) || 'Impossibile eliminare', 'error'); return; }
    await _cap6Reload();
  }
  async function cap6Ripristina() {
    const jp = state.currentClient?.json_path; if (!jp) return;
    if (!window.confirm('Ripristinare le schede originali (annulla aggiunte ed eliminazioni)?')) return;
    const r = await call('cap6_ripristina_schede', jp);
    if (r && r.ok) await _cap6Reload();
  }

  // ── Maschera MISURE di prevenzione/protezione (SCHEDA MOVIMENTAZIONE) ──
  async function openCap6Misure() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    let r;
    try { r = await call('get_cap6_misure', jp); } catch (e) { r = null; }
    if (!r || !r.ok) { toast(r?.error || 'Misure non disponibili', 'err'); return; }
    state.cap6Misure = { catalogo: r.catalogo || [], movimentazioni: r.movimentazioni || [] };
    _renderCap6MisureModal();
  }


  function _cap6MisCatHtml(mov, cat, sel) {
    const v = sel[cat.key];
    const hasSubs = (cat.sottovoci || []).length > 0;
    const mainOn = Array.isArray(v) ? v.length > 0 : !!v;
    const subsSel = Array.isArray(v) ? v : [];
    const subsHtml = (cat.sottovoci || []).map((t, idx) =>
      `<label class="c6m-sub"><input type="checkbox" data-mov="${escAttr(mov)}" data-key="${cat.key}" data-sub="${idx}"
         ${subsSel.includes(idx) ? 'checked' : ''} onchange="App.onCap6MisSub('${escAttr(mov)}','${cat.key}')">
        <span>${escHtml(t)}</span></label>`).join('');
    return `<div class="c6m-cat">
      <label class="c6m-main"><input type="checkbox" data-mov="${escAttr(mov)}" data-key="${cat.key}" data-sub="main"
          ${mainOn ? 'checked' : ''} onchange="App.onCap6MisMain('${escAttr(mov)}','${cat.key}')">
        <span class="c6m-cat-tag">${escHtml(cat.categoria)}</span>
        <span class="c6m-cat-txt">${escHtml(cat.testo)}</span></label>
      ${hasSubs ? `<div class="c6m-subs">${subsHtml}</div>` : ''}
    </div>`;
  }

  function _cap6MisMovHtml(m) {
    const cat = state.cap6Misure.catalogo || [];
    const sel = m.selezione || {};
    const li = (m.li === null || m.li === undefined) ? '—' : (Math.round(m.li * 100) / 100);
    return `<section class="c6m-mov" data-mov="${escAttr(m.mov)}">
      <header class="c6m-mov-h">Scheda n. ${m.num} — ${escHtml(m.gruppo || '')}
        ${m.descrizione ? '· ' + escHtml(m.descrizione) : ''} <span class="c6m-li">LI ${li}</span></header>
      ${cat.map(c => _cap6MisCatHtml(m.mov, c, sel)).join('')}
    </section>`;
  }

  function _renderCap6MisureModal() {
    document.getElementById('c6m-overlay')?.remove();
    const movs = state.cap6Misure.movimentazioni || [];
    const body = movs.length
      ? movs.map(_cap6MisMovHtml).join('')
      : '<p class="cap14-note">Nessuna movimentazione MMC nel JSON.</p>';
    const ov = document.createElement('div');
    ov.id = 'c6m-overlay';
    ov.className = 'c6m-overlay';
    ov.innerHTML = `<div class="c6m-dialog">
      <div class="c6m-top">
        <h2>Misure di prevenzione e protezione</h2>
        <div class="c6m-top-actions">
          <button type="button" class="btn c6m-btn-ghost" onclick="App.closeCap6Misure()">Annulla</button>
          <button type="button" class="btn btn-success" onclick="App.saveCap6Misure()">Salva e chiudi</button>
        </div>
      </div>
      <div class="c6m-scroll">${body}</div>
    </div>`;
    document.body.appendChild(ov);
  }

  function onCap6MisMain(mov, key) {
    const ov = document.getElementById('c6m-overlay'); if (!ov) return;
    const main = ov.querySelector(`input[data-mov="${CSS.escape(String(mov))}"][data-key="${key}"][data-sub="main"]`);
    if (!main) return;
    // se spengo il principale, spengo le sotto-voci
    if (!main.checked) {
      ov.querySelectorAll(`input[data-mov="${CSS.escape(String(mov))}"][data-key="${key}"]:not([data-sub="main"])`)
        .forEach(cb => { cb.checked = false; });
    }
  }

  function onCap6MisSub(mov, key) {
    const ov = document.getElementById('c6m-overlay'); if (!ov) return;
    const subs = ov.querySelectorAll(`input[data-mov="${CSS.escape(String(mov))}"][data-key="${key}"]:not([data-sub="main"])`);
    const any = Array.from(subs).some(cb => cb.checked);
    const main = ov.querySelector(`input[data-mov="${CSS.escape(String(mov))}"][data-key="${key}"][data-sub="main"]`);
    if (main && any) main.checked = true;   // una sotto-voce attiva → principale ON
  }

  function closeCap6Misure() { document.getElementById('c6m-overlay')?.remove(); }

  async function saveCap6Misure() {
    const ov = document.getElementById('c6m-overlay'); if (!ov) return;
    const cat = state.cap6Misure.catalogo || [];
    const subKeys = new Set(cat.filter(c => (c.sottovoci || []).length).map(c => c.key));
    const selezione = {};
    (state.cap6Misure.movimentazioni || []).forEach(m => {
      const mv = String(m.mov);
      const out = {};
      cat.forEach(c => {
        const main = ov.querySelector(`input[data-mov="${CSS.escape(mv)}"][data-key="${c.key}"][data-sub="main"]`);
        const on = main && main.checked;
        if (subKeys.has(c.key)) {
          const subs = Array.from(ov.querySelectorAll(`input[data-mov="${CSS.escape(mv)}"][data-key="${c.key}"]:not([data-sub="main"])`))
            .filter(cb => cb.checked).map(cb => parseInt(cb.getAttribute('data-sub'), 10));
          if (subs.length) out[c.key] = subs;
          else if (on) out[c.key] = true;   // principale senza sotto-voci specifiche
        } else if (on) {
          out[c.key] = true;
        }
      });
      selezione[mv] = out;
      // tiene allineata la selezione in memoria
      m.selezione = out;
    });
    const jp = state.currentClient?.json_path;
    try {
      const r = await call('salva_cap6_misure', jp, selezione);
      if (r && r.ok) { toast('Misure salvate', 'ok'); closeCap6Misure(); }
      else toast(r?.error || 'Errore nel salvataggio', 'err');
    } catch (e) { toast('Errore nel salvataggio', 'err'); }
  }

  function _cap6Sel(i, key, tableKey, cur, label) {
    const tab = (state.cap6Tables || {})[tableKey] || [];
    const opts = tab.map((o, idx) =>
      `<option value="${idx}"${idx === cur ? ' selected' : ''}>${escHtml(String(o[0]))} (${o[1]})</option>`).join('');
    // Cella fattore: etichetta sopra (in navy), selettore sotto. Ogni cella è un
    // riquadro a sé nella griglia (staccate), look pulito come la versione precedente.
    return `<label class="c6n-f"><span>${escHtml(label)}</span>
      <select onchange="App.onCap6Sel(${i},'${key}',this.value)">${opts}</select></label>`;
  }

  function _cap6ResSInner(rwl, idx) {
    const cls = (idx !== null && idx <= 1) ? 'ok' : 'ko';
    return `<span class="c6n-res-k">Peso limite raccomandato</span> <b class="c6n-res-v">${rwl} kg</b>
      <span class="c6n-res-dot">·</span>
      <span class="c6n-res-k">Indice di sollevamento</span> <b class="c6n-idx ${cls}">${idx === null ? '—' : idx}</b>`;
  }

  function _cap6ResTInner(r) {
    return `<span class="c6n-res-k">Massa trasportata</span> <b class="c6n-res-v">${r.trasp} kg</b>
      <span class="c6n-res-dot">·</span>
      <span class="c6n-res-k">Limite</span> <b class="c6n-res-v">${r.lim} kg</b>
      <span class="c6n-res-dot">·</span>
      <b class="c6n-idx ${r.ok ? 'ok' : 'ko'}">${r.ok ? 'ACCETTABILE' : 'NON ACCETTABILE'}</b>`;
  }

  function _cap6RwlJs(s) {
    const T = state.cap6Tables || {};
    const eta = (s.eta === '20-45') ? '20-45' : 'altro';
    const sesso = String(s.sesso || 'M').toUpperCase().startsWith('M') ? 'M' : 'F';
    const cp = (T.CP && T.CP[`${sesso}|${eta}`]) || 0;
    const pick = (k, key) => { const r = (T[k] || [])[s.sel?.[key] ?? 0]; return r ? +r[1] : 0; };
    const fm = (T.FM && T.FM[s.fm_durata]) ? +T.FM[s.fm_durata][s.fm_freq_idx] : 0;
    const rwl = cp * pick('VM', 'VM') * pick('DM', 'DM') * pick('HM', 'HM') * pick('AM', 'AM')
      * pick('CM', 'CM') * fm * pick('OM', 'OM') * pick('PM', 'PM');
    return Math.round(rwl * 100) / 100;
  }

  function _cap6TraspJs(s) {
    const T = state.cap6Tables || {};
    const pick = (k, key) => { const r = (T[k] || [])[s.sel?.[key] ?? 0]; return r ? +r[1] : 0; };
    const trasp = (+s.peso || 0) * (+s.sollevamenti_min || 0) * (+s.ore_turno || 0) * 60;
    const lim = pick('MCUM', 'MCUM') * pick('T_DIST', 'DIST') * pick('T_POS', 'POS');
    return { trasp: Math.round(trasp * 10) / 10, lim: Math.round(lim * 10) / 10, ok: (lim > 0 && trasp <= lim) };
  }

  function _cap6SchedaSHtml(s, i) {
    const rwl = _cap6RwlJs(s);
    const idx = rwl > 0 ? Math.round((+s.peso || 0) / rwl * 100) / 100 : null;
    const idxCls = (idx !== null && idx <= 1) ? 'ok' : 'ko';
    const T = state.cap6Tables || {};
    const etaLbl = (T.CP_ETA_LABEL || {})[s.eta] || s.eta;
    const freqOpts = (T.FM_FREQ || []).map((f, k) =>
      `<option value="${k}"${k === s.fm_freq_idx ? ' selected' : ''}>${escHtml(String(f))}</option>`).join('');
    const durOpts = (T.FM_DURATA || []).map(d =>
      `<option value="${escAttr(d)}"${d === s.fm_durata ? ' selected' : ''}>${escHtml((T.FM_DURATA_LABEL || {})[d] || d)}</option>`).join('');
    return `<div class="c6n-scheda" data-i="${i}">
      <div class="c6n-hdr">
        <span class="c6n-hdr-n">Scheda ${escHtml(s.n)}</span>
        <span class="c6n-hdr-t">Sollevamento / abbassamento</span>
        <span class="c6n-sex">${escHtml(s.sesso)} · ${escHtml(etaLbl)}</span>
        ${_cap6ManualeHtml(s)}
        ${s.origine === 'libera' ? `<button type="button" class="c6n-x" title="Elimina questa scheda S" onclick="App.cap6DelS(${i})">✕</button>` : ''}
      </div>
      ${_cap6VuotiHtml(s)}
      ${_cap6DatiTecnicoHtml(s, 'S')}
      <div class="c6n-row2">
        <label class="c6n-f c6n-wide"><span>Descrizione attività</span>
          <input type="text" value="${escAttr(s.descrizione || '')}" onchange="App.onCap6Field(${i},'descrizione',this.value)"></label>
        <label class="c6n-f"><span>Carico</span>
          <input type="text" value="${escAttr(s.carico || '')}" onchange="App.onCap6Field(${i},'carico',this.value)"></label>
        <label class="c6n-f${_c6Miss(s, 'peso')}"><span>Peso effettivo (kg)</span>
          <input type="number" value="${escAttr(s.peso ?? '')}" onchange="App.onCap6Field(${i},'peso',this.value)"></label>
      </div>
      <div class="c6n-row2">
        <label class="c6n-f${_c6Miss(s, 'frequenza')}"><span>Frequenza (azioni/min)</span>
          <select onchange="App.onCap6Field(${i},'fm_freq_idx',this.value)">${freqOpts}</select></label>
        <label class="c6n-f${_c6Miss(s, 'durata')}"><span>Durata del turno</span>
          <select onchange="App.onCap6Field(${i},'fm_durata',this.value)">${durOpts}</select></label>
      </div>
      <div class="c6n-grid">
        ${_cap6Sel(i, 'VM', 'VM', s.sel?.VM ?? 8, 'A · Altezza mani (cm)')}
        ${_cap6Sel(i, 'DM', 'DM', s.sel?.DM ?? 0, 'B · Distanza verticale (cm)')}
        ${_cap6Sel(i, 'HM', 'HM', s.sel?.HM ?? 0, 'C · Distanza orizzontale (cm)')}
        ${_cap6Sel(i, 'AM', 'AM', s.sel?.AM ?? 0, 'D · Angolo')}
        ${_cap6Sel(i, 'CM', 'CM', s.sel?.CM ?? 0, 'E · Presa')}
        ${_cap6Sel(i, 'OM', 'OM', s.sel?.OM ?? 0, 'G · Arti')}
        ${_cap6Sel(i, 'PM', 'PM', s.sel?.PM ?? 0, 'H · N° persone')}
      </div>
      <div class="c6n-res" id="c6n-res-${i}">${_cap6ResSInner(rwl, idx)}</div>
    </div>`;
  }

  function _cap6SchedaTHtml(s, i) {
    const r = _cap6TraspJs(s);
    return `<div class="c6n-scheda c6n-scheda--t" data-i="${i}">
      <div class="c6n-hdr c6n-hdr--t">
        <span class="c6n-hdr-n">Scheda ${escHtml(s.n)}</span>
        <span class="c6n-hdr-t">Trasporto in piano</span>
        ${_cap6ManualeHtml(s)}
      </div>
      ${_cap6VuotiHtml(s)}
      ${_cap6DatiTecnicoHtml(s, 'T')}
      <div class="c6n-row2">
        <label class="c6n-f${_c6Miss(s, 'peso')}"><span>Peso dell'oggetto (kg)</span>
          <input type="number" step="any" value="${escAttr(s.peso ?? '')}" onchange="App.onCap6Field(${i},'peso',this.value)"></label>
        <label class="c6n-f${_c6Miss(s, 'frequenza')}"><span>Sollevamenti al minuto</span>
          <input type="number" step="any" value="${escAttr(s.sollevamenti_min ?? '')}" onchange="App.onCap6Field(${i},'sollevamenti_min',this.value)"></label>
        <label class="c6n-f${_c6Miss(s, 'durata')}"><span>Ore di turno</span>
          <input type="number" step="any" value="${escAttr(s.ore_turno ?? '')}" onchange="App.onCap6Field(${i},'ore_turno',this.value)"></label>
      </div>
      <div class="c6n-grid">
        ${_cap6Sel(i, 'MCUM', 'MCUM', s.sel?.MCUM ?? 0, 'Massa cumulativa (ore)')}
        ${_cap6Sel(i, 'DIST', 'T_DIST', s.sel?.DIST ?? 0, 'Distanza trasporto')}
        ${_cap6Sel(i, 'POS', 'T_POS', s.sel?.POS ?? 0, 'Posizione mano')}
      </div>
      <div class="c6n-res" id="c6n-res-${i}">${_cap6ResTInner(r)}</div>
    </div>`;
  }

  function onCap6Sel(i, key, val) {
    const s = (state.cap6Schede || [])[i]; if (!s) return;
    if (!s.sel) s.sel = {};
    s.sel[key] = parseInt(val, 10) || 0;
    _cap6UpdateRes(i);
    _cap6NativeSave();
  }

  /* ── Cap6: «Aggiungi valutazione specifica» (anche con la sezione vuota) ── */
  function _cap6ManualeHtml(s) {
    return s.manuale
      ? `<span class="c6n-man-badge">Aggiunta dal back office</span>
         <button type="button" class="c6n-group-tpl c6n-man-del" onclick="App.cap6Rimuovi('${escAttr(_cap6FieldId())}','${escAttr(s.man_id || '')}')">Rimuovi</button>`
      : '';
  }
  function _cap6AddHtml(fieldId) {
    const nomi = _availableGroupNames();
    const opts = nomi.map(n => `<option value="${escAttr(n)}">${escHtml(n)}</option>`).join('');
    const inp = (id, lbl, type, ph) => `<label class="c6n-f"><span>${lbl}</span>
      <input type="${type || 'text'}" ${type === 'number' ? 'step="any"' : ''} id="c6a-${id}-${fieldId}" placeholder="${ph || ''}"></label>`;
    return `<div class="c7n-add">
      ${_addBlockH(`App.cap6ToggleAdd('${fieldId}')`, 'Aggiungi valutazione specifica')}
      <div class="c7n-add-form" id="c6a-form-${fieldId}" hidden>
        <div class="c6n-row2">
          <label class="c6n-f"><span>Gruppo omogeneo</span><select id="c6a-gr-${fieldId}">${opts || '<option value="">—</option>'}</select></label>
          <label class="c6n-f"><span>Sesso</span><select id="c6a-sx-${fieldId}">
            <option value="M">Maschi</option><option value="F">Femmine</option><option value="MF">Maschi e femmine</option></select></label>
          <label class="c6n-f"><span>Fascia d'età</span><span class="c6a-eta">
            <label><input type="checkbox" id="c6a-e1-${fieldId}" checked> 20 - 45 anni</label>
            <label><input type="checkbox" id="c6a-e2-${fieldId}"> &lt; 20 e &gt; 45 anni</label></span></label>
        </div>
        <div class="c6n-row2">
          ${inp('de', 'Descrizione attività')}${inp('ca', 'Carico (denominazione)')}
        </div>
        <div class="c6n-row2">
          ${inp('pe', 'Peso (kg)', 'number')}${inp('fr', 'Frequenza (azioni/min)', 'number')}${inp('du', 'Ore di turno', 'number')}
          ${inp('np', 'N° persone', 'number')}${inp('di', 'Distanza trasporto (m)', 'number')}
        </div>
        <div class="c7n-add-act">
          <button type="button" class="btn btn-primary" onclick="App.cap6Aggiungi('${fieldId}')">Aggiungi valutazione</button>
          <button type="button" class="btn btn-ghost" onclick="App.cap6ToggleAdd('${fieldId}')">Annulla</button>
        </div>
      </div></div>`;
  }
  function cap6ToggleAdd(fieldId) {
    const f = document.getElementById(`c6a-form-${fieldId}`);
    if (f) f.hidden = !f.hidden;
  }
  async function cap6Aggiungi(fieldId) {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    const g = id => (document.getElementById(`c6a-${id}-${fieldId}`) || {});
    const eta = [];
    if (g('e1').checked) eta.push('20_45');
    if (g('e2').checked) eta.push('sotto_20');
    if (!g('gr').value) { toast('Scegli il gruppo omogeneo', 'error'); return; }
    if (!eta.length) { toast('Scegli almeno una fascia d\'età', 'error'); return; }
    if (!String(g('pe').value).trim()) { toast('Indica almeno il peso del carico', 'error'); return; }
    const voce = {
      mansioni: [g('gr').value], sesso: g('sx').value, eta,
      descrizione: g('de').value, carico_denominazione: g('ca').value,
      sol_peso_effettivo: g('pe').value, frequenza_sollevamenti_min: g('fr').value,
      durata_turno_ore: g('du').value, num_persone: g('np').value, distanza_trasporto_m: g('di').value,
    };
    const r = await call('aggiungi_cap6_valutazione', jp, voce).catch(() => null);
    if (r && r.ok) {
      toast('Valutazione aggiunta: controlla i fattori nelle schede', 'success');
      state.cap6Schede = null;
      _loadCap6Native(fieldId);
    } else toast((r && r.error) || 'Errore', 'error');
  }
  async function cap6Rimuovi(fieldId, sid) {
    const jp = state.currentClient?.json_path;
    if (!jp || !sid || !confirm('Rimuovere questa valutazione aggiunta a mano (schede S e T)?')) return;
    const r = await call('rimuovi_cap6_valutazione', jp, sid).catch(() => null);
    if (r && r.ok) { state.cap6Schede = null; _loadCap6Native(fieldId); }
  }

  // Indice «massa cumulativa» dalle ore di turno (come cap6_niosh.idx_mcum_da_ore).
  function _cap6IdxMcum(ore) {
    const o = parseFloat(String(ore).replace(',', '.'));
    if (isNaN(o)) return 6;
    if (o <= 0) return 0;
    const k = [1, 2, 3, 4, 5].findIndex(x => o <= x);
    return k < 0 ? 6 : k + 1;
  }

  function onCap6Field(i, field, val) {
    const s = (state.cap6Schede || [])[i]; if (!s) return;
    if (field === 'peso' || field === 'sollevamenti_min' || field === 'ore_turno') {
      s[field] = parseFloat(String(val).replace(',', '.')) || 0;
    } else if (field === 'fm_freq_idx') {
      s[field] = parseInt(val, 10) || 0;
    } else {
      s[field] = val;
    }
    // Cambiando le ore di turno la massa cumulativa raccomandata segue la tabella.
    if (field === 'ore_turno') {
      if (!s.sel) s.sel = {};
      s.sel.MCUM = _cap6IdxMcum(s.ore_turno);
      _renderCap6Native(_cap6FieldId());
      return _cap6NativeSave();
    }
    _cap6UpdateRes(i);
    _cap6NativeSave();
  }

  function _cap6FieldId() {
    const el = document.querySelector('.cap6-native');
    return el ? el.id.replace('cap6-native-', '') : 'cap6_editor';
  }

  /* Il dato è assente nel file del tecnico? (→ campo evidenziato in giallo) */
  function _c6Miss(s, k) {
    const d = s && s.dati_tecnico;
    if (!d) return '';
    const v = d[k];
    return (v === null || v === undefined || v === '') ? ' c6n-f--miss' : '';
  }

  /* SPECCHIETTO: cosa ha davvero inserito il tecnico esterno. «non inserito» =
     il software ha messo un valore di partenza che va verificato. */
  function _cap6DatiTecnicoHtml(s, kind) {
    const d = s && s.dati_tecnico;
    if (!d) return '';
    const vuoto = v => v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length);
    const etaMap = { '20_45': '20 - 45 anni', 'sotto_20': 'sotto i 20 anni', 'sopra_45': 'oltre i 45 anni', 'oltre_45': 'oltre i 45 anni' };
    const fmtEta = v => (Array.isArray(v) ? v : [v]).map(e => etaMap[e] || String(e).replace(/_/g, ' ')).join(', ');
    const fmtSex = v => (Array.isArray(v) ? v : [v]).map(x => String(x).toUpperCase().startsWith('F') ? 'Femmine' : (String(x).toUpperCase() === 'MF' ? 'Maschi e femmine' : 'Maschi')).join(', ');
    const righe = kind === 'T'
      ? [['Peso', d.peso, v => v + ' kg'], ['Sollevamenti/min', d.frequenza, v => v],
         ['Ore di turno', d.durata, v => v + ' h'], ['Distanza', d.distanza, v => v + ' m']]
      : [['Sesso', d.sesso, fmtSex], ['Età', d.eta, fmtEta], ['Attività', d.descrizione, v => v],
         ['Carico', d.carico, v => v], ['Peso', d.peso, v => v + ' kg'], ['Frequenza', d.frequenza, v => v + '/min'],
         ['Ore di turno', d.durata, v => v + ' h'], ['Persone', d.num_persone, v => v]];
    const presenti = righe.filter(r => !vuoto(r[1]));
    const mancanti = righe.filter(r => vuoto(r[1])).map(r => r[0].toLowerCase());
    const chips = presenti.length
      ? presenti.map(([l, v, f]) => `<span class="c6n-dato"><i>${l}</i><b>${escHtml(String(f(v)))}</b></span>`).join('')
      : '<span class="c6n-dati-nessuno">il tecnico non ha inserito nessun dato</span>';
    const nota = mancanti.length
      ? `<div class="c6n-dati-warn"><b>Non indicati:</b> ${escHtml(mancanti.join(', '))}. I campi in giallo partono da un valore predefinito: verificali.</div>` : '';
    const fatt = kind === 'S'
      ? `<div class="c6n-dati-warn" style="color:var(--gray-600,#5b6673)">Altezza mani, distanze, angolo, presa e arti non sono mai nel file: impostali qui sotto.</div>` : '';
    return `<div class="c6n-dati"><div class="c6n-dati-h"><span class="c6n-dati-t">Dati del tecnico esterno</span>${chips}</div>${nota}${fatt}</div>`;
  }


  function _cap6UpdateRes(i) {
    const s = (state.cap6Schede || [])[i]; if (!s) return;
    const resEl = document.getElementById(`c6n-res-${i}`);
    if (!resEl) return;
    if (s.tipo === 'T') {
      resEl.innerHTML = _cap6ResTInner(_cap6TraspJs(s));
    } else {
      const rwl = _cap6RwlJs(s);
      const idx = rwl > 0 ? Math.round((+s.peso || 0) / rwl * 100) / 100 : null;
      resEl.innerHTML = _cap6ResSInner(rwl, idx);
    }
  }

  let _cap6SaveT = null;
  function _cap6NativeSave() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_cap6SaveT);
    _cap6SaveT = setTimeout(() =>
      call('salva_cap6_schede', jp, state.cap6Schede || []).catch(() => {}), 500);
  }

  /* ── Capitolo 10 — Rumore ───────────────────────────────────────────── */

  const C10_FONOMETRI = [
    { id: 'MARCHE',     label: 'Fonometro MARCHE',                                classe: 'I' },
    { id: 'LIGURIA',    label: 'Fonometro LIGURIA',                               classe: 'I' },
    { id: 'DI_GIACOMO', label: 'Fonometro Alessandro Di Giacomo',                 classe: 'I' },
    { id: 'VINCENZO',   label: 'Fonometro Vincenzo Olivieri e Francesco Brocato', classe: 'II' },
    { id: 'BALLOTTO',   label: 'Fonometro Giovanni Ballotto',                      classe: 'I' },
    { id: 'MAIOLATI',   label: 'Fonometro Letizia Maiolati',                       classe: 'I' },
    { id: 'SCIALANCA',  label: 'Fonometro Alessandro Scialanca',                   classe: 'I' },
  ];

  // NB: allineate 1:1 alle 12 righe della tabella "8. Misure di prevenzione"
  // del template 10_Rumore.doc, nello stesso ordine (r0..r11).
  const C10_PRESCRIZIONI = [
    ['metodi_lavoro',          'Adozione di altri metodi di lavoro che implicano una minore esposizione al rumore'],
    ['organizzazione',         'Riduzione del rumore mediante una migliore organizzazione del lavoro'],
    ['attrezzature_adeguate',  'Scelta di attrezzature di lavoro adeguate, tenuto conto del lavoro da svolgere'],
    ['attrezzature_specifiche','Impiego esclusivo di attrezzature adatte alla tipologia di lavoro'],
    ['luoghi_adeguati',        'Struttura e luoghi di lavoro resi adeguati alla tipologia di attività'],
    ['informazione_formazione','Informazione e formazione dei lavoratori sul corretto utilizzo delle attrezzature'],
    ['misure_tecniche',        'Predisposizione di misure tecniche per il contenimento del rumore'],
    ['delimitazione_aree',     'Delimitazione delle aree di lavoro con accesso ai soli autorizzati'],
    ['aree_riposo',            'Posizionamento delle aree di riposo lontano dalle attività rumorose'],
    ['sorveglianza_sanitaria', 'Attivazione o revisione della sorveglianza sanitaria'],
    ['riesame_valutazione',    'Riesame della valutazione del rischio ad ogni nuovo macchinario/lavorazione'],
    ['piano_pare',             'Redazione di un piano PARE (Programma Aziendale per la Riduzione dell\'Esposizione)'],
  ];

  function _c10DefaultGruppo(id, nome) {
    return {
      id, nome: nome || `Gruppo ${id}`,
      sostanze_ototossiche: false, vibrazioni: false,
      descrizione_attivita: '', ore_lavoro_gg: 8, misure: [],
    };
  }

  function _c10DefaultMisura() {
    return { attrezzatura: '', tempo_min: '', laeq: '', lceq: '', lpeak: '' };
  }

  const C10_LIVELLI = ['Irrilevante', 'Basso', 'Medio', 'Alto'];
  const _c10Timers = {};

  // Calcolatore del tempo di esposizione: la somma dei minuti del gruppo non deve
  // superare 480 (turno di 8 ore).
  function _c10TotHtml(g) {
    const tot = (g.misure || []).reduce((a, m) => a + (parseFloat(m.tempo_min) || 0), 0);
    const over = tot > 480;
    const col = over ? '#c0392b' : 'var(--gray-600)';
    return `<span style="font-size:12px;font-weight:700;color:${col}">Tempo totale: ${tot} / 480 min`
      + (over ? ` — superati di ${tot - 480} min (la somma non deve superare 480)` : ` — residuo ${480 - tot} min`)
      + `</span>`;
  }
  function _c10UpdTot(fieldId, gi) {
    const g = (state.formValues[fieldId] || {}).gruppi_omogenei?.[gi];
    const el = document.getElementById(`c10-tot-${fieldId}-${gi}`);
    if (g && el) el.innerHTML = _c10TotHtml(g);
  }

  function _c10f(v, d) {
    if (v === null || v === undefined || (typeof v === 'number' && !isFinite(v))) return '—';
    return Number(v).toFixed(d === undefined ? 1 : d).replace('.', ',');
  }

  function initCap10Editor(fieldId, data) {
    // v2: il formato vecchio (postazioni) non è più leggibile → si ignora.
    const ok = data && data.versione === 2;
    const gruppi = ok && Array.isArray(data.gruppi_omogenei) ? data.gruppi_omogenei : [];
    const prescrizioni = (ok && data.prescrizioni) || {};
    const defaultPrescrizioni = {};
    C10_PRESCRIZIONI.forEach(([k]) => { defaultPrescrizioni[k] = false; });
    gruppi.forEach(g => { if (!Array.isArray(g.misure)) g.misure = []; });
    state.formValues[fieldId] = {
      versione: 2,
      fonometro_tipo: (ok && data.fonometro_tipo) || '',
      gruppi_omogenei: gruppi,
      prescrizioni: Object.assign({}, defaultPrescrizioni, prescrizioni),
    };
    setTimeout(() => gruppi.forEach((_, gi) => _c10Calc(fieldId, gi)), 50);
  }

  function _c10Rebuild(fieldId, keepOpenGi = -1) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (outer) outer.innerHTML = buildCap10Editor(fieldId, state.formValues[fieldId]);
    setTimeout(() => {
      outer?.querySelectorAll('select:not(.csel-hidden)').forEach(wrapSelectCustom);
      if (keepOpenGi >= 0) toggleC10Gruppo(fieldId, keepOpenGi);
      (state.formValues[fieldId]?.gruppi_omogenei || []).forEach((_, gi) => _c10Calc(fieldId, gi));
    }, 0);
    saveChapterDraft();
  }

  /* ── Strumenti di misura aggiunti dal tecnico (salvati in locale: restano per sempre) ── */
  async function _strumentiCarica() {
    try { const r = await call('strumenti_lista'); state.strumenti = (r && r.strumenti) || { fonometri: [], vibrometri: [] }; }
    catch (e) { state.strumenti = state.strumenti || { fonometri: [], vibrometri: [] }; }
  }
  const _strCustom = k => ((state.strumenti || {})[k] || []);
  const STR_SCHEMA = {
    fonometri: { titolo: 'fonometro', gruppi: [
      ['fonometro', 'Fonometro', [['marca', 'Marca e modello'], ['matricola', 'N. matricola'], ['data', 'Data taratura'], ['cert', 'Certificato di taratura n.'], ['registro', 'Registro di laboratorio']]],
      ['calibratore', 'Calibratore', [['marca', 'Marca e modello'], ['matricola', 'N. matricola'], ['data', 'Data taratura'], ['cert', 'Certificato di taratura n.'], ['registro', 'Registro di laboratorio']]]] },
    vibrometri: { titolo: 'vibrometro', gruppi: [
      ['vibrometro', 'Vibrometro multicanale', [['modello', 'Modello e matricola']]],
      ['hav', 'Accelerometro mano-braccio', [['modello', 'Modello'], ['data', 'Data taratura'], ['matricola', 'N. matricola'], ['cert', 'Certificato di taratura n.'], ['registro', 'Registro di laboratorio']]],
      ['wbv', 'Accelerometro corpo intero', [['modello', 'Modello'], ['data', 'Data taratura'], ['matricola', 'N. matricola'], ['cert', 'Certificato di taratura n.'], ['registro', 'Registro di laboratorio']]]] },
  };
  function strumentoApri(kind, fieldId, sid) {
    const sch = STR_SCHEMA[kind]; if (!sch) return;
    const cur = sid ? (_strCustom(kind).find(x => x.id === sid) || {}) : {};
    const campi = sch.gruppi.map(([gk, gl, fs]) => `
      <div class="strm-grp"><div class="strm-gt">${escHtml(gl)}</div>
        <div class="strm-grid">${fs.map(([fk, fl]) => `
          <label class="strm-f"><span>${escHtml(fl)}</span>
            <input type="text" data-g="${gk}" data-k="${fk}" value="${escAttr(((cur[gk] || {})[fk]) || '')}"></label>`).join('')}</div></div>`).join('');
    const classe = kind === 'fonometri' ? `
      <label class="strm-f"><span>Classe di precisione</span>
        <select id="strm-classe"><option value="I"${cur.classe !== 'II' ? ' selected' : ''}>Classe I</option><option value="II"${cur.classe === 'II' ? ' selected' : ''}>Classe II</option></select></label>` : '';
    const ov = document.createElement('div'); ov.className = 'strm-overlay'; ov.id = 'strm-overlay';
    ov.innerHTML = `<div class="strm-box" role="dialog" aria-label="Nuovo ${sch.titolo}">
      <div class="strm-hd"><b>${sid ? 'Modifica' : 'Aggiungi'} ${sch.titolo}</b>
        <button type="button" class="ck-x" onclick="document.getElementById('strm-overlay').remove()">✕</button></div>
      <div class="strm-bd">
        <label class="strm-f"><span>Nome dello strumento (come comparirà nell'elenco)</span>
          <input type="text" id="strm-label" value="${escAttr(cur.label || '')}" placeholder="${kind === 'fonometri' ? 'Es. Fonometro Mario Rossi' : 'Es. Vibrometro Mario Rossi'}"></label>
        ${classe}${campi}
        <p class="strm-note">Resta salvato su questo computer: lo ritrovi in tutti i clienti e dopo ogni aggiornamento.</p>
      </div>
      <div class="strm-ft">
        ${sid ? `<button type="button" class="btn btn-ghost btn-sm" style="margin-right:auto;color:#b42318" onclick="App.strumentoElimina('${kind}','${fieldId}','${sid}')">Elimina</button>` : ''}
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('strm-overlay').remove()">Annulla</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="App.strumentoSalva('${kind}','${fieldId}','${sid || ''}')">Salva strumento</button>
      </div></div>`;
    document.body.appendChild(ov);
    document.getElementById('strm-label')?.focus();
  }
  async function strumentoSalva(kind, fieldId, sid) {
    const lab = (document.getElementById('strm-label')?.value || '').trim();
    if (!lab) { toast('Scrivi il nome dello strumento', 'error'); return; }
    const o = { id: sid || '', label: lab };
    if (kind === 'fonometri') o.classe = document.getElementById('strm-classe')?.value || 'I';
    document.querySelectorAll('#strm-overlay input[data-g]').forEach(i => { (o[i.dataset.g] = o[i.dataset.g] || {})[i.dataset.k] = i.value.trim(); });
    const r = await call('strumenti_salva', kind, o);
    if (!r || r.error) { toast(r?.error || 'Salvataggio non riuscito', 'error'); return; }
    state.strumenti = r.strumenti;
    document.getElementById('strm-overlay')?.remove();
    _strumentoScegli(kind, fieldId, r.strumento.id);
    toast('Strumento salvato su questo computer', 'success');
  }
  async function strumentoElimina(kind, fieldId, sid) {
    if (!confirm('Eliminare questo strumento dall\'elenco?')) return;
    const r = await call('strumenti_elimina', kind, sid);
    if (!r || r.error) { toast(r?.error || 'Eliminazione non riuscita', 'error'); return; }
    state.strumenti = r.strumenti;
    document.getElementById('strm-overlay')?.remove();
    _strumentoScegli(kind, fieldId, '');
  }
  // seleziona lo strumento nel capitolo (10 = fonometro, 11 = vibrometro) e ridisegna la maschera
  function _strumentoScegli(kind, fieldId, sid) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const obj = sid ? _strCustom(kind).find(x => x.id === sid) : null;
    ed.strumenti_custom = (ed.strumenti_custom || []).filter(x => x.id !== sid);
    if (obj) ed.strumenti_custom.push(obj);
    if (kind === 'fonometri') { if (sid || String(ed.fonometro_tipo || '').startsWith('CUSTOM_')) ed.fonometro_tipo = sid; _c10Rebuild(fieldId); }
    else { if (sid || String(ed.accelerometro || '').startsWith('CUSTOM_')) ed.accelerometro = sid || '9'; _c11Rebuild(fieldId); }
  }
  function _strBtns(kind, fieldId, selId) {
    const nome = STR_SCHEMA[kind].titolo;
    const mod = String(selId || '').startsWith('CUSTOM_')
      ? `<button type="button" class="btn btn-ghost btn-sm" onclick="App.strumentoApri('${kind}','${fieldId}','${selId}')">Modifica questo ${nome}</button>` : '';
    return `<div class="strm-actions"><button type="button" class="btn btn-outline btn-sm" onclick="App.strumentoApri('${kind}','${fieldId}','')">+ Aggiungi nuovo ${nome}</button>${mod}</div>`;
  }

  function buildCap10Editor(fieldId, data) {
    const ed = state.formValues[fieldId] || {};
    const fonId = ed.fonometro_tipo || '';
    const gruppi = ed.gruppi_omogenei || [];
    const prescrizioni = ed.prescrizioni || {};

    const optsFon = C10_FONOMETRI.concat(_strCustom('fonometri')).map(f =>
      `<option value="${f.id}"${f.id === fonId ? ' selected' : ''}>${escHtml(f.label)} (Classe ${f.classe})</option>`
    ).join('');

    const gruppiHtml = gruppi.map((g, gi) => _c10GruppoHtml(fieldId, gi, g)).join('');
    const prescHtml = C10_PRESCRIZIONI.map(([key, label]) => `
      <label class="c10-presc-row">
        <input type="checkbox" class="c10-presc-cb" ${prescrizioni[key] ? 'checked' : ''}
          onchange="App.onC10Prescrizione('${fieldId}','${key}',this.checked)">
        <span>${escHtml(label)}</span>
      </label>`).join('');

    return `<div class="c10-editor" id="c10-editor-${fieldId}">
      ${_alertH('info', 'Come si compila questo capitolo.', `I dati arrivano dalle misurazioni inserite in Presidia (sezione Rumore). Qui puoi controllarli e correggerli: i calcoli (LEX,8h, incertezza, verifica DPI, rischio) si aggiornano da soli per ogni gruppo omogeneo.`, `<ol >
          <li><b>Strumento</b> — fonometro usato per le misure.</li>
          <li><b>Gruppi omogenei</b> — per ciascuno: attrezzature, tempi di esposizione e livelli misurati; sotto trovi i risultati finali.</li>
          <li><b>Prescrizioni</b> — misure di riduzione del rischio.</li>
        </ol>`)}

      ${_sec('blue', 'tool', 'Strumento di misura', 'Il fonometro usato per le misure', `
        <div class="c10-row">
          <label class="c10-lbl">Fonometro utilizzato</label>
          <select class="c10-sel" onchange="App.onC10Fonometro('${fieldId}',this.value)">
            <option value="">— Seleziona fonometro —</option>
            ${optsFon}
          </select>
        </div>
        ${_strBtns('fonometri', fieldId, fonId)}`)}

      ${_sec('amber', 'users', 'Gruppi omogenei esposti al rumore', 'Apri un gruppo per vedere o modificare dati e risultati', `
        ${gruppiHtml || `<div class="c10-empty-hint">Nessun gruppo con misurazioni di rumore nel JSON. Aggiungine uno per iniziare.</div>`}
        ${_addBlockH(`App.onC10AddGruppo('${fieldId}')`, 'Aggiungi gruppo omogeneo')}`)}

      ${_sec('green', 'shield', 'Prescrizioni e misure di riduzione', 'Spunta le misure da riportare nel documento', `
        <div class="c10-prescrizioni">${prescHtml}</div>`)}
    </div>`;
  }

  const C10_VUOTI = [['tempo_min', 'tempo di esposizione', '0 minuti: la misura non pesa sul livello'],
                     ['laeq', 'LAeq', '0 dBA'], ['lceq', 'LCeq', '0 dBC'], ['lpeak', 'Lpeak', '0 dBC']];
  function _c10VuotiTxt(m) {
    return C10_VUOTI.filter(([k]) => m[k] === '' || m[k] === undefined || m[k] === null)
      .map(([, et, uso]) => `Il campo ${et} è stato lasciato vuoto: conteggiato come ${uso}.`).join(' ');
  }
  function _c10VuotiRiga(fieldId, gi, mi, m) {
    const t = _c10VuotiTxt(m);
    return `<tr id="c10-vn-${fieldId}-${gi}-${mi}"${t ? '' : ' hidden'}><td></td><td colspan="6"><div class="vuoto-nota">${ic('alert', 13)} <span>${escHtml(t)}</span></div></td></tr>`;
  }

  function _c10GruppoHtml(fieldId, gi, g) {
    const righe = (g.misure || []).map((m, mi) => {
      const inp = (key, ph, step) => `<input class="c10-meas" type="number" step="${step}" value="${m[key] === undefined || m[key] === null ? '' : m[key]}"
        onchange="App.onC10Misura('${fieldId}',${gi},${mi},'${key}',this.value)" placeholder="${ph}">`;
      return `<tr>
        <td class="c10-td-center">${mi + 1}</td>
        <td><input class="c10-inp" type="text" value="${escHtml(m.attrezzatura || '')}"
          onchange="App.onC10Misura('${fieldId}',${gi},${mi},'attrezzatura',this.value)" placeholder="Attrezzatura / rumore di fondo"></td>
        <td>${inp('tempo_min', 'min', 1)}</td>
        <td>${inp('laeq', 'dBA', 0.1)}</td>
        <td>${inp('lceq', 'dBC', 0.1)}</td>
        <td>${inp('lpeak', 'dBC', 0.1)}</td>
        <td><button class="c10-rm-inline" onclick="App.onC10RemoveMisura('${fieldId}',${gi},${mi})" title="Rimuovi">✕</button></td>
      </tr>${_c10VuotiRiga(fieldId, gi, mi, m)}`;
    }).join('');

    return `<div class="c10-gruppo" id="c10-g-${fieldId}-${gi}">
      <div class="c10-gruppo-hdr" onclick="App.toggleC10Gruppo('${fieldId}',${gi})">
        <span class="c10-gruppo-n">Gruppo omogeneo ${gi + 1}${g.nome ? ' — ' + escHtml(g.nome) : ''}</span>
        <span class="c10-classe" id="c10-badge-${fieldId}-${gi}" style="margin:0 8px;padding:2px 10px;display:none"></span>
        <span class="c10-toggle-icon">${ic('chevron_down', 13)}</span>
        <button class="c10-rm-btn" onclick="event.stopPropagation();App.onC10RemoveGruppo('${fieldId}',${gi})" title="Rimuovi gruppo">✕</button>
      </div>

      <div class="c10-gruppo-body">
      <div class="c10-grid2">
        <div class="c10-field-row">
          <label class="c10-lbl">Nome gruppo</label>
          <input class="c10-inp" type="text" value="${escHtml(g.nome || '')}"
            onchange="App.onC10GruppoField('${fieldId}',${gi},'nome',this.value)">
        </div>
        <div class="c10-field-row">
          <label class="c10-lbl">Ore lavoro / giorno</label>
          <input class="c10-num" type="number" step="0.5" min="1" max="12" value="${g.ore_lavoro_gg || 8}"
            onchange="App.onC10GruppoField('${fieldId}',${gi},'ore_lavoro_gg',parseFloat(this.value)||8)">
        </div>
      </div>
      <div class="c10-sn-row">
        <span class="c10-sn-lbl">Sostanze ototossiche</span>
        ${_segSiNo(!!g.sostanze_ototossiche, `App.onC10GruppoField('${fieldId}',${gi},'sostanze_ototossiche',true)`, `App.onC10GruppoField('${fieldId}',${gi},'sostanze_ototossiche',false)`, { sm: true, label: 'Sostanze ototossiche' })}
        <span class="c10-sn-lbl" style="margin-left:24px">Esposizione a vibrazioni</span>
        ${_segSiNo(!!g.vibrazioni, `App.onC10GruppoField('${fieldId}',${gi},'vibrazioni',true)`, `App.onC10GruppoField('${fieldId}',${gi},'vibrazioni',false)`, { sm: true, label: 'Esposizione a vibrazioni' })}
      </div>
      <div class="c10-field-row c10-full">
        <label class="c10-lbl">Descrizione attività</label>
        <textarea class="c10-textarea" rows="2"
          onchange="App.onC10GruppoField('${fieldId}',${gi},'descrizione_attivita',this.value)"
          placeholder="Descrivere le attività lavorative che comportano esposizione al rumore...">${escHtml(g.descrizione_attivita || '')}</textarea>
      </div>

      <div class="c10-postazioni-section">
        <div class="c10-subsec-hdr">Attrezzature e misurazioni</div>
        <div class="c10-subsec-desc">Ogni riga è una attrezzatura (max 30): tempo di esposizione giornaliero e livelli misurati.</div>
        <table class="c10-meas-table">
          <thead><tr><th>#</th><th>Attrezzatura</th><th>Tempo (min)</th>
            <th>L<sub>Aeq</sub> [dBA]</th><th>L<sub>Ceq</sub> [dBC]</th><th>L<sub>picco</sub> [dBC]</th><th></th></tr></thead>
          <tbody>${righe || `<tr><td colspan="7" class="c10-empty-hint">Nessuna misurazione.</td></tr>`}</tbody>
        </table>
        <div class="c10-tot" id="c10-tot-${fieldId}-${gi}">${_c10TotHtml(g)}</div>
        ${_addRowH(`App.onC10AddMisura('${fieldId}',${gi})`, 'Aggiungi attrezzatura')}
      </div>

      <div class="c10-postazioni-section">
        <div class="c10-subsec-hdr">Risultati del gruppo</div>
        <div id="c10-res-${fieldId}-${gi}"><div class="c10-empty-hint">Calcolo…</div></div>
      </div>
      </div>
    </div>`;
  }

  function _c10Calc(fieldId, gi) {
    clearTimeout(_c10Timers[fieldId + gi]);
    _c10Timers[fieldId + gi] = setTimeout(async () => {
      const ed = state.formValues[fieldId]; const g = ed && ed.gruppi_omogenei[gi];
      const box = document.getElementById(`c10-res-${fieldId}-${gi}`);
      if (!g || !box) return;
      const r = await call('cap10_calcola', g.misure || []);
      const badge = document.getElementById(`c10-badge-${fieldId}-${gi}`);
      if (!r || !r.ok || r.lex === null || r.lex === undefined) {
        box.innerHTML = `<div class="c10-empty-hint">${r && r.error ? escHtml(r.error) : 'Inserisci almeno una misurazione per vedere i risultati.'}</div>`;
        if (badge) badge.style.display = 'none';
        return;
      }
      const liv = C10_LIVELLI.includes(g.rischio_manuale) ? g.rischio_manuale : r.rischio;
      if (badge) { badge.style.display = ''; badge.textContent = 'Rischio ' + liv; }
      const th = t => `<th style="background:var(--gray-50);padding:6px 8px;border:1px solid var(--gray-200);text-align:center">${t}</th>`;
      const td = (t, b) => `<td style="padding:6px 8px;border:1px solid var(--gray-100);text-align:center;${b ? 'font-weight:700;color:var(--blue-800)' : ''}">${t}</td>`;
      const dpiRows = (r.dpi || []).map(d => `<tr>${td(d.n)}${td(escHtml(d.attrezzatura))}${td(_c10f(d.laeq_m))}${td(d.lceq_m === null ? '' : _c10f(d.lceq_m))}${td(_c10f(d.laeq_dpi))}${td(d.stima)}</tr>`).join('');
      const optsR = ['<option value="">Automatico (' + r.rischio + ')</option>']
        .concat(C10_LIVELLI.map(l => `<option value="${l}"${g.rischio_manuale === l ? ' selected' : ''}>${l}</option>`)).join('');
      const allerta = r.lex > 87
        ? `<div style="background:#fdecea;border:1.5px solid #c0392b;color:#c0392b;border-radius:8px;padding:8px 12px;margin-bottom:8px;font-weight:700;font-size:13px">⚠ ATTENZIONE: L<sub>EX,8h</sub> = ${_c10f(r.lex)} dBA — supera 87 dBA</div>` : '';
      box.innerHTML = `
        ${allerta}
        ${r.troncato ? '<div class="c10-empty-hint">Attenzione: oltre 30 attrezzature, le ultime non sono calcolate.</div>' : ''}
        ${r.insufficienti ? '<div class="c10-empty-hint">Attenzione: con il massimo SNR cercato restano righe «Insufficiente».</div>' : ''}
        <div class="c10-subsec-desc">Riepilogo L<sub>EX,8h</sub> (foglio 3)</div>
        <table class="c10-meas-table"><thead><tr>${th('L<sub>EX,8h</sub> [dBA]')}${th('U(L<sub>EX,8h</sub>) [dBA]')}${th("L'<sub>EX,8h</sub> [dBA]")}${th('P<sub>peak</sub> max [dBC]')}</tr></thead>
          <tbody><tr>${td(_c10f(r.lex))}${td(_c10f(r.U))}${td(_c10f(r.lex_p), 1)}${td(_c10f(r.ppeak), 1)}</tr></tbody></table>
        <div class="c10-subsec-desc c10-mt">Verifica DPI — metodo SNR = <b>${r.snr}</b> dB (foglio 4)</div>
        <table class="c10-meas-table"><thead><tr>${th('#')}${th('Attrezzatura')}${th('L<sub>Aeq,m</sub>')}${th('L<sub>Ceq,m</sub>')}${th("L'<sub>Aeq,m</sub>")}${th('Stima protezione')}</tr></thead>
          <tbody>${dpiRows}</tbody></table>
        <div class="c10-subsec-desc c10-mt">Riepilogo con DPI (foglio 5)</div>
        <table class="c10-meas-table"><thead><tr>${th('L<sub>EX,8h</sub> [dBA]')}${th("L'<sub>EX,8h</sub> SNR [dBA]")}${th('U(L<sub>EX,8h</sub>) [dBA]')}${th("L'<sub>EX,8hmax</sub> SNR [dBA]")}${th('P<sub>peak</sub> max [dBC]')}</tr></thead>
          <tbody><tr>${td(_c10f(r.lex))}${td(_c10f(r.lex_snr))}${td(_c10f(r.U))}${td(_c10f(r.lex_snr_max), 1)}${td(_c10f(r.ppeak))}</tr></tbody></table>
        <div class="c10-row c10-mt">
          <label class="c10-lbl">Rischio residuo (§6.2)</label>
          <select class="c10-sel" onchange="App.onC10Rischio('${fieldId}',${gi},this.value)">${optsR}</select>
          <span class="c10-classe" style="margin:0">${liv}</span>
        </div>`;
    }, 250);
  }

  /* ── Event handlers cap10 ────────────────────────────────────────────── */

  function onC10Fonometro(fieldId, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.fonometro_tipo = val;
    ed.strumenti_custom = String(val).startsWith('CUSTOM_') ? _strCustom('fonometri').filter(x => x.id === val) : [];
    _c10Rebuild(fieldId);
  }

  function onC10GruppoField(fieldId, gi, key, value) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi_omogenei[gi]; if (!g) return;
    g[key] = value;
    if (key === 'sostanze_ototossiche' || key === 'vibrazioni' || key === 'nome') _c10Rebuild(fieldId, gi);
    else saveChapterDraft();
  }

  function onC10AddGruppo(fieldId) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.gruppi_omogenei.push(_c10DefaultGruppo(ed.gruppi_omogenei.length + 1, ''));
    _c10Rebuild(fieldId, ed.gruppi_omogenei.length - 1);
  }

  function onC10RemoveGruppo(fieldId, gi) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.gruppi_omogenei.splice(gi, 1);
    ed.gruppi_omogenei.forEach((g, i) => { g.id = i + 1; });
    _c10Rebuild(fieldId);
  }

  function onC10AddMisura(fieldId, gi) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi_omogenei[gi]; if (!g) return;
    if (!Array.isArray(g.misure)) g.misure = [];
    g.misure.push(_c10DefaultMisura());
    _c10Rebuild(fieldId, gi);
  }

  function onC10RemoveMisura(fieldId, gi, mi) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi_omogenei[gi]; if (!g) return;
    g.misure.splice(mi, 1);
    _c10Rebuild(fieldId, gi);
  }

  function onC10Misura(fieldId, gi, mi, key, value) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const m = ed.gruppi_omogenei[gi] && ed.gruppi_omogenei[gi].misure[mi];
    if (!m) return;
    m[key] = key === 'attrezzatura' ? value : (value === '' ? '' : parseFloat(value));
    if (typeof m[key] === 'number' && isNaN(m[key])) m[key] = '';
    const _vn = document.getElementById(`c10-vn-${fieldId}-${gi}-${mi}`);
    if (_vn) { const t = _c10VuotiTxt(m); _vn.hidden = !t; const sp = _vn.querySelector('span'); if (sp) sp.textContent = t; }
    saveChapterDraft();
    _c10UpdTot(fieldId, gi);
    _c10Calc(fieldId, gi);
  }

  function onC10Rischio(fieldId, gi, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi_omogenei[gi]; if (!g) return;
    g.rischio_manuale = val || '';
    saveChapterDraft();
    _c10Calc(fieldId, gi);
  }

  function onC10Prescrizione(fieldId, key, checked) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    if (!ed.prescrizioni) ed.prescrizioni = {};
    ed.prescrizioni[key] = checked;
    saveChapterDraft();
  }

  function toggleC10Gruppo(fieldId, gi) {
    const body = document.querySelector(`#c10-g-${fieldId}-${gi} .c10-gruppo-body`);
    if (!body) return;
    const isOpen = body.classList.toggle('open');
    const icon = document.querySelector(`#c10-g-${fieldId}-${gi} .c10-toggle-icon`);
    if (icon) icon.innerHTML = ic(isOpen ? 'chevron_up' : 'chevron_down', 13);
  }

  /* ── Cap7 — Movimenti Ripetitivi (OCRA) ────────────────────────────── */


  function initCap7Editor(fieldId, data) {
    // Nuovo modello: per ogni gruppo omogeneo il tecnico sceglie le schede
    // (attività) dal catalogo MODELLI MOVIMENTI RIPETUTI (≥1 per gruppo).
    // Lista gruppi SEMPRE dal JSON vivo (self-healing); le schede scelte dal
    // tecnico si conservano per nome gruppo. Evita il falso "Nessun gruppo".
    // VALUTAZIONE MISTA: l'editor a modelli mostra SOLO i gruppi a valutazione
    // 'template' (quelli 'approfondita' hanno le schede libere, non il catalogo).
    const gruppi = _mergeGruppiFromJson(data, 'schede', 'mr', 'movimenti_ripetitivi',
      g => _cap6ModoGruppo(g && g.nome, 'movimenti_ripetitivi') !== 'libera');
    state.formValues[fieldId] = { gruppi };
    if (!Array.isArray(state.mvrCatalog) || !state.mvrCatalog.length) {
      state.mvrCatalog = [];
      call('get_mvr_catalog').then(cat => {
        state.mvrCatalog = Array.isArray(cat) ? cat : [];
        _c7Rerender(fieldId);
      }).catch(() => { state.mvrCatalog = []; _c7Rerender(fieldId); });
    }
  }

  function _c7Rerender(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (!outer) return;
    outer.innerHTML = buildCap7Editor(fieldId, state.formValues[fieldId])
      + `<div id="cap7-native-${fieldId}" class="cap6-native"><div class="cap14-note">Caricamento schede OCRA…</div></div>`;
    setTimeout(() => _loadCap7Native(fieldId), 0);
  }

  /* Approccio movimenti ripetitivi del JSON (speculare al backend _cap7_modalita):
     'template' | 'approfondita' (valutazione libera) | 'misto' | 'vuoto'. */
  function _cap7Modalita() {
    const mr = (state.jsonRaw && state.jsonRaw.movimenti_ripetitivi) || {};
    const vals = new Set();
    const modal = mr.modalita_gruppi;
    if (modal && typeof modal === 'object') {
      Object.values(modal).forEach(v => vals.add(String(v).trim().toLowerCase()));
    }
    (mr.valutazioni_gruppi || []).forEach(vg => {
      const t = String((vg && vg.tipo_valutazione) || '').trim().toLowerCase();
      if (t) vals.add(t);
    });
    const hasLista = Array.isArray(mr.valutazioni_lista) && mr.valutazioni_lista.length > 0;
    const hasTemplate = vals.has('template');
    const hasAppro = ['approfondita', 'libera', 'completa', 'approfondito'].some(k => vals.has(k)) || hasLista;
    if (hasTemplate && hasAppro) return 'misto';
    if (hasTemplate) return 'template';
    if (hasAppro) return 'approfondita';
    if (Array.isArray(mr.gruppi_selezionati) && mr.gruppi_selezionati.length) return 'template';
    return 'vuoto';
  }

  function _cap7Banner(mod) {
    if (mod === 'approfondita') {
      return _apprBanner('libera', 'Valutazione libera',
        'Il tecnico esterno ha valutato <b>a mano</b> frequenza, forza e postura: le schede OCRA qui sotto partono da quei giudizi (punteggi da correggere).',
        `<p><b>Cosa significa.</b> Per i movimenti ripetitivi degli arti superiori, il tecnico del sopralluogo ha descritto l'attività in modo qualitativo: frequenza (bassa/media/alta), forza (moderata/forte/intensa) e postura (neutra/incongrua per spalla, gomito, polso e mano).</p>
         <p><b>Cosa devi fare tu.</b> Il software traduce quei giudizi in punteggi OCRA <i>di partenza</i>: controllali e correggili dove serve. Attenzione: il tecnico non fornisce i moltiplicatori di <b>recupero</b> e <b>durata</b> né i <b>fattori complementari</b> — impostali tu in base al turno. L'indice OCRA per l'arto destro e sinistro e il livello di rischio si aggiornano dal vivo.</p>
         <p><b>Cosa succede in automatico.</b> In esportazione la scheda OCRA (check-list, indici, livello di rischio, misure) è disegnata in modo nativo nel Word, senza Excel.</p>`);
    }
    if (mod === 'template') {
      return _apprBanner('template', 'Valutazione a modelli',
        'Il tecnico esterno ha indicato <b>attività standard</b>: scegli qui sotto le schede corrispondenti. I calcoli OCRA sono già pronti nei modelli.',
        `<p><b>Cosa significa.</b> Il tecnico del sopralluogo ha indicato il <i>tipo</i> di attività ripetitiva svolta (es. «asciugatura capelli», «confezionamento», «attività di cassa»).</p>
         <p><b>Cosa devi fare tu.</b> Apri ogni gruppo omogeneo e seleziona, dal catalogo, le schede delle attività svolte dal cliente. Ogni scheda contiene già la check-list OCRA compilata con i punteggi validati. Puoi scegliere più schede per lo stesso gruppo.</p>
         <p><b>Cosa succede in automatico.</b> In esportazione il software legge i valori OCRA dal modello (indice arto destro e sinistro, livello di rischio) e disegna la scheda nel Word, senza aprire Excel.</p>`);
    }
    if (mod === 'misto') {
      return _apprBanner('misto', 'Valutazione mista',
        'Alcuni gruppi a <b>modelli di catalogo</b>, altri a <b>valutazione libera</b>. Gestisci qui sotto i gruppi a modelli; gli altri sono già compilati.',
        `<p><b>Cosa significa.</b> Il tecnico esterno ha usato approcci diversi a seconda del gruppo omogeneo: per alcuni ha scelto modelli standard, per altri ha descritto l'attività a mano.</p>
         <p><b>Cosa devi fare tu.</b> Usa la maschera di selezione qui sotto per i gruppi a modelli; le schede OCRA dei gruppi a valutazione libera partono dai giudizi del tecnico — controllale e completa i fattori mancanti.</p>
         <p><b>Cosa succede in automatico.</b> In esportazione tutte le schede vengono disegnate in modo nativo nel Word, senza Excel.</p>`);
    }
    return _apprBanner('vuoto', 'Nessun dato',
      'Il file non contiene dati di <b>movimenti ripetitivi</b>: puoi comunque scegliere un <b>template</b> o aggiungere una <b>valutazione specifica</b>.',
      `<p>Il tecnico esterno non ha compilato la sezione sui movimenti ripetitivi degli arti superiori. Se il rischio non è presente per questo cliente, il capitolo può restare senza schede OCRA.</p>
       <p><b>Se il rischio c'è puoi comunque procedere da qui:</b> scegli i <b>modelli (template)</b> per ogni gruppo omogeneo, oppure usa <b>«Aggiungi valutazione specifica»</b> in fondo per compilare tu una scheda OCRA.</p>`);
  }

  function buildCap7Editor(fieldId, data) {
    const mod = _cap7Modalita();
    const banner = _cap7Banner(mod);
    const ed = state.formValues[fieldId] || { gruppi: [] };
    const gruppi = ed.gruppi || [];
    const cat = state.mvrCatalog;

    // VALUTAZIONE LIBERA: la maschera di catalogo NON compare; le schede OCRA
    // (box nativo qui sotto) sono costruite dai dati del tecnico.
    if (mod === 'approfondita') {
      return `<div class="c6-editor" id="c7-editor-${fieldId}">${banner}</div>`;
    }

    if (!Array.isArray(cat)) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Caricamento catalogo schede…</div></div>`;
    }
    if (!cat.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Catalogo schede non trovato nella cartella dei modelli (sottocartella <code>MODELLI MOVIMENTI RIPETUTI/</code>). Controlla la cartella dei template.</div></div>`;
    }
    if (!gruppi.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Nessun gruppo omogeneo nel JSON del cliente: non è possibile assegnare le schede.</div></div>`;
    }

    const tot = gruppi.reduce((a, g) => a + (g.schede || []).length, 0);
    return `<div class="c6-editor" id="c7-editor-${fieldId}">${banner}
      ${_alertH('info', '', `Apri ogni <b>gruppo omogeneo</b>: sotto trovi le <b>informazioni scritte dal tecnico esterno</b> per aiutarti a scegliere. Seleziona le <b>schede</b> (attività) dei movimenti ripetitivi svolti: in esportazione il foglio OCRA del modello è disegnato in modo nativo nel Word. Ogni gruppo può avere più schede.`)}
      ${gruppi.map((g, gi) => _buildC7Gruppo(fieldId, gi, g, cat)).join('')}
      <div class="c6-tot">Totale: <b>${tot}</b> scheda/e selezionata/e</div>
    </div>`;
  }

  // Stato aperto/chiuso dei gruppi: lo decide l'utente (non si riapre da solo il primo G.O.)
  const _grpOpen = { c7: null, c6b: null };
  function grpOpenToggle(kind, el) {
    const ed = el.closest('.c6-editor') || document;
    _grpOpen[kind] = new Set([...ed.querySelectorAll('details.c6-gruppo[data-num]')]
      .filter(d => d.open).map(d => d.dataset.num));
  }
  function _grpIsOpen(kind, g, nSel) {
    return _grpOpen[kind] ? _grpOpen[kind].has(String(g.numero)) : nSel > 0;
  }

  function _buildC7Gruppo(fieldId, gi, g, cat) {
    const sel = g.schede || [];
    const open = _grpIsOpen('c7', g, sel.length) ? ' open' : '';
    return `<details class="c6-gruppo"${open} data-num="${escAttr(String(g.numero))}" ontoggle="App.grpOpenToggle('c7', this)">
      <summary class="c6-gruppo-hdr">
        <span class="c6-gruppo-tit"><b>Gruppo ${g.numero}</b> — ${escHtml(g.nome || '')}</span>
        <span class="c6-gruppo-badge${sel.length ? ' on' : ''}">${sel.length} scheda/e</span>
      </summary>
      <div class="c6-sec-wrap">
      ${_secOpen('blue', 'file_text', 'Informazioni del tecnico', 'Mansione e attività indicate nel sopralluogo')}
      ${_c7InfoPanel(g)}
      ${_secClose()}
      ${_secOpen('green', 'check', 'Schede dei movimenti ripetitivi', 'Includi le attività svolte dal gruppo')}
      <div class="c6-mov-list">
        ${cat.map(s => {
          const on = sel.includes(s.key);
          return `<div class="c6-mov-row${on ? ' active' : ''}">
            <div class="c6-mov-name">${escHtml(s.nome)}</div>
            <div class="c6-mov-vars">
              <button type="button" class="c6-var-chip${on ? ' on' : ''}"
                onclick="App.onC7SchedaToggle('${fieldId}',${gi},'${escAttr(s.key)}')">${on ? 'Inclusa' : 'Includi'}</button>
            </div>
          </div>`;
        }).join('')}
      </div>
      ${_secClose()}
      </div>
    </details>`;
  }

  function onC7SchedaToggle(fieldId, gi, key) {
    const ed = state.formValues[fieldId];
    if (!ed || !ed.gruppi || !ed.gruppi[gi]) return;
    const g = ed.gruppi[gi];
    if (!Array.isArray(g.schede)) g.schede = [];
    const i = g.schede.indexOf(key);
    if (i >= 0) g.schede.splice(i, 1);
    else g.schede.push(key);
    _c7Rerender(fieldId);
    saveChapterDraft();
  }

  /* ── Cap6B — Traino e Spinta: editor a MODELLI (catalogo TRAINO E SPINTA) ──
     Per ogni gruppo omogeneo il tecnico sceglie i modelli (carriola, carrelli e
     roll 5/30 min…). In esportazione il Word del modello resta INTATTO: il
     software aggiunge solo numero scheda, gruppo omogeneo, sesso (dal JSON) e la
     tabella di calcolo letta dal foglio del modello. */
  function initCap6bEditor(fieldId, data) {
    // Solo i gruppi NON a valutazione libera; numero = indice nel JSON.
    const gruppi = _mergeGruppiFromJson(data, 'modelli', 'tras', 'traino_spinta',
      g => _cap6ModoGruppo(g && g.nome, 'traino_spinta') !== 'libera');
    state.formValues[fieldId] = { gruppi };
    if (!Array.isArray(state.trasCatalog) || !state.trasCatalog.length) {
      state.trasCatalog = [];
      call('get_tras_catalog').then(cat => {
        state.trasCatalog = Array.isArray(cat) ? cat : [];
        _c6bRerender(fieldId);
      }).catch(() => { state.trasCatalog = []; _c6bRerender(fieldId); });
    }
  }

  function _c6bRerender(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (!outer) return;
    outer.innerHTML = buildCap6bEditor(fieldId, state.formValues[fieldId])
      + `<div id="cap6b-native-${fieldId}" class="cap6-native"><div class="cap14-note">Caricamento schede traino e spinta…</div></div>`;
    setTimeout(() => _loadCap6bNative(fieldId), 0);
  }

  // Sesso/età dichiarati nel JSON per un gruppo (traino_spinta.gruppi_selezionati).
  function _c6bDemoJson(nome) {
    const ts = (state.jsonRaw && state.jsonRaw.traino_spinta) || {};
    const sessi = new Set(), eta = new Set();
    (ts.gruppi_selezionati || []).forEach(x => {
      if (!x || x.gruppo_nome !== nome) return;
      String(x.genere || '').toUpperCase().split('').forEach(c => { if (c === 'M' || c === 'F') sessi.add(c); });
      (Array.isArray(x.eta) ? x.eta : []).forEach(e => eta.add(String(e)));
    });
    const etaLbl = { '20_45': '20-45 anni', 'sotto_20': 'sotto i 20', 'sopra_45': 'oltre i 45', 'oltre_45': 'oltre i 45' };
    return {
      sesso: sessi.size === 2 ? 'Maschi e femmine' : sessi.has('M') ? 'Maschi' : sessi.has('F') ? 'Femmine' : '',
      eta: [...eta].map(e => etaLbl[e] || e.replace(/_/g, ' '))
    };
  }

  /* Approccio Traino e Spinta del JSON (speculare a _cap6b_modalita backend). */
  function _cap6bModalita() {
    const tr = (state.jsonRaw && state.jsonRaw.traino_spinta) || {};
    const nomi = new Set();
    (tr.valutazioni_gruppi || []).forEach(vg => { if (vg && vg.gruppo_nome) nomi.add(vg.gruppo_nome); });
    const vals = new Set([...nomi].map(n => _cap6ModoGruppo(n, 'traino_spinta')).filter(Boolean));
    const hasSchede = (tr.schede || []).some(sc => {
      const m = (sc && sc.mansioni) || [];
      return !(m.length && m.every(x => _cap6ModoGruppo(x, 'traino_spinta') === 'template'));
    });
    const hasTemplate = vals.has('template');
    const hasAppro = vals.has('libera') || hasSchede;
    if (hasTemplate && hasAppro) return 'misto';
    if (hasTemplate) return 'template';
    if (hasAppro) return 'approfondita';
    if (Array.isArray(tr.gruppi_selezionati) && tr.gruppi_selezionati.length) return 'template';
    return 'vuoto';
  }

  function _cap6bBanner(mod) {
    if (mod === 'approfondita') {
      return _apprBanner('libera', 'Valutazione libera',
        'Il tecnico esterno ha descritto <b>a mano</b> le azioni di traino e spinta (altezza mani, distanza, frequenza): le schede qui sotto partono da quei dati.',
        `<p><b>Cosa significa.</b> Per ogni attività il tecnico ha indicato altezza delle mani da terra, distanza percorsa e frequenza delle azioni. Il software ricava dalla tabella di Snook e Ciriello le forze raccomandate (iniziale e di mantenimento).</p>
         <p><b>Cosa devi fare tu.</b> Le <b>forze misurate</b> (F.I. e F.M., in kg, col dinamometro) e gli <b>arti utilizzati</b> non sono nel file: inseriscili tu. Se la riga della tabella scelta in automatico non è adatta, puoi cambiarla (altezza, distanza, frequenza). Gli indici IRi e IRm si aggiornano dal vivo.</p>
         <p><b>Cosa succede in automatico.</b> In esportazione ogni scheda è disegnata in modo nativo nel Word, senza Excel.</p>`);
    }
    if (mod === 'misto') {
      return _apprBanner('misto', 'Valutazione mista',
        'Alcuni gruppi a <b>modelli di catalogo</b>, altri a <b>valutazione libera</b>. Scegli qui i modelli; sotto trovi le schede libere da completare.',
        `<p><b>Cosa significa.</b> Il tecnico esterno ha usato approcci diversi a seconda del gruppo omogeneo: modelli standard per alcuni, descrizione a mano per altri.</p>
         <p><b>Cosa devi fare tu.</b> Per i gruppi a modelli includi i modelli corrispondenti. Per i gruppi a valutazione libera completa le schede in fondo (forze misurate, arti utilizzati).</p>
         <p><b>Cosa succede in automatico.</b> In esportazione le schede libere sono numerate per prime, poi i modelli; tutto è disegnato nel Word senza aprire Excel.</p>`);
    }
    if (mod === 'vuoto') {
      return _apprBanner('vuoto', 'Nessun dato',
        'Il file non contiene dati di <b>traino e spinta</b>: puoi comunque scegliere un modello o aggiungere una <b>valutazione specifica</b>.',
        `<p>Il tecnico esterno non ha compilato la sezione. Se il rischio non è presente per questo cliente, il capitolo può restare senza schede. Altrimenti scegli i <b>modelli</b> per ogni gruppo oppure usa <b>«Aggiungi valutazione specifica»</b> in fondo.</p>`);
    }
    return _apprBanner('template', 'Valutazione a modelli',
      'Scegli, per ogni gruppo, i <b>modelli di traino e spinta</b> corrispondenti alle attività. Scheda, caselle e misure sono già nel modello.',
      `<p><b>Cosa significa.</b> Ogni modello (es. «Carriola», «Carrelli e roll 5 min») contiene una scheda movimentazione carichi già valutata e un foglio di calcolo validato con le forze misurate e raccomandate (indici IRi e IRm).</p>
       <p><b>Cosa devi fare tu.</b> Apri ogni gruppo omogeneo e includi i modelli che corrispondono alle attività reali. Lo stesso modello scelto su più gruppi compare una sola volta nel documento, con tutti i gruppi indicati.</p>
       <p><b>Cosa succede in automatico.</b> Il modello viene riportato <b>senza modifiche</b>. Il software compila soltanto i campi vuoti: numero della scheda, gruppo omogeneo e sesso degli operatori (letto dal file del cliente), e disegna la tabella di calcolo nel Word senza aprire Excel.</p>`);
  }

  function _c6bInfoPanel(g) {
    const raw = _gruppoRawByName(g.nome) || {};
    const hasRisk = !!(raw.rischi && raw.rischi.traino_spinta) || !!g.tras;
    const demo = _c6bDemoJson(g.nome);
    const demoHtml = (demo.sesso || demo.eta.length) ? `<div class="c6-info-kv">
        <span class="c6-info-k">Dal file del cliente</span>
        <span class="c6-info-v">${[demo.sesso ? 'sesso: ' + demo.sesso : '', demo.eta.length ? 'età: ' + demo.eta.join(', ') : ''].filter(Boolean).map(escHtml).join(' · ')}</span></div>`
      : `<div class="c6-info-none">Il file non indica sesso/età per questo gruppo: nella scheda comparirà «Maschi e femmine» con i calcoli di entrambi.</div>`;
    return `<div class="c6-info">${_gruppoInfoHead(raw, 'Rischio traino e spinta segnalato', hasRisk)}${demoHtml}</div>`;
  }

  function buildCap6bEditor(fieldId, data) {
    const mod = _cap6bModalita();
    const banner = _cap6bBanner(mod);
    if (mod === 'approfondita') {          // solo valutazione libera: niente catalogo
      return `<div class="c6-editor" id="c6b-editor-${fieldId}">${banner}</div>`;
    }
    const ed = state.formValues[fieldId] || { gruppi: [] };
    const gruppi = ed.gruppi || [];
    const cat = state.trasCatalog;
    if (!Array.isArray(cat)) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Caricamento catalogo modelli…</div></div>`;
    }
    if (!cat.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Catalogo modelli non trovato nella cartella dei template (sottocartella <code>TRAINO E SPINTA/</code>). Controlla la cartella dei template.</div></div>`;
    }
    if (!gruppi.length) {
      return `<div class="c6-editor">${banner}<div class="c6-empty">Nessun gruppo omogeneo nel JSON del cliente: non è possibile assegnare i modelli.</div></div>`;
    }
    const tot = gruppi.reduce((a, g) => a + (g.modelli || []).length, 0);
    return `<div class="c6-editor" id="c6b-editor-${fieldId}">${banner}
      ${_alertH('info', '', `Apri ogni <b>gruppo omogeneo</b> e includi i <b>modelli</b> di traino/spinta svolti. Senza nessun modello selezionato il capitolo mantiene la scheda d'esempio del template, da completare a mano.`)}
      ${gruppi.map((g, gi) => _buildC6bGruppo(fieldId, gi, g, cat)).join('')}
      <div class="c6-tot">Totale: <b>${tot}</b> modello/i selezionato/i</div>
    </div>`;
  }

  function _buildC6bGruppo(fieldId, gi, g, cat) {
    const sel = g.modelli || [];
    const open = _grpIsOpen('c6b', g, sel.length) ? ' open' : '';
    return `<details class="c6-gruppo"${open} data-num="${escAttr(String(g.numero))}" ontoggle="App.grpOpenToggle('c6b', this)">
      <summary class="c6-gruppo-hdr">
        <span class="c6-gruppo-tit"><b>Gruppo ${g.numero}</b> — ${escHtml(g.nome || '')}</span>
        <span class="c6-gruppo-badge${sel.length ? ' on' : ''}">${sel.length} modello/i</span>
      </summary>
      ${_c6bInfoPanel(g)}
      <div class="c6-mov-hdr">Seleziona i modelli di traino e spinta svolti</div>
      <div class="c6-mov-list">
        ${cat.map(m => {
          const on = sel.includes(m.key);
          return `<div class="c6-mov-row${on ? ' active' : ''}">
            <div class="c6-mov-name">${escHtml(m.nome)}</div>
            <div class="c6-mov-vars">
              <button type="button" class="c6-var-chip${on ? ' on' : ''}"
                onclick="App.onC6bModelloToggle('${fieldId}',${gi},'${escAttr(m.key)}')">${on ? 'Incluso' : 'Includi'}</button>
            </div>
          </div>`;
        }).join('')}
      </div>
    </details>`;
  }

  function onC6bModelloToggle(fieldId, gi, key) {
    const ed = state.formValues[fieldId];
    if (!ed || !ed.gruppi || !ed.gruppi[gi]) return;
    const g = ed.gruppi[gi];
    if (!Array.isArray(g.modelli)) g.modelli = [];
    const i = g.modelli.indexOf(key);
    if (i >= 0) g.modelli.splice(i, 1);
    else g.modelli.push(key);
    _c6bRerender(fieldId);
    saveChapterDraft();
  }

  // ── Cap6B — valutazione LIBERA: schede Traino e Spinta native (Snook e Ciriello) ──
  const C6B_ALT = [145, 95, 65];
  const C6B_DIST = [2, 7.5, 15, 30, 45, 60];
  const _c6bn = x => { const f = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(f) ? null : f; };
  const _c6bIr = v => v == null ? '—' : v.toFixed(2).replace('.', ',');
  const _c6bIt = v => v == null ? '—' : (Math.round(v * 100) / 100).toString().replace('.', ',');
  function _c6bFreqLbl(sec) {
    const L = (state.cap6bTab && state.cap6bTab.freq_label) || {};
    if (L[String(sec)]) return L[String(sec)];
    const v = _c6bn(sec); if (v == null) return '—';
    return v < 60 ? `${_c6bIt(v)} s` : v < 3600 ? `${_c6bIt(v / 60)} min` : `${_c6bIt(v / 3600)} h`;
  }
  function _c6bFreqs(d) {
    return ((state.cap6bTab && state.cap6bTab.colonne) || []).filter(c => c[0] === d).map(c => c[1]);
  }
  function _c6bBandH(h) {
    h = _c6bn(h); if (h == null) return 95;
    return C6B_ALT.reduce((a, b) => Math.abs(b - h) < Math.abs(a - h) ? b : a);
  }
  function _c6bBandD(d) {
    d = _c6bn(d); if (d == null) return 7.5;
    for (const b of C6B_DIST) if (d <= b) return b;
    return C6B_DIST[C6B_DIST.length - 1];
  }
  function _c6bBandF(f, d) {
    const ok = _c6bFreqs(d); f = _c6bn(f);
    if (!ok.length) return null;
    if (f == null || f <= 0) return ok[Math.floor(ok.length / 2)];
    return ok.reduce((a, b) => Math.abs(Math.log(b) - Math.log(f)) < Math.abs(Math.log(a) - Math.log(f)) ? b : a);
  }
  function _c6bBande(s) {
    const h = _c6bn(s.h_band) || _c6bBandH(s.altezza_mani_cm);
    const d = _c6bn(s.d_band) || _c6bBandD(s.distanza_m);
    const fb = _c6bn(s.f_band);
    const f = (fb && _c6bFreqs(d).includes(fb)) ? fb : _c6bBandF(s.frequenza_sec, d);
    return { h, d, f };
  }
  function _c6bRac(tipo, sx, b) {
    const T = state.cap6bTab || {};
    const col = (T.colonne || []).findIndex(c => c[0] === b.d && c[1] === b.f);
    const t = (T.pesi || {})[`${tipo}_${sx}_${b.h}`];
    return (t && col >= 0) ? [t[0][col], t[1][col]] : [null, null];
  }
  function _c6bTipi(m) {
    m = String(m || '').toLowerCase();
    const sp = m.includes('spint'), tr = m.includes('train');
    return sp && !tr ? ['SPINTA'] : tr && !sp ? ['TRAINO'] : ['SPINTA', 'TRAINO'];
  }
  function _c6bSessi(x) {
    x = String(x || '').trim().toUpperCase();
    if (!x || ['E', 'MF', 'FM', 'ENTRAMBI', 'M F'].includes(x)) return ['M', 'F'];
    return [x.startsWith('M') ? 'M' : 'F'];
  }

  async function _loadCap6bNative(fieldId) {
    const box = document.getElementById(`cap6b-native-${fieldId}`);
    if (!box) return;
    const jp = state.currentClient?.json_path;
    if (!jp) { box.innerHTML = ''; return; }
    let r;
    try { r = await call('get_cap6b_schede', jp); } catch (e) { r = null; }
    if (!r || !r.ok) { box.innerHTML = `<div class="cap14-note">${escHtml(r?.error || 'Schede non disponibili')}</div>`; return; }
    state.cap6bSchede = r.schede || [];
    state.cap6bTab = r.tabella || {};
    _renderCap6bNative(fieldId);
  }

  function _renderCap6bNative(fieldId) {
    const box = document.getElementById(`cap6b-native-${fieldId}`);
    if (!box) return;
    const mod = _cap6bModalita();
    const schede = state.cap6bSchede || [];
    let head = '';
    if (schede.length) {
      head = `<div class="c6n-misure-note">Dati di partenza dal tecnico esterno (o inseriti dal back office). Inserisci le <b>forze misurate</b> e gli <b>arti utilizzati</b>: le forze raccomandate e gli indici si aggiornano dal vivo e <b>le modifiche si salvano da sole</b>.</div>`;
    } else if (mod === 'template') {
      head = `<div class="cap14-note">I modelli scelti vengono disegnati nel Word in fase di esportazione, con i valori del foglio del modello.</div>`;
    }
    box.innerHTML = head
      + schede.map((s, i) => _cap6bSchedaHtml(s, i)).join('')
      + _cap6bAddHtml(fieldId)
      + `<div style="margin:6px 0"><button type="button" class="btn btn-ghost btn-sm" onclick="App.cap6bRipristina('${fieldId}')">↺ Ripristina le schede originali</button></div>`;
    schede.forEach((s, i) => _cap6bUpdateRes(i));
  }

  let _c6bSaveT = null;
  function _cap6bNativeSave() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_c6bSaveT);
    _c6bSaveT = setTimeout(() =>
      call('salva_cap6b_schede', jp, state.cap6bSchede || []).catch(() => {}), 500);
  }
  function _cap6bFieldId() {
    const el = document.querySelector('[id^="cap6b-native-"]');
    return el ? el.id.replace('cap6b-native-', '') : 'cap6b_editor';
  }

  function _cap6bAddHtml(fieldId) {
    const opts = _availableGroupNames().map(n => `<option value="${escAttr(n)}">${escHtml(n)}</option>`).join('');
    return `<div class="c7n-add">
      ${_addBlockH(`App.cap6bToggleAdd('${fieldId}')`, 'Aggiungi valutazione specifica')}
      <div class="c7n-add-form" id="c6bn-add-${fieldId}" hidden>
        <div class="c6n-row2">
          <label class="c6n-f"><span>Gruppo omogeneo</span>
            <select id="c6ba-gr-${fieldId}">${opts || '<option value="">—</option>'}</select></label>
          <label class="c6n-f"><span>Sesso operatori</span>
            <select id="c6ba-sx-${fieldId}"><option value="E">Maschi e femmine</option><option value="M">Maschi</option><option value="F">Femmine</option></select></label>
          <label class="c6n-f"><span>Azione</span>
            <select id="c6ba-mo-${fieldId}"><option value="entrambi">Spinta e traino</option><option value="spinta">Solo spinta</option><option value="traino">Solo traino</option></select></label>
        </div>
        <label class="c6n-f c6n-wide"><span>Attività / descrizione (facoltativa)</span>
          <input type="text" id="c6ba-de-${fieldId}" placeholder="Es. Spostamento carrelli portapezzi"></label>
        <div class="c7n-add-act">
          <button type="button" class="btn btn-primary" onclick="App.cap6bAggiungi('${fieldId}')">Aggiungi scheda</button>
          <button type="button" class="btn btn-ghost" onclick="App.cap6bToggleAdd('${fieldId}')">Annulla</button>
        </div>
      </div></div>`;
  }
  function cap6bToggleAdd(fieldId) {
    const f = document.getElementById(`c6bn-add-${fieldId}`);
    if (f) f.hidden = !f.hidden;
  }
  async function cap6bAggiungi(fieldId) {
    const jp = state.currentClient?.json_path;
    const v = id => (document.getElementById(`${id}-${fieldId}`) || {}).value || '';
    if (!jp) return;
    const r = await call('aggiungi_cap6b_valutazione', jp, v('c6ba-gr'), v('c6ba-de'), v('c6ba-sx'), v('c6ba-mo')).catch(() => null);
    if (r && r.ok) { toast('Scheda aggiunta: inserisci le forze misurate', 'success'); _loadCap6bNative(fieldId); }
    else toast((r && r.error) || 'Errore', 'error');
  }
  async function cap6bRimuovi(fieldId, sid) {
    const jp = state.currentClient?.json_path;
    if (!jp || !confirm('Eliminare questa scheda? (si può ripristinare con «Ripristina schede originali»)')) return;
    const r = await call('rimuovi_cap6b_valutazione', jp, sid).catch(() => null);
    if (r && r.ok) _loadCap6bNative(fieldId);
  }

  function _c6bNumIn(i, field, label, val, step) {
    return `<label class="c6n-f"><span>${label}</span>
      <input type="number" step="${step || 'any'}" value="${val == null ? '' : val}" oninput="App.onCap6bField(${i},'${field}',this.value)"></label>`;
  }

  function _cap6bBandsHtml(s, i) {
    const b = _c6bBande(s);
    const optH = `<option value="">Auto (${b.h} cm)</option>` + C6B_ALT.map(h => `<option value="${h}"${_c6bn(s.h_band) === h ? ' selected' : ''}>${h} cm</option>`).join('');
    const optD = `<option value="">Auto (${_c6bIt(b.d)} m)</option>` + C6B_DIST.map(d => `<option value="${d}"${_c6bn(s.d_band) === d ? ' selected' : ''}>${_c6bIt(d)} m</option>`).join('');
    const optF = `<option value="">Auto (${_c6bFreqLbl(b.f)})</option>` + _c6bFreqs(b.d).map(f => `<option value="${f}"${_c6bn(s.f_band) === f ? ' selected' : ''}>${_c6bFreqLbl(f)}</option>`).join('');
    return `<label class="c6n-f"><span>Altezza mani</span><select onchange="App.onCap6bField(${i},'h_band',this.value)">${optH}</select></label>
      <label class="c6n-f"><span>Distanza</span><select onchange="App.onCap6bField(${i},'d_band',this.value)">${optD}</select></label>
      <label class="c6n-f"><span>Azione ogni</span><select onchange="App.onCap6bField(${i},'f_band',this.value)">${optF}</select></label>`;
  }

  function _cap6bSchedaHtml(s, i) {
    const sel = (field, opts, cur) => `<select onchange="App.onCap6bField(${i},'${field}',this.value)">${opts.map(([v, l]) => `<option value="${v}"${String(cur) === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
    const sx = String(s.sesso || 'E').toUpperCase();
    const sxCur = ['M', 'F'].includes(sx) ? sx : 'E';
    const mo = String(s.modalita || 'entrambi').toLowerCase();
    const moCur = mo.includes('spint') && !mo.includes('train') ? 'spinta' : mo.includes('train') && !mo.includes('spint') ? 'traino' : 'entrambi';
    return `<section class="c6n-group" data-c6bi="${i}">
      <header class="c6n-group-hdr">
        <span class="c6n-group-tag">Scheda ${s.num || (i + 1)}</span>
        <span class="c6n-group-nome">${escHtml(s.gruppo_nome ? `Gruppo ${s.gruppo_label} — ${s.gruppo_nome}` : (s.gruppo_label ? `Gruppo ${s.gruppo_label}` : 'Gruppo omogeneo'))}</span>
        ${s.manuale ? `<span class="c6n-man-badge">Aggiunta dal back office</span>` : ''}
        <button type="button" class="c6n-group-tpl" onclick="App.cap6bRimuovi('${escAttr(_cap6bFieldId())}','${escAttr(s.id)}')">Elimina scheda</button>
      </header>
      ${_cap6VuotiHtml(s)}
      <div class="c6n-group-body">
        <div class="c6n-grid">
          <label class="c6n-f c6n-wide"><span>Attività / descrizione</span>
            <input type="text" value="${escAttr(s.descrizione || '')}" oninput="App.onCap6bField(${i},'descrizione',this.value)"></label>
          <label class="c6n-f"><span>Sesso operatori</span>${sel('sesso', [['E', 'Maschi e femmine'], ['M', 'Maschi'], ['F', 'Femmine']], sxCur)}</label>
          <label class="c6n-f"><span>Azione</span>${sel('modalita', [['entrambi', 'Spinta e traino'], ['spinta', 'Solo spinta'], ['traino', 'Solo traino']], moCur)}</label>
          ${_c6bNumIn(i, 'altezza_mani_cm', 'Altezza mani da terra (cm)', s.altezza_mani_cm)}
          ${_c6bNumIn(i, 'distanza_m', 'Distanza (m)', s.distanza_m)}
          ${_c6bNumIn(i, 'frequenza_sec', 'Azione ogni (secondi)', s.frequenza_sec)}
        </div>
        <div class="c6n-m"><b>Riga della tabella Snook e Ciriello</b> (scelta in automatico dai valori sopra, modificabile):</div>
        <div class="c6n-grid" id="c6b-bands-${i}">${_cap6bBandsHtml(s, i)}</div>
        <div class="c6b-blocks" id="c6b-blocks-${i}"></div>
      </div>
    </section>`;
  }

  /* Blocchi di calcolo (tipo × sesso): input forze misurate/arti + raccomandate e IR dal vivo. */
  function _cap6bUpdateRes(i) {
    const s = (state.cap6bSchede || [])[i];
    const el = document.getElementById('c6b-blocks-' + i);
    if (!s || !el) return;
    const b = _c6bBande(s);
    if (!s.misure || typeof s.misure !== 'object') s.misure = {};
    const rows = [];
    _c6bSessi(s.sesso).forEach(sx => _c6bTipi(s.modalita).forEach(tipo => {
      const k = `${tipo}_${sx}`;
      const m = s.misure[k] || {};
      const [fiR, fmR] = _c6bRac(tipo, sx, b);
      const fiM = _c6bn(m.fi), fmM = _c6bn(m.fm);
      const iri = (fiM != null && fiR) ? fiM / fiR : null;
      const irm = (fmM != null && fmR) ? fmM / fmR : null;
      const col = v => v == null ? '#8a97a5' : (v > 1 ? '#C0392B' : '#1F7A3D');
      const inp = (f, v, ph) => `<input type="number" step="any" placeholder="${ph}" value="${v == null ? '' : v}" oninput="App.onCap6bMis(${i},'${k}','${f}',this.value)">`;
      rows.push(`<div class="c6b-blk">
        <div class="c6b-blk-t">${tipo === 'SPINTA' ? 'Spinta' : 'Traino'} · ${sx === 'M' ? 'Maschi' : 'Femmine'} <span>Rif. scheda n. ${s.num}${sx}</span></div>
        <div class="c6b-blk-g">
          <label class="c6n-f"><span>F.I. misurata (kg)</span>${inp('fi', m.fi, 'kg')}</label>
          <label class="c6n-f"><span>F.M. misurata (kg)</span>${inp('fm', m.fm, 'kg')}</label>
          <label class="c6n-f"><span>Arti · F.I.</span>${inp('arti_fi', m.arti_fi == null ? 2 : m.arti_fi, '1-2')}</label>
          <label class="c6n-f"><span>Arti · F.M.</span>${inp('arti_fm', m.arti_fm == null ? 2 : m.arti_fm, '1-2')}</label>
          <div class="c6b-rac"><span>F.I. raccomandata</span><b>${_c6bIt(fiR)}</b></div>
          <div class="c6b-rac"><span>F.M. raccomandata</span><b>${_c6bIt(fmR)}</b></div>
          <div class="c6b-ir" style="background:${col(iri)}"><span>IRi</span><b>${_c6bIr(iri)}</b></div>
          <div class="c6b-ir" style="background:${col(irm)}"><span>IRm</span><b>${_c6bIr(irm)}</b></div>
        </div></div>`);
    }));
    // non ridisegna se l'utente sta scrivendo in un campo del blocco
    const active = document.activeElement;
    if (active && el.contains(active) && el.dataset.k === rows.length + '|' + b.h + b.d + b.f) {
      // aggiorna solo i valori calcolati
      const racs = el.querySelectorAll('.c6b-rac b'), irs = el.querySelectorAll('.c6b-ir');
      const tmp = document.createElement('div'); tmp.innerHTML = rows.join('');
      const nr = tmp.querySelectorAll('.c6b-rac b'), ni = tmp.querySelectorAll('.c6b-ir');
      racs.forEach((x, n) => { if (nr[n]) x.textContent = nr[n].textContent; });
      irs.forEach((x, n) => { if (ni[n]) { x.style.background = ni[n].style.background; x.querySelector('b').textContent = ni[n].querySelector('b').textContent; } });
      return;
    }
    el.dataset.k = rows.length + '|' + b.h + b.d + b.f;
    el.innerHTML = rows.join('');
  }

  function onCap6bField(i, field, val) {
    const s = (state.cap6bSchede || [])[i];
    if (!s) return;
    const num = ['altezza_mani_cm', 'distanza_m', 'frequenza_sec', 'h_band', 'd_band', 'f_band'];
    s[field] = num.includes(field) ? (val === '' ? null : _c6bn(val)) : val;
    // la colonna frequenza scelta a mano può non esistere nella nuova distanza
    if (s.f_band && !_c6bFreqs(_c6bBande(s).d).includes(_c6bn(s.f_band))) s.f_band = null;
    const bands = document.getElementById('c6b-bands-' + i);
    if (bands && field !== 'descrizione') bands.innerHTML = _cap6bBandsHtml(s, i);
    _cap6bUpdateRes(i);
    _cap6bNativeSave();
  }
  function onCap6bMis(i, k, f, val) {
    const s = (state.cap6bSchede || [])[i];
    if (!s) return;
    if (!s.misure || typeof s.misure !== 'object') s.misure = {};
    if (!s.misure[k]) s.misure[k] = {};
    s.misure[k][f] = val === '' ? null : _c6bn(val);
    _cap6bUpdateRes(i);
    _cap6bNativeSave();
  }

  // ── Cap7 — box nativo OCRA (valutazione libera: schede editabili) ─────────
  const C7_BANDS = [
    { max: 5.0, liv: 'RISCHIO ASSENTE', col: '#1E7A46' },
    { max: 7.5, liv: 'RISCHIO ACCETTABILE', col: '#2E9E5B' },
    { max: 11.0, liv: 'RISCHIO MOLTO LIEVE', col: '#C9A227' },
    { max: 14.0, liv: 'RISCHIO LIEVE', col: '#E08A1E', sorv: true },
    { max: 22.5, liv: 'RISCHIO MEDIO', col: '#D64A3A', sorv: true },
    { max: Infinity, liv: 'RISCHIO ELEVATO', col: '#A11D1D', sorv: true },
  ];
  function _c7n(x) { const f = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(f) ? 0 : f; }
  function _c7Classify(v) { v = _c7n(v); for (const b of C7_BANDS) if (v <= b.max) return b; return C7_BANDS[C7_BANDS.length - 1]; }
  function _c7Index(s) {
    const compl = _c7n(s.compl), mr = _c7n(s.molt_recupero) || 1, md = _c7n(s.molt_durata) || 1;
    const ov = (v) => v != null && v !== '';
    const dx = ov(s.indice_dx_override) ? _c7n(s.indice_dx_override)
      : (_c7n(s.freq_dx) + _c7n(s.forza_dx) + _c7n(s.postura_dx) + compl) * mr * md;
    const sx = ov(s.indice_sx_override) ? _c7n(s.indice_sx_override)
      : (_c7n(s.freq_sx) + _c7n(s.forza_sx) + _c7n(s.postura_sx) + compl) * mr * md;
    return { dx, sx };
  }

  async function _loadCap7Native(fieldId) {
    const box = document.getElementById(`cap7-native-${fieldId}`);
    if (!box) return;
    const jp = state.currentClient?.json_path;
    if (!jp) { box.innerHTML = ''; return; }
    let r;
    try { r = await call('get_cap7_schede', jp); } catch (e) { r = null; }
    if (!r || !r.ok) { box.innerHTML = `<div class="cap14-note">${escHtml(r?.error || 'Schede non disponibili')}</div>`; return; }
    state.cap7Schede = r.schede || [];
    state.cap7MisureCat = r.misure_catalogo || [];
    state.cap7Tempi = r.tempi_catalogo || { campi: [], durata: [], recupero: [] };
    state.cap7Modalita = r.modalita || 'vuoto';
    _renderCap7Native(fieldId);
  }

  function _renderCap7Native(fieldId) {
    const box = document.getElementById(`cap7-native-${fieldId}`);
    if (!box) return;
    const mod = state.cap7Modalita;
    const schede = state.cap7Schede || [];
    let head = '';
    if (mod === 'template' && !schede.length) {
      head = `<div class="cap14-note">Le schede scelte dal catalogo verranno disegnate in modo nativo nel Word (con i valori OCRA del modello) in fase di esportazione.</div>`;
    } else if (schede.length) {
      head = `<div class="c6n-misure-note">Valori OCRA di partenza derivati dai descrittori del tecnico (o inseriti dal back office). Correggili dove serve: l'indice e il livello di rischio si aggiornano dal vivo e <b>le modifiche si salvano da sole</b>.</div>`;
    } else if (mod !== 'vuoto') {
      head = `<div class="cap14-note">Nessuna scheda OCRA da compilare per questo cliente.</div>`;
    }
    box.innerHTML = head
      + schede.map((s, i) => _cap7SchedaHtml(s, i)).join('')
      + _cap7AddHtml(fieldId)
      + `<div style="margin:6px 0"><button type="button" class="btn btn-ghost btn-sm" onclick="App.cap7Ripristina('${fieldId}')">↺ Ripristina le schede originali</button></div>`
      + (schede.length ? `<div class="c6n-misure-bar"><button type="button" class="btn btn-primary c6n-misure-btn" onclick="App.saveCap7Schede('${fieldId}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          Salva schede OCRA</button></div>` : '');
    schede.forEach((s, i) => _cap7UpdateRes(i));
  }

  // ── Cap7: salvataggio automatico (come il Cap6) ──
  let _cap7SaveT = null;
  function _cap7NativeSave() {
    const jp = state.currentClient?.json_path;
    if (!jp) return;
    clearTimeout(_cap7SaveT);
    _cap7SaveT = setTimeout(() =>
      call('salva_cap7_schede', jp, state.cap7Schede || []).catch(() => {}), 500);
  }
  function _cap7FieldId() {
    const el = document.querySelector('[id^="cap7-native-"]');
    return el ? el.id.replace('cap7-native-', '') : 'cap7_editor';
  }

  // ── Cap7: «Aggiungi valutazione specifica» (anche se il tecnico non ha compilato nulla) ──
  function _cap7AddHtml(fieldId) {
    const nomi = _availableGroupNames();
    const opts = nomi.map(n => `<option value="${escAttr(n)}">${escHtml(n)}</option>`).join('');
    return `<div class="c7n-add">
      ${_addBlockH(`App.cap7ToggleAdd('${fieldId}')`, 'Aggiungi valutazione specifica')}
      <div class="c7n-add-form" id="c7n-add-${fieldId}" hidden>
        <div class="c6n-row2">
          <label class="c6n-f"><span>Gruppo omogeneo</span>
            <select id="c7a-gr-${fieldId}">${opts || '<option value="">—</option>'}</select></label>
          <label class="c6n-f c6n-wide"><span>Fase / attività ripetitiva</span>
            <input type="text" id="c7a-fa-${fieldId}" placeholder="Es. Confezionamento scatole"></label>
        </div>
        <label class="c6n-f c6n-wide"><span>Descrizione (facoltativa)</span>
          <input type="text" id="c7a-de-${fieldId}"></label>
        <div class="c7n-add-act">
          <button type="button" class="btn btn-primary" onclick="App.cap7Aggiungi('${fieldId}')">Aggiungi scheda</button>
          <button type="button" class="btn btn-ghost" onclick="App.cap7ToggleAdd('${fieldId}')">Annulla</button>
        </div>
      </div></div>`;
  }
  function cap7ToggleAdd(fieldId) {
    const f = document.getElementById(`c7n-add-${fieldId}`);
    if (f) f.hidden = !f.hidden;
  }
  async function cap7Aggiungi(fieldId) {
    const jp = state.currentClient?.json_path;
    const v = id => (document.getElementById(`${id}-${fieldId}`) || {}).value || '';
    if (!jp) return;
    if (!v('c7a-fa').trim()) { toast('Indica la fase / attività', 'error'); return; }
    const r = await call('aggiungi_cap7_valutazione', jp, v('c7a-gr'), v('c7a-fa'), v('c7a-de')).catch(() => null);
    if (r && r.ok) { toast('Scheda aggiunta: compila i valori OCRA', 'success'); _loadCap7Native(fieldId); }
    else toast((r && r.error) || 'Errore', 'error');
  }
  async function cap7Ripristina(fieldId) {
    const jp = state.currentClient?.json_path;
    if (!jp || !confirm('Ripristinare le schede originali eliminate?')) return;
    const r = await call('ripristina_cap7_valutazioni', jp).catch(() => null);
    if (r && r.ok) _loadCap7Native(fieldId);
  }
  async function cap6bRipristina(fieldId) {
    const jp = state.currentClient?.json_path;
    if (!jp || !confirm('Ripristinare le schede originali eliminate?')) return;
    const r = await call('ripristina_cap6b_valutazioni', jp).catch(() => null);
    if (r && r.ok) _loadCap6bNative(fieldId);
  }

  async function cap7Rimuovi(fieldId, sid) {
    const jp = state.currentClient?.json_path;
    if (!jp || !confirm('Eliminare questa scheda? (si può ripristinare con «Ripristina schede originali»)')) return;
    const r = await call('rimuovi_cap7_valutazione', jp, sid).catch(() => null);
    if (r && r.ok) _loadCap7Native(fieldId);
  }

  function _c7num(i, field, label, val) {
    return `<label class="c6n-f"><span>${label}</span>
      <input type="number" step="0.1" id="c7f-${i}-${field}" value="${val == null ? '' : val}" oninput="App.onCap7Field(${i},'${field}',this.value)"></label>`;
  }

  function _cap7SchedaHtml(s, i) {
    const q = [s.q_frequenza ? `frequenza: ${s.q_frequenza}` : '',
               s.q_forza ? `forza: ${s.q_forza}` : ''].filter(Boolean).join('  ·  ');
    return `<section class="c6n-group" data-c7i="${i}">
      <header class="c6n-group-hdr">
        <span class="c6n-group-tag">Scheda ${s.num || (i + 1)}</span>
        <span class="c6n-group-nome">${escHtml(s.gruppo_nome ? `Gruppo ${s.gruppo_label} — ${s.gruppo_nome}` : (s.gruppo_label ? `Gruppo ${s.gruppo_label}` : 'Gruppo omogeneo'))}</span>
        <span class="c6n-group-badge">${escHtml(s.fase || '—')}</span>
        ${s.manuale ? `<span class="c6n-man-badge">Aggiunta dal back office</span>` : ''}
        <button type="button" class="c6n-group-tpl" onclick="App.cap7Rimuovi('${escAttr(_cap7FieldId())}','${escAttr(s.id)}')">Elimina scheda</button>
      </header>
      <div class="c6n-group-body">
        ${_cap6VuotiHtml(s)}
        ${q ? `<div class="c6n-m"><b>Valutazione tecnico:</b> ${escHtml(q)}</div>` : ''}
        ${_c7TempiHtml(s, i)}
        <div class="c6n-grid">
          ${_c7num(i, 'freq_dx', 'Frequenza · arto dx', s.freq_dx)}
          ${_c7num(i, 'freq_sx', 'Frequenza · arto sx', s.freq_sx)}
          ${_c7num(i, 'forza_dx', 'Forza · arto dx', s.forza_dx)}
          ${_c7num(i, 'forza_sx', 'Forza · arto sx', s.forza_sx)}
          ${_c7num(i, 'postura_dx', 'Postura · arto dx', s.postura_dx)}
          ${_c7num(i, 'postura_sx', 'Postura · arto sx', s.postura_sx)}
          ${_c7num(i, 'compl', 'Fattori complementari', s.compl)}
          ${_c7num(i, 'molt_recupero', 'Molt. recupero', s.molt_recupero)}
          ${_c7num(i, 'molt_durata', 'Molt. durata', s.molt_durata)}
        </div>
        <div class="c7n-res" id="c7n-res-${i}"></div>
        ${_c7MisureHtml(s, i)}
      </div>
    </section>`;
  }

  /* Prescrizioni standard «Altre misure specifiche da attuare» (valutazione libera):
     spunta le misure da inserire nel Word + testo libero. Se il tecnico non ha mai
     scelto (misure_sel assente) valgono i default: tutte le misure, e la sorveglianza
     sanitaria solo se il livello di rischio calcolato la prevede. */
  function _c7MisureSelDefault(s) {
    const { dx, sx } = _c7Index(s);
    const w = _c7Classify(Math.max(dx, sx));
    const keys = (state.cap7MisureCat || []).filter(m => m.key !== 'sorveglianza').map(m => m.key);
    if (w.sorv) keys.push('sorveglianza');
    return keys;
  }
  function _c7MisureSel(s) {
    return Array.isArray(s.misure_sel) ? s.misure_sel : _c7MisureSelDefault(s);
  }
  function _c7MisureHtml(s, i) {
    const cat = state.cap7MisureCat || [];
    if (!cat.length) return '';
    const sel = new Set(_c7MisureSel(s));
    return `<div class="c7n-misure">
      <div class="c7n-misure-t">Altre misure specifiche da attuare
        <span>Prescrizioni standard: spunta quelle da inserire nel documento</span></div>
      ${cat.map(m => `<label class="c7n-mis">
          <input type="checkbox" id="c7m-${i}-${m.key}" ${sel.has(m.key) ? 'checked' : ''}
            onchange="App.onCap7Misura(${i},'${m.key}',this.checked)">
          <span><b>${escHtml(m.etichetta)}</b> — ${escHtml(m.testo)}</span></label>`).join('')}
      <label class="c6n-f c6n-wide"><span>Altre prescrizioni (testo libero, facoltativo)</span>
        <textarea rows="3" placeholder="Es. misure specifiche per questa postazione…"
          oninput="App.onCap7Libero(${i},this.value)">${escHtml(s.misure_libero || '')}</textarea></label>
    </div>`;
  }
  function onCap7Misura(i, key, on) {
    const s = (state.cap7Schede || [])[i];
    if (!s) return;
    const cur = new Set(_c7MisureSel(s));
    if (on) cur.add(key); else cur.delete(key);
    s.misure_sel = [...cur];          // da ora la scelta è esplicita
    _cap7NativeSave();
  }
  function onCap7Libero(i, val) {
    const s = (state.cap7Schede || [])[i];
    if (s) s.misure_libero = val;
    _cap7NativeSave();
  }

  /* ── Durata del turno e tempi di ciclo (righe 5-19 del foglio Excel) ──
     (e) = (a) − (b) − (c) − (d) ; (g) = e·60/f ; (i) = |g − h| / g.
     La durata netta (e) SUGGERISCE il moltiplicatore durata e le «ore senza
     adeguato recupero» il moltiplicatore recupero (restano modificabili). */
  function _c7Blank(v) { return v === undefined || v === null || String(v).trim() === ''; }
  function _c7MdDaE(e) {
    const T = state.cap7Tempi || {};
    const rows = T.durata || [];
    for (const [, hi, m] of rows) if (e <= hi) return m;
    return rows.length ? rows[rows.length - 1][2] : null;
  }
  function _c7TempiCalc(t) {
    t = t || {};
    const n = v => parseFloat(String(v).replace(',', '.')) || 0;
    let e = null, g = null, i = null, md = null, mr = null;
    if (!['eff_a', 'non_rip_d', 'durata_pause_b', 'mensa_c'].every(k => _c7Blank(t[k]))) {
      e = n(t.eff_a) - n(t.non_rip_d) - n(t.mensa_c) - n(t.durata_pause_b);
      md = e > 0 ? _c7MdDaE(e) : null;
      if (!_c7Blank(t.pezzi_f) && n(t.pezzi_f) > 0) {
        g = e * 60 / n(t.pezzi_f);
        if (!_c7Blank(t.cadenza_h) && g > 0) i = Math.abs(g - n(t.cadenza_h)) / g;
      }
    }
    if (!_c7Blank(t.ore_senza_recupero)) {
      const rec = (state.cap7Tempi || {}).recupero || [];
      const k = Math.max(0, Math.min(Math.round(n(t.ore_senza_recupero)), rec.length - 1));
      mr = rec.length ? rec[k] : null;
    }
    return { e, g, i, md, mr };
  }
  // Risultati del blocco: tre numeri chiari + i moltiplicatori che ne derivano
  function _c7TempiResHtml(t) {
    const c = _c7TempiCalc(t);
    const fmt = (v, d) => v === null ? '—' : (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('.', ',');
    const pill = (lbl, val, unit, tip) => `<span class="c7n-pill${val === '—' ? ' c7n-pill--vuota' : ''}" title="${escAttr(tip)}">
        <i>${lbl}</i><b>${val}${val !== '—' && unit ? ' ' + unit : ''}</b></span>`;
    return `${pill('Durata netta (e)', fmt(c.e, 1), 'min', '(e) = (a) − (b) − (c) − (d)')}
      ${pill('Tempo di ciclo (g)', fmt(c.g, 1), 's', '(g) = (e / f) × 60')}
      ${pill('Differenza (i)', c.i === null ? '—' : fmt(c.i * 100, 1), '%', '(i) = |(g) − (h)| / (g)')}
      ${c.md !== null || c.mr !== null ? `<span class="c7n-appl">→ imposta ${c.md !== null ? `moltiplicatore durata <b>${fmt(c.md, 3)}</b>` : ''}${c.md !== null && c.mr !== null ? ' e ' : ''}${c.mr !== null ? `moltiplicatore recupero <b>${fmt(c.mr, 2)}</b>` : ''}</span>` : ''}`;
  }

  function _c7TempiHtml(s, i) {
    const T = state.cap7Tempi || {};
    const campi = T.campi || [];
    if (!campi.length) return '';
    const t = s.tempi || {};
    const compilato = campi.some(c => !_c7Blank(t[c.key]));
    const campo = cf => cf.scelta
      ? `<label class="c7t-f" title="${escAttr(cf.info || '')}"><span>${escHtml(cf.label)}</span>
          <select onchange="App.onCap7Tempo(${i},'${cf.key}',this.value)">${cf.scelta.map(o =>
            `<option value="${escAttr(o)}"${(t[cf.key] || '') === o ? ' selected' : ''}>${escHtml(o || '—')}</option>`).join('')}</select></label>`
      : `<label class="c7t-f" title="${escAttr(cf.info || '')}"><span>${escHtml(cf.label)}${cf.unit ? ` <em>${cf.unit}</em>` : ''}</span>
          <input type="number" step="any" inputmode="decimal" value="${escAttr(t[cf.key] ?? '')}" oninput="App.onCap7Tempo(${i},'${cf.key}',this.value)"></label>`;
    const gruppi = (T.gruppi || []).map(g => `<div class="c7t-g">
        <div class="c7t-gt">${escHtml(g.titolo)}</div>
        <div class="c7t-grid">${campi.filter(c => c.gruppo === g.key).map(campo).join('')}</div></div>`).join('');
    return `<details class="c7n-tempi"${compilato ? ' open' : ''}>
      <summary>Durata del turno e tempi di ciclo <span class="c7n-opz${compilato ? ' c7n-opz--on' : ''}">${compilato ? 'compilato' : 'facoltativo'}</span></summary>
      <p class="c7t-hint">Compila solo se conosci questi dati: servono a calcolare i moltiplicatori di <b>durata</b> e di <b>recupero</b>. Se li lasci vuoti restano a 1. Passa il mouse su un campo per la spiegazione.</p>
      ${gruppi}
      <div class="c7n-tempi-res" id="c7t-res-${i}">${_c7TempiResHtml(t)}</div></details>`;
  }

  // Aggiorna SOLO ciò che cambia (niente ridisegno): il cursore resta nel campo e si
  // può compilare uno dopo l'altro con Tab.
  function onCap7Tempo(i, key, val) {
    const s = (state.cap7Schede || [])[i];
    if (!s) return;
    if (!s.tempi) s.tempi = {};
    s.tempi[key] = val;
    const c = _c7TempiCalc(s.tempi);
    // la durata netta imposta il moltiplicatore durata; le ore senza recupero quello di recupero
    if (['eff_a', 'non_rip_d', 'durata_pause_b', 'mensa_c'].includes(key) && c.md !== null) {
      s.molt_durata = c.md;
      const el = document.getElementById(`c7f-${i}-molt_durata`); if (el) el.value = c.md;
    }
    if (key === 'ore_senza_recupero' && c.mr !== null) {
      s.molt_recupero = c.mr;
      const el = document.getElementById(`c7f-${i}-molt_recupero`); if (el) el.value = c.mr;
    }
    const res = document.getElementById(`c7t-res-${i}`); if (res) res.innerHTML = _c7TempiResHtml(s.tempi);
    const tag = document.querySelector(`[data-c7i="${i}"] .c7n-opz`);
    if (tag) {
      const any = (state.cap7Tempi.campi || []).some(cf => !_c7Blank(s.tempi[cf.key]));
      tag.textContent = any ? 'compilato' : 'facoltativo';
      tag.classList.toggle('c7n-opz--on', any);
    }
    _cap7UpdateRes(i);
    _cap7NativeSave();
  }

  function onCap7Field(i, field, val) {
    const s = (state.cap7Schede || [])[i];
    if (!s) return;
    s[field] = val;
    _cap7UpdateRes(i);
    _cap7NativeSave();
  }

  function _cap7UpdateRes(i) {
    const s = (state.cap7Schede || [])[i];
    if (!s) return;
    const el = document.getElementById('c7n-res-' + i);
    if (!el) return;
    const { dx, sx } = _c7Index(s);
    const cdx = _c7Classify(dx), csx = _c7Classify(sx);
    const fmt = v => (Math.round(_c7n(v) * 100) / 100).toString().replace('.', ',');
    if (!Array.isArray(s.misure_sel)) {     // scelta non ancora esplicita → segue il livello
      const cb = document.getElementById(`c7m-${i}-sorveglianza`);
      if (cb) cb.checked = _c7MisureSel(s).includes('sorveglianza');
    }
    el.innerHTML =
      `<div class="c7n-idx-cell"><span>Indice OCRA · arto DESTRO (dominante)</span>
        <b style="background:${cdx.col}">${fmt(dx)}</b><i>${cdx.liv}</i></div>
       <div class="c7n-idx-cell"><span>Indice OCRA · arto SINISTRO</span>
        <b style="background:${csx.col}">${fmt(sx)}</b><i>${csx.liv}</i></div>`;
  }

  async function saveCap7Schede(fieldId) {
    const jp = state.currentClient?.json_path;
    if (!jp) { toast('Cliente non disponibile', 'error'); return; }
    try {
      const r = await call('salva_cap7_schede', jp, state.cap7Schede || []);
      if (r && r.ok) toast('Schede OCRA salvate', 'success');
      else toast((r && r.error) || 'Errore nel salvataggio', 'error');
    } catch (e) { toast('Errore nel salvataggio', 'error'); }
  }

  /* ── Cap17 — Agenti Biologici ───────────────────────────────────────── */
  const C17_SETTORI = [
    ['ALBERGHI',                                                        'Alberghi'],
    ['AMBULATORIO MEDICO',                                              'Ambulatorio medico'],
    ['ASILI',                                                           'Asili e strutture per l\'infanzia'],
    ['ATTIVITA\' AGRICOLE E DI GIARDINAGGIO',                          'Attività agricole e di giardinaggio'],
    ['ATTIVITA\' FORESTALI',                                            'Attività forestali'],
    ['AUTOFFICINE-METALMECCANICA E SIMILI',                             'Autofficine / Metalmeccanica e simili'],
    ['AUTOLAVAGGIO',                                                    'Autolavaggio'],
    ['AZIENDA AGRICOLA CON ALLEVAMENTO',                                'Azienda agricola con allevamento'],
    ['CENTRI BENESSERE (estetiste, parruchieri)',                        'Centri benessere (estetiste, parrucchieri)'],
    ['EDILIZIA',                                                        'Edilizia'],
    ['FALEGNAMERIE',                                                    'Falegnamerie'],
    ['IMPRESA DI PULIZIA E DISINFEZIONE',                               'Impresa di pulizia e disinfezione'],
    ['ITTICI',                                                          'Attività ittiche'],
    ['OSPEDALI E CASE DI CURA',                                         'Ospedali e case di cura'],
    ['rev.1_FARMACIE vaccinazioni-tamponi e taglio e punture',          'Farmacie (vaccinazioni, tamponi, taglio e punture)'],
    ['RISTORANTI E SIMILI',                                             'Ristoranti e simili'],
    ['STABILIMENTO BALNEARE CON RISTORANTE',                            'Stabilimento balneare con ristorante'],
    ['UFFICI',                                                          'Uffici e attività amministrative'],
  ];

  function initCap17Editor(fieldId, data) {
    state.formValues[fieldId] = {
      tipo_attivita: (data && data.tipo_attivita) || '',
    };
  }

  function _c17Rebuild(fieldId) {
    const wrap = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (wrap) wrap.innerHTML = buildCap17Editor(fieldId, state.formValues[fieldId]);
    saveChapterDraft();
  }

  function buildCap17Editor(fieldId, data) {
    const ed = state.formValues[fieldId] || {};
    const tipo = ed.tipo_attivita || '';
    const settoreOpts = C17_SETTORI.map(([k, label]) =>
      `<option value="${escHtml(k)}"${tipo === k ? ' selected' : ''}>${escHtml(label)}</option>`
    ).join('');
    const nomeSett = (C17_SETTORI.find(([k]) => k === tipo) || [])[1] || '';
    const stato = tipo
      ? `<div class="p-row" style="margin-top:12px"><div class="p-row__text">Settore scelto<span class="p-row__note">Il capitolo usa il modello dedicato a questo settore</span></div>
          <div class="p-row__control"><span class="c17-tpl-badge">${ic('check', 13)} ${escHtml(nomeSett)}</span></div></div>`
      : `<div class="vuoto-nota" style="margin-top:12px">${ic('alert', 13)} <span>Scegli il settore: senza, il capitolo non ha il modello su cui lavorare.</span></div>`;
    return `
    <div class="c17-editor">
      ${_alertH('info', '', 'I rischi da agenti biologici dipendono dall’attività svolta. Scegli il settore dell’azienda: il capitolo viene compilato con il modello corrispondente.')}
      ${_secOpen('green', 'flask', 'Tipo di attività aziendale', 'Il settore decide il testo del capitolo')}
        <select class="c17-settore-sel" data-searchable="1" onchange="App.onC17Settore('${fieldId}',this.value)">
          <option value="">— Seleziona il settore di attività —</option>
          ${settoreOpts}
        </select>
        ${stato}
      ${_secClose()}
    </div>`;
  }

  function onC17Settore(fieldId, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.tipo_attivita = val;
    _c17Rebuild(fieldId);
  }

  /* ── Cap21 — Stress Lavoro Correlato ────────────────────────────────── */
  const C21_SETTORI = [
    ['ALBERGHI',              'Alberghi e strutture ricettive'],
    ['EDILIZIA',              'Edilizia'],
    ['ESTETISTA',             'Estetica e benessere'],
    ['FALEGNAMERIA',          'Falegnameria e lavorazione legno'],
    ['IMPRESA DI PULIZIA',    'Impresa di pulizia'],
    ['MACELLERIE',            'Macellerie e gastronomia'],
    ['MANUTENZIONE DEL VERDE','Manutenzione del verde'],
    ['METALMECCANICA',        'Metalmeccanica e carpenteria'],
    ['NEGOZIO',               'Negozio / commercio al dettaglio'],
    ['OFFICINA',              'Officina meccanica'],
    ['PARRUCCHIERI',          'Parrucchieri e barbieri'],
    ['PASTICCERIA',           'Pasticceria e panificazione'],
    ['RISTORANTI E BAR',      'Ristoranti e bar'],
    ['UFFICI',                'Uffici e attività amministrative'],
  ];

  function _c21DefaultGruppo(id, nome) {
    return { id, nome: nome || `Gruppo ${id}`, orig_ids: [id] };
  }

  function initCap21Editor(fieldId, data) {
    const gruppi = Array.isArray(data && data.gruppi) ? data.gruppi : [];
    state.formValues[fieldId] = {
      tipo_attivita: (data && data.tipo_attivita) || '',
      gruppi: gruppi.length ? gruppi : [_c21DefaultGruppo(1, '')],
      data_audit: (data && data.data_audit) || '',
      data_dvr:   (data && data.data_dvr)   || '',
      _mergeChecked: {},
    };
  }

  function _c21Rebuild(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (outer) outer.innerHTML = buildCap21Editor(fieldId, state.formValues[fieldId]);
    setTimeout(() => outer?.querySelectorAll('select:not(.csel-hidden)').forEach(wrapSelectCustom), 0);
    saveChapterDraft();
  }

  function buildCap21Editor(fieldId, data) {
    const ed = state.formValues[fieldId] || {};
    const tipo = ed.tipo_attivita || '';
    const gruppi = ed.gruppi || [];

    const settoreOpts = C21_SETTORI.map(([k, label]) =>
      `<option value="${k}" ${tipo === k ? 'selected' : ''}>${escHtml(label)}</option>`
    ).join('');

    // Accorpamento gruppi rimosso: ogni gruppo omogeneo resta separato.
    const gruppiHtml = gruppi.map((g, gi) => {
      return `<div class="c21-gruppo-row">
        <span class="c21-gruppo-n">${g.id}.</span>
        <input class="c21-nome-inp" type="text" value="${escHtml(g.nome || '')}"
          onchange="App.onC21GruppoNome('${fieldId}',${gi},this.value)"
          placeholder="Nome gruppo omogeneo">
      </div>`;
    }).join('');

    return `<div class="c21-editor" id="c21-editor-${fieldId}">
      ${_sec('blue', 'building', 'Tipo di attività', 'Il settore decide il modello del capitolo', `
          <select class="c21-settore-sel" onchange="App.onC21Settore('${fieldId}',this.value)">
            <option value="">— Seleziona il settore di attività —</option>
            ${settoreOpts}
          </select>
          ${tipo ? `<span class="c21-tpl-badge">Modello: ${escHtml(tipo)}</span>` : ''}`)}

      ${_sec('green', 'users', 'Gruppi omogenei esposti', 'Puoi correggere il nome di ciascun gruppo', `
          <div class="c21-gruppi-list">${gruppiHtml}</div>`)}

      ${_sec('amber', 'file_text', 'Date dei verbali', 'Audit e verbale di informazione', `
          <div class="c21-date-row">
            <label class="c21-lbl">Data audit (fase propedeutica)</label>
            <input class="c21-date-inp" type="date" value="${escHtml(ed.data_audit || '')}"
              onchange="App.onC21DataField('${fieldId}','data_audit',this.value)">
          </div>
          <div class="c21-date-row">
            <label class="c21-lbl">Data DVR (verbale informazione)</label>
            <input class="c21-date-inp" type="date" value="${escHtml(ed.data_dvr || '')}"
              onchange="App.onC21DataField('${fieldId}','data_dvr',this.value)">
          </div>`)}
    </div>`;
  }

  function onC21Settore(fieldId, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.tipo_attivita = val;
    _c21Rebuild(fieldId);
  }

  function onC21GruppoNome(fieldId, gi, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi[gi]; if (!g) return;
    g.nome = val;
    saveChapterDraft();
  }

  function onC21MergeCheck(fieldId, gi, checked) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    if (!ed._mergeChecked) ed._mergeChecked = {};
    ed._mergeChecked[gi] = checked;
    _c21Rebuild(fieldId);
  }

  function onC21AccorpaSubmit(fieldId, nomeNuovo) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const nome = (nomeNuovo || '').trim();
    if (!nome) { toast('Inserisci un nome per il gruppo accorpato', 'error'); return; }

    const checked = ed._mergeChecked || {};
    const indices = ed.gruppi
      .map((_, gi) => gi)
      .filter(gi => checked[gi] && !(ed.gruppi[gi].orig_ids && ed.gruppi[gi].orig_ids.length > 1));

    if (indices.length < 2) { toast('Seleziona almeno 2 gruppi non già accorpati', 'error'); return; }

    const origIds = indices.flatMap(gi => ed.gruppi[gi].orig_ids || [ed.gruppi[gi].id]);
    const merged = { id: ed.gruppi[indices[0]].id, nome, orig_ids: origIds };

    // Rimuovi i gruppi selezionati e inserisci quello accorpato
    const nuovi = [];
    let inserito = false;
    ed.gruppi.forEach((g, gi) => {
      if (indices.includes(gi)) {
        if (!inserito) { nuovi.push(merged); inserito = true; }
      } else {
        nuovi.push(g);
      }
    });
    // Rinumera
    nuovi.forEach((g, i) => { g.id = i + 1; });
    ed.gruppi = nuovi;
    ed._mergeChecked = {};
    _c21Rebuild(fieldId);
  }

  function onC21SciogliGruppo(fieldId, gi) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi[gi]; if (!g || !g.orig_ids || g.orig_ids.length <= 1) return;
    // Riespandi: crea un gruppo per ogni orig_id originale
    // I nomi originali non sono più disponibili — usa nomi generici
    const espansi = g.orig_ids.map((oid, k) => ({
      id: oid,
      nome: k === 0 ? g.nome : `Gruppo ${oid}`,
      orig_ids: [oid],
    }));
    ed.gruppi.splice(gi, 1, ...espansi);
    // Rinumera
    ed.gruppi.forEach((gr, i) => { gr.id = i + 1; });
    ed._mergeChecked = {};
    _c21Rebuild(fieldId);
  }

  function onC21DataField(fieldId, key, val) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed[key] = val;
    saveChapterDraft();
  }

  /* ── Cap11 — Vibrazioni (v2 2026-11-23: calcoli dei fogli Excel replicati, Excel non si apre) ── */
  const C11_PRESC_HAV = [
    ['scelta_attrezzature',    'Scelta di attrezzature adeguate tenendo conto dell\'emissione di vibrazioni'],
    ['manutenzione',           'Manutenzione regolare delle attrezzature di lavoro'],
    ['informazione_formazione','Informazione e formazione dei lavoratori sull\'uso corretto delle attrezzature'],
    ['guanti_antivibrazione',  'Utilizzo di guanti antivibrazioni (DPI)'],
  ];
  const C11_PRESC_WBV = [
    ['scelta_attrezzature',    'Scelta di attrezzature adeguate tenendo conto dell\'emissione di vibrazioni'],
    ['supporti_elastici',      'Utilizzo di sedili ammortizzati o supporti elastici che attenuino le vibrazioni'],
    ['manutenzione',           'Manutenzione regolare delle attrezzature di lavoro'],
    ['informazione_formazione','Informazione e formazione dei lavoratori sull\'uso corretto delle attrezzature'],
  ];
  const C11_PRESCRIZIONI_GEN = [
    ['altri_metodi_lavoro',          'Adottare altri metodi di lavoro che comportino una minore esposizione alle vibrazioni meccaniche'],
    ['scelta_attrezzature_adeguate', 'Scegliere attrezzature adeguate, ergonomicamente concepite, che producano il minore livello di vibrazioni possibile'],
    ['fornitura_accessori',          'Fornitura di accessori che riducano il rischio di lesioni provocate dalle vibrazioni (es. sedili, maniglie)'],
    ['manutenzione_adeguata',        'Adeguata manutenzione delle attrezzature di lavoro, del posto di lavoro e dei sistemi sul posto di lavoro'],
    ['progettazione_luoghi',         'Progettazione e layout dei luoghi e dei posti di lavoro al fine di ridurre l\'esposizione'],
    ['informazione_formazione',      'Adeguata informazione e formazione dei lavoratori sull\'uso corretto e sicuro delle attrezzature'],
    ['limitazione_durata',           'Limitazione della durata e dell\'intensità dell\'esposizione alle vibrazioni'],
    ['orari_adeguati',               'Orari di lavoro adeguati, con adeguati periodi di riposo'],
    ['indumenti_protezione',         'Fornitura ai lavoratori di indumenti per la protezione dal freddo e dall\'umidità'],
  ];

  function _c11DefaultGruppo(id, nome) {
    return {
      id, nome: nome || `Gruppo ${id}`, descrizione_attivita: '',
      hav: false, wbv: false, hav_att: [], wbv_att: [],
      presc_hav: { scelta_attrezzature: false, manutenzione: false, informazione_formazione: false, guanti_antivibrazione: false, altri_dpi: '' },
      presc_wbv: { scelta_attrezzature: false, supporti_elastici: false, manutenzione: false, informazione_formazione: false },
    };
  }
  const _c11AttVuota = () => ({ tipo: '', marca_modello: '', modalita: '', awx: '', awy: '', awz: '', tempo_min: '' });

  function initCap11Editor(fieldId, data) {
    const d = data || {};
    const genDefaults = {};
    C11_PRESCRIZIONI_GEN.forEach(([k]) => { genDefaults[k] = false; });
    const gr = (d.versione === 2 && Array.isArray(d.gruppi)) ? d.gruppi : [];
    state.formValues[fieldId] = {
      versione: 2,
      accelerometro: String(d.accelerometro || '9').startsWith('CUSTOM_') ? String(d.accelerometro) : (String(d.accelerometro || '9') === '11' ? '11' : '9'),
      strumenti_custom: Array.isArray(d.strumenti_custom) ? d.strumenti_custom : [],
      gruppi: gr.length ? gr : [_c11DefaultGruppo(1)],
      prescrizioni_generali: Object.assign({}, genDefaults, d.prescrizioni_generali || {}),
    };
  }

  function _c11Rebuild(fieldId) {
    const outer = document.querySelector(`[data-field-id="${fieldId}"]`);
    if (outer) outer.innerHTML = buildCap11Editor(fieldId, state.formValues[fieldId]);
    _c11InitRisultati(fieldId);
    saveChapterDraft();
  }

  // ---- calcoli (identici a core/cap11_calc.py e ai fogli Excel) ----
  const _n = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(x) ? 0 : x; };
  const _fm = (v, d = 2) => (Number(v) || 0).toFixed(d).replace('.', ',');
  function _c11Hav(atts) {
    let somma = 0;
    const righe = (atts || []).map(a => {
      const avi = Math.sqrt(_n(a.awx) ** 2 + _n(a.awy) ** 2 + _n(a.awz) ** 2);
      const te = _n(a.tempo_min) / 60;
      somma += avi * avi * te;
      return { avi, te, a8i: Math.sqrt(te / 8) * avi };
    });
    const a8 = Math.sqrt(somma / 8);
    return { righe, a8, fascia: a8 > 5 ? 'alto' : (a8 >= 2.5 ? 'medio' : 'basso') };
  }
  function _c11Wbv(atts) {
    let somma = 0;
    const righe = (atts || []).map(a => {
      const aw = Math.max(1.4 * _n(a.awx), 1.4 * _n(a.awy), _n(a.awz));
      const te = _n(a.tempo_min) / 60;
      somma += aw * aw * te;
      return { aw, te, a8i: Math.sqrt(te / 8) * aw };
    });
    const a8 = Math.sqrt(somma / 8);
    return { righe, a8, fascia: a8 > 1 ? 'alto' : (a8 >= 0.5 ? 'medio' : 'basso') };
  }
  const _C11_LBL = { basso: 'BASSO', medio: 'MEDIO', alto: 'ALTO (inaccettabile)' };
  function _c11Badge(r, ov, kind) {
    const f = r.fascia;
    const col = f === 'alto' ? '#b91c1c' : (f === 'medio' ? '#b45309' : '#15803d');
    const sorv = kind === 'hav' ? r.a8 >= 2.5 : r.a8 >= 0.5;
    return `<span style="font-weight:800;color:${col}">Rischio ${_C11_LBL[f]}</span>
      <span style="color:var(--gray-500);margin-left:10px">Sorveglianza sanitaria: <b>${sorv ? 'prevista' : 'non prevista'}</b></span>`;
  }

  function buildCap11Editor(fieldId, data) {
    const ed = state.formValues[fieldId] || {};
    const presGen = ed.prescrizioni_generali || {};
    const presGenHtml = C11_PRESCRIZIONI_GEN.map(([key, label]) => `
      <label class="c11-presc-row">
        <input type="checkbox" class="c11-presc-cb" ${presGen[key] ? 'checked' : ''}
          onchange="App.onC11PrescrizioneGen('${fieldId}','${key}',this.checked)">
        <span>${escHtml(label)}</span>
      </label>`).join('');
    return `<div class="c11-editor" id="c11-editor-${fieldId}">
      ${_sec('blue', 'tool', 'Strumentazione', 'Accelerometro usato in sede di sopralluogo', `
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          ${_segHtml([
            { label: 'Accelerometro n. 9 (Marche)', pressed: ed.accelerometro === '9' || !ed.accelerometro, onclick: `App.onC11Acc('${fieldId}','9')` },
            { label: 'Accelerometro n. 11 (Liguria)', pressed: ed.accelerometro === '11', onclick: `App.onC11Acc('${fieldId}','11')` }]
            .concat(_strCustom('vibrometri').map(v => ({ label: escHtml(v.label), pressed: ed.accelerometro === v.id, onclick: `App.onC11Acc('${fieldId}','${v.id}')` })))
            , { id: `c11-acc-${fieldId}`, label: 'Accelerometro usato al sopralluogo' })}
        </div>
        ${_strBtns('vibrometri', fieldId, ed.accelerometro)}`)}
      ${_sec('amber', 'users', 'Gruppi omogenei esposti a vibrazioni', 'Mano-braccio (HAV) e corpo intero (WBV) per ciascun gruppo', `
        ${(ed.gruppi || []).map((g, gi) => _c11GruppoHtml(fieldId, gi, g)).join('')}
        ${_addBlockH(`App.onC11AddGruppo('${fieldId}')`, 'Aggiungi gruppo omogeneo')}`)}
      ${_sec('green', 'shield', 'Misure di prevenzione e protezione generali', 'Spunta quelle da riportare nel documento', `
        <div class="c11-prescrizioni">${presGenHtml}</div>`)}
    </div>`;
  }

  function _c11GruppoHtml(fieldId, gi, g) {
    const fid = escHtml(fieldId);
    return `<div class="c11-gruppo" id="c11-g-${fid}-${gi}">
      <div class="c11-gruppo-hdr">
        <span class="c11-gruppo-n">Gruppo omogeneo ${gi + 1}${g.nome ? ' — ' + escHtml(g.nome) : ''}</span>
        <button class="c11-rm-btn" onclick="App.onC11RemoveGruppo('${fieldId}',${gi})" title="Rimuovi gruppo">✕</button>
      </div>
      <div class="c11-gruppo-body">
        <div class="c11-field-row"><label class="c11-lbl">Nome gruppo</label>
          <input class="c11-inp" type="text" value="${escHtml(g.nome || '')}" onchange="App.onC11GruppoField('${fieldId}',${gi},'nome',this.value)"></div>
        <div class="c11-field-row" style="align-items:flex-start"><label class="c11-lbl">Descrizione delle attività che comportano l'esposizione a vibrazioni</label>
          <textarea class="c11-inp" rows="3" onchange="App.onC11GruppoField('${fieldId}',${gi},'descrizione_attivita',this.value)">${escHtml(g.descrizione_attivita || '')}</textarea></div>
        <div class="c11-toggle-row">
          <span class="c11-toggle-lbl">Vibrazioni mano-braccio (HAV)</span>
          ${_segSiNo(!!g.hav, `App.onC11Toggle('${fieldId}',${gi},'hav',true)`, `App.onC11Toggle('${fieldId}',${gi},'hav',false)`, { sm: true, label: 'Vibrazioni mano-braccio (HAV)' })}
          <span class="c11-toggle-lbl" style="margin-left:12px">Vibrazioni al corpo intero (WBV)</span>
          ${_segSiNo(!!g.wbv, `App.onC11Toggle('${fieldId}',${gi},'wbv',true)`, `App.onC11Toggle('${fieldId}',${gi},'wbv',false)`, { sm: true, label: 'Vibrazioni al corpo intero (WBV)' })}
        </div>
        ${g.hav ? _c11BloccoHtml(fieldId, gi, g, 'hav') : ''}
        ${g.wbv ? _c11BloccoHtml(fieldId, gi, g, 'wbv') : ''}
      </div>
    </div>`;
  }

  const C11_VUOTI = [['awx', 'accelerazione X'], ['awy', 'accelerazione Y'], ['awz', 'accelerazione Z'], ['tempo_min', 'tempo di esposizione']];
  function _c11VuotiTxt(a) {
    return C11_VUOTI.filter(([k]) => a[k] === '' || a[k] === undefined || a[k] === null)
      .map(([, et]) => `Il campo ${et} è stato lasciato vuoto: conteggiato come 0.`).join(' ');
  }
  function _c11VuotiRiga(idp, ai, a) {
    const t = _c11VuotiTxt(a);
    return `<tr id="${idp}-${ai}-vn"${t ? '' : ' hidden'} data-vn="1"><td colspan="9"><div class="vuoto-nota">${ic('alert', 13)} <span>${escHtml(t)}</span></div></td></tr>`;
  }

  function _c11BloccoHtml(fieldId, gi, g, kind) {
    const hav = kind === 'hav';
    const atts = (hav ? g.hav_att : g.wbv_att) || [];
    const pre = (hav ? g.presc_hav : g.presc_wbv) || {};
    const idp = `c11r-${fieldId}-${gi}-${kind}`;
    const inp = (ai, key, cls, extra = '') => `<input class="${cls}" ${extra} value="${escHtml(String(atts[ai][key] ?? ''))}"
      onchange="App.onC11Att('${fieldId}',${gi},'${kind}',${ai},'${key}',this.value)">`;
    const rows = atts.map((a, ai) => `<tr>
        <td>${inp(ai, 'tipo', 'c11-meas', 'type="text" placeholder="Attrezzatura"')}</td>
        <td>${inp(ai, 'marca_modello', 'c11-meas', 'type="text"')}</td>
        <td>${inp(ai, 'modalita', 'c11-meas', 'type="text"')}</td>
        <td>${inp(ai, 'awx', 'c11-meas-n', 'type="number" step="0.01"')}</td>
        <td>${inp(ai, 'awy', 'c11-meas-n', 'type="number" step="0.01"')}</td>
        <td>${inp(ai, 'awz', 'c11-meas-n', 'type="number" step="0.01"')}</td>
        <td class="c11-calc" id="${idp}-${ai}-v"></td>
        <td>${inp(ai, 'tempo_min', 'c11-meas-n', 'type="number" step="1" min="0"')}</td>
        <td><button class="c11-rm-inline" onclick="App.onC11RemoveAtt('${fieldId}',${gi},'${kind}',${ai})">✕</button></td>
      </tr>${_c11VuotiRiga(idp, ai, atts[ai])}`).join('');
    const presRows = (hav ? C11_PRESC_HAV : C11_PRESC_WBV).map(([key, label]) => `
      <label class="c11-presc-row"><input type="checkbox" class="c11-presc-cb" ${pre[key] ? 'checked' : ''}
        onchange="App.onC11Presc('${fieldId}',${gi},'${kind}','${key}',this.checked)"><span>${escHtml(label)}</span></label>`).join('');
    const extra = hav
      ? `<div class="c11-field-row c11-mt8"><label class="c11-lbl">Altri DPI</label>
          <input class="c11-inp" type="text" value="${escHtml(pre.altri_dpi || '')}" placeholder="Specificare altri dispositivi di protezione individuale"
            onchange="App.onC11Presc('${fieldId}',${gi},'hav','altri_dpi',this.value)"></div>`
      : '';
    return `<div class="c11-vib-block c11-${kind}-block">
      <div class="c11-vib-hdr">${hav ? 'Vibrazioni mano-braccio (HAV) — UNI EN ISO 5349-1' : 'Vibrazioni al corpo intero (WBV) — ISO 2631-1'}</div>
      <div class="c11-vib-body">
        <div style="overflow-x:auto"><table class="c11-meas-table">
          <thead><tr><th>Attrezzatura</th><th>Marca / modello</th><th>Modalità di utilizzo</th>
            <th>aw<sub>x</sub> [m/s²]</th><th>aw<sub>y</sub> [m/s²]</th><th>aw<sub>z</sub> [m/s²]</th>
            <th>${hav ? 'a<sub>vi</sub>' : 'aw<sub>maxi</sub>'} [m/s²]</th>
            <th>Tempo di esposizione [min]</th><th></th></tr></thead>
          <tbody>${rows}</tbody>
          <tfoot><tr class="c11-total-row"><td colspan="7" class="c11-total-lbl">A(8) [m/s²]</td>
            <td class="c11-total-val" id="${idp}-tot"></td><td></td></tr></tfoot>
        </table></div>
        ${_addRowH(`App.onC11AddAtt('${fieldId}',${gi},'${kind}')`, 'Aggiungi attrezzatura ' + (hav ? 'HAV' : 'WBV'))}
        <div class="c11-result-row" id="${idp}-esito"></div>
        <div class="c11-presc-section">
          <div class="c11-subsec-hdr">Misure di prevenzione e protezione — ${hav ? 'mano-braccio' : 'corpo intero'}</div>
          <div class="c11-prescrizioni">${presRows}</div>${extra}
        </div>
      </div>
    </div>`;
  }

  // aggiorna SOLO i risultati (nessun ricostruire: non si perde il focus)
  function _c11Risultati(fieldId, gi) {
    const ed = state.formValues[fieldId]; const g = ed && ed.gruppi[gi]; if (!g) return;
    ['hav', 'wbv'].forEach(kind => {
      if (!g[kind]) return;
      const atts = (kind === 'hav' ? g.hav_att : g.wbv_att) || [];
      const r = kind === 'hav' ? _c11Hav(atts) : _c11Wbv(atts);
      const idp = `c11r-${fieldId}-${gi}-${kind}`;
      const set = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      r.righe.forEach((x, ai) => {
        set(`${idp}-${ai}-v`, _fm(kind === 'hav' ? x.avi : x.aw));
      });
      set(`${idp}-tot`, _fm(r.a8));
      const es = document.getElementById(`${idp}-esito`);
      if (es) es.innerHTML = atts.length ? _c11Badge(r, '', kind) : '';
    });
  }

  function _c11Post(fieldId, gi) { _c11Risultati(fieldId, gi); saveChapterDraft(); }

  function onC11Acc(fieldId, v) { const ed = state.formValues[fieldId]; if (!ed) return; ed.accelerometro = v;
    ed.strumenti_custom = String(v).startsWith('CUSTOM_') ? _strCustom('vibrometri').filter(x => x.id === v) : [];
    _c11Rebuild(fieldId); }
  function onC11GruppoField(fieldId, gi, key, value) {
    const ed = state.formValues[fieldId]; if (!ed || !ed.gruppi[gi]) return;
    ed.gruppi[gi][key] = value;
    if (key === 'nome') _c11Rebuild(fieldId); else _c11Post(fieldId, gi);
  }
  function onC11Toggle(fieldId, gi, kind, checked) {
    const ed = state.formValues[fieldId]; if (!ed || !ed.gruppi[gi]) return;
    const g = ed.gruppi[gi]; g[kind] = checked;
    const lst = kind === 'hav' ? 'hav_att' : 'wbv_att';
    if (checked && !(g[lst] || []).length) g[lst] = [_c11AttVuota()];
    _c11Rebuild(fieldId); _c11Risultati(fieldId, gi);
  }
  function onC11Att(fieldId, gi, kind, ai, key, value) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const lst = (kind === 'hav' ? ed.gruppi[gi].hav_att : ed.gruppi[gi].wbv_att);
    if (!lst[ai]) return;
    lst[ai][key] = value;
    const _vn = document.getElementById(`c11r-${fieldId}-${gi}-${kind}-${ai}-vn`);
    if (_vn) { const t = _c11VuotiTxt(lst[ai]); _vn.hidden = !t; const sp = _vn.querySelector('span'); if (sp) sp.textContent = t; }
    _c11Post(fieldId, gi);
  }
  function onC11AddAtt(fieldId, gi, kind) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi[gi]; const k = kind === 'hav' ? 'hav_att' : 'wbv_att';
    (g[k] = g[k] || []).push(_c11AttVuota());
    _c11Rebuild(fieldId); _c11Risultati(fieldId, gi);
  }
  function onC11RemoveAtt(fieldId, gi, kind, ai) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi[gi]; (kind === 'hav' ? g.hav_att : g.wbv_att).splice(ai, 1);
    _c11Rebuild(fieldId); _c11Risultati(fieldId, gi);
  }
  function onC11Presc(fieldId, gi, kind, key, value) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    const g = ed.gruppi[gi]; const k = kind === 'hav' ? 'presc_hav' : 'presc_wbv';
    (g[k] = g[k] || {})[key] = value;
    saveChapterDraft();
  }
  function onC11AddGruppo(fieldId) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.gruppi.push(_c11DefaultGruppo(ed.gruppi.length + 1));
    _c11Rebuild(fieldId);
  }
  function onC11RemoveGruppo(fieldId, gi) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.gruppi.splice(gi, 1);
    if (!ed.gruppi.length) ed.gruppi.push(_c11DefaultGruppo(1));
    _c11Rebuild(fieldId);
  }
  function onC11PrescrizioneGen(fieldId, key, checked) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    if (!ed.prescrizioni_generali) ed.prescrizioni_generali = {};
    ed.prescrizioni_generali[key] = checked;
    saveChapterDraft();
  }
  // dopo il render iniziale: calcola i risultati di tutti i gruppi
  function _c11InitRisultati(fieldId) {
    const ed = state.formValues[fieldId]; if (!ed) return;
    ed.gruppi.forEach((_, gi) => _c11Risultati(fieldId, gi));
  }

  /* ── Validate & Save ────────────────────────────────────────────────── */

  async function doSave() {
    const allData = buildFullData();
    const clientSafe = (state.currentClient?.name || 'Azienda').replace(/[^a-zA-Z0-9 _-]/g, '').trim();
    const prefixes = { '1': '1_Anagrafica', '2': '2_ValRischi', '3': '3_Luoghi', '4': '4_Attrezzature', '5': '5_Segnaletica', '6': '6_MMC', '20': '20_Incendio' };
    const prefix = prefixes[state.currentChapter] || `${state.currentChapter}_Cap`;
    const suggestedName = `${prefix}_${clientSafe}.docx`;

    showLoading('Generazione documento…');
    const res = await call('compile_chapter', state.currentChapter, allData, suggestedName);
    hideLoading();

    if (!res) return;
    if (res.cancelled) return;
    if (res.error) { toast(res.error, 'error'); return; }

    // Salva in history (con form_data per consentire la ricompilazione)
    await call('save_to_history',
      state.currentClient?.name || 'Azienda',
      state.currentClient?.json_path || '',
      state.currentChapter,
      `Capitolo ${state.currentChapter}`,
      res.path,
      allData
    );

    toast('Capitolo salvato correttamente', 'success');

    // Mostra "Salvato" nella topbar per 3 secondi
    const savedEl = document.getElementById('form-topbar-saved');
    if (savedEl) {
      savedEl.style.display = 'flex';
      setTimeout(() => { savedEl.style.display = 'none'; }, 3000);
    }

    // Mostra pulsante "Apri documento"
    const bar = document.getElementById('form-bar');
    bar.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex:1">
        <span style="color:var(--success);animation:successPop 500ms var(--spring)">${ic('check_circle', 20)}</span>
        <span style="font-size:13px;font-weight:600;color:var(--success)">Capitolo salvato!</span>
        <span style="font-size:11px;color:var(--gray-600)">${escHtml(res.path)}</span>
      </div>
      <button class="btn btn-ghost" onclick="App.openFile('${escAttr(res.path)}')">Apri documento</button>
      <button class="btn btn-primary" onclick="App.showHome()">← Torna alla Home</button>`;

    // Aggiorna currentClient con il nuovo id se era nuovo
    await refreshHistory();
    const newEntry = state.history.find(c => c.json_path === (state.currentClient?.json_path));
    if (newEntry) state.currentClient = newEntry;
  }

  /* ══ Checklist dati tecnico — editor JSON per CAPITOLI (modulare) ═════════ */
  // Mappa MODULARE sezione-JSON → capitolo DVR: i dati sono raggruppati nei
  // capitoli in cui vengono usati. Le sezioni non elencate (anche future)
  // finiscono in "Altri dati", così il software legge JSON futuri senza perdere
  // nulla. Aggiungere qui una nuova sezione la sposta nel capitolo giusto.
  const CHECKLIST_CHAPTERS = [
    { id: '1',  title: 'Anagrafica e organizzazione',        sections: ['anagrafica', 'formazione'] },
    { id: '2',  title: 'Valutazione generale dei rischi',    sections: ['ciclo_lavoro', 'valutazione_rischi'] },
    { id: '3',  title: 'Luoghi di lavoro',                   sections: ['luoghi_lavoro'] },
    { id: '4',  title: 'Attrezzature e impianti',            sections: ['impianti', 'attrezzature_schede'] },
    { id: '5',  title: 'Segnaletica di sicurezza',           sections: ['segnaletica_sicurezza'] },
    { id: '6',  title: 'Movimentazione manuale dei carichi', sections: ['mmc', 'mmc_schede'] },
    { id: '6b', title: 'Trasporto: traino e spinta',         sections: ['traino_spinta'] },
    { id: '7',  title: 'Movimenti ripetitivi',               sections: ['movimenti_ripetitivi', 'movimenti_ripetitivi_schede'] },
    { id: '14', title: 'Agenti chimici',                     sections: ['rischio_chimico'] },
    { id: '19', title: 'DUVRI — rischi da interferenze',     sections: ['ditte_esterne'] },
    { id: '20', title: 'Incendio ed emergenza',              sections: ['valutazione_incendio', 'classificazione_incendio', 'emergenza_formazione'] },
    { id: '21', title: 'Stress lavoro-correlato',            sections: ['stress_lavoro'] },
    { id: '9',  title: 'Altri rischi specifici',             sections: ['rischi_specifici'] },
  ];
  // Titolo leggibile per ogni sezione (sottosezione dentro il capitolo).
  const CHECKLIST_SECTION_TITLES = {
    anagrafica: 'Dati azienda e figure', ditte_esterne: 'Ditte esterne', formazione: 'Formazione',
    ciclo_lavoro: 'Gruppi omogenei, rischi e attrezzature', valutazione_rischi: 'Valutazione rischi',
    luoghi_lavoro: 'Locali', impianti: 'Impianti (elettrico, termico…)', attrezzature_schede: 'Schede attrezzature',
    segnaletica_sicurezza: 'Segnaletica', mmc: 'Schede sollevamento', mmc_schede: 'Schede MMC', traino_spinta: 'Traino e spinta',
    movimenti_ripetitivi: 'Valutazioni movimenti ripetitivi', movimenti_ripetitivi_schede: 'Schede movimenti ripetitivi',
    rischio_chimico: 'Prodotti chimici', valutazione_incendio: 'Valutazione incendio',
    classificazione_incendio: 'Strategia antincendio', emergenza_formazione: 'Emergenza e formazione antincendio',
    stress_lavoro: 'Indicatori stress', rischi_specifici: 'Rischi specifici',
  };
  // Sezioni/chiavi NON pertinenti ai tecnici → nascoste (oltre a tutte le
  // chiavi che iniziano con '_': _id, _survey_url, _quality_survey_url, _calcolati…).
  const CHECKLIST_HIDDEN_SECTIONS = new Set(['meta', 'verbale_sopralluogo']);
  function _clHiddenKey(k) { return String(k).charAt(0) === '_' || CHECKLIST_HIDDEN_SECTIONS.has(k); }
  // Chiave "tecnica" (id generato, es. "1785824351253_w3uux9k14d") → da rietichettare
  function _clIsIdLike(k) { return /^\d{6,}[_-][a-z0-9]{4,}$/i.test(String(k)) || /^[0-9a-f]{16,}$/i.test(String(k)); }
  function _clEmpty(v) {
    if (v == null) return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') return Object.keys(v).filter(k => !_clHiddenKey(k)).length === 0;
    return false;
  }

  // Etichette "maschera": testo leggibile mostrato al tecnico. La CHIAVE reale
  // del JSON resta invariata (gestione interna), qui si semplifica solo la vista.
  const CHECKLIST_LABELS = {
    // Anagrafica / figure
    ragione_sociale: 'Ragione sociale', partita_iva: 'Partita IVA',
    indirizzo_sede_legale: 'Indirizzo sede legale',
    indirizzo_sede_operativa: 'Indirizzo sede operativa',
    sedi_multiple: 'Più sedi operative', tipologia_attivita: 'Tipologia attività',
    settore_ateco: 'Codice ATECO', codice_tariffa: 'Codice tariffa INAIL',
    orario_lavoro: 'Orario di lavoro', datori_lavoro: 'Datori di lavoro',
    rspp: 'RSPP', rls: 'RLS', medico_competente: 'Medico competente',
    preposti: 'Preposti', preposti_presenti: 'Preposti presenti',
    addetti_antincendio: 'Addetti antincendio', addetti_antincendio_presenti: 'Addetti antincendio presenti',
    addetti_primo_soccorso: 'Addetti primo soccorso', addetti_primo_soccorso_presenti: 'Addetti primo soccorso presenti',
    nominativo: 'Nominativo', sede_operativa: 'Sede operativa', ruolo: 'Ruolo', nome: 'Nome',
    num_uomini: 'N. uomini', num_donne: 'N. donne', num_minori: 'N. minori',
    // Ciclo lavoro / rischi
    descrizione: 'Descrizione', attrezzature: 'Attrezzature', rischi: 'Rischi',
    categorie_lavoratori: 'Categorie lavoratori', gruppi: 'Gruppi omogenei',
    rischi_ulteriori: 'Altri rischi', formazioni_richieste: 'Formazioni richieste',
    mmc: 'Movimentazione carichi', traino_spinta: 'Traino / spinta',
    movimenti_ripetitivi: 'Movimenti ripetitivi', biologico: 'Rischio biologico', chimico: 'Rischio chimico',
    // Luoghi
    denominazione: 'Denominazione', superficie_mq: 'Superficie (m²)',
    caratteristica: 'Caratteristica', attivita_svolte: 'Attività svolte',
    segnaletica_mancante: 'Segnaletica mancante', agibilita: 'Agibilità',
    idoneita_servizi_igienici: 'Idoneità servizi igienici', idoneita_spogliatoi: 'Idoneità spogliatoi',
    scaffalature: 'Scaffalature', deroga_seminterrati: 'Deroga seminterrati',
    autorizzazione_ex67: 'Autorizzazione ex art. 67',
    // Impianti
    elettrico: 'Impianto elettrico', termico: 'Impianto termico', aeraulico: 'Impianto aeraulico',
    dichiarazione_conformita: 'Dichiarazione di conformità',
    progetto_stato: 'Progetto impianto (stato)', progetto_caratt: 'Caratteristiche del progetto',
    denuncia_esercizio: 'Denuncia di messa in esercizio',
    terra_anno_verifica: 'Impianto di terra — anno ultima verifica',
    terra_periodicita: 'Impianto di terra — periodicità verifiche',
    atmosferiche: 'Protezione scariche atmosferiche', stato: 'Stato',
    pot_6kw: 'Potenza oltre 6 kW', vol_200: 'Volume oltre 200 m³',
    // Chimico
    prodotti: 'Prodotti chimici', frasi_h: 'Frasi H', sds_allegata: 'Scheda di sicurezza allegata',
    esposizione_kg_sett: 'Esposizione (kg/settimana)', esposizione_perc_giorn: 'Esposizione (% giornata)',
    gruppi_esposti: 'Gruppi esposti',
    // Segnaletica
    divieto: 'Divieto', avvertimento: 'Avvertimento', prescrizione: 'Prescrizione',
    salvataggio_soccorso: 'Salvataggio / soccorso', informazione: 'Informazione',
    antincendio: 'Antincendio', vie_circolazione: 'Vie di circolazione',
    // Incendio / emergenza
    aree: 'Aree', livello_formazione: 'Livello formazione antincendio',
    idoneita_tecnica: 'Idoneità tecnica addetti', strategia: 'Strategia antincendio',
    // MMC / OCRA
    sesso: 'Sesso operatore', eta: 'Fascia di età', mansioni: 'Mansioni',
    fase_lavoro: 'Fase di lavoro', frequenza: 'Frequenza', forza: 'Forza',
    durata_ore: 'Durata (ore)', gruppo: 'Gruppo omogeneo',
    // Stress / rischi specifici
    indicatori: 'Indicatori', microclima: 'Microclima', presente: 'Presente',
  };

  function _clPretty(key) {
    if (CHECKLIST_LABELS[key] !== undefined) return CHECKLIST_LABELS[key];
    return String(key).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  function _clIsBoolStr(v) { return v === 'True' || v === 'False' || v === 'true' || v === 'false'; }
  function _clPathAttr(path) { return escAttr(JSON.stringify(path)); }

  async function openChecklist() {
    // Carica sempre il JSON dal percorso del cliente corrente (funziona anche
    // per i clienti già salvati, dove state.jsonRaw non è ancora in memoria, e
    // garantisce di mostrare i dati del cliente giusto).
    const path = state.currentClient?.json_path;
    if (!path) { toast('Percorso JSON non disponibile per questo cliente.', 'error'); return; }
    showLoading('Lettura JSON…');
    const res = await call('load_json_from_path', path);
    hideLoading();
    if (!res || res.error || !res.json_raw) {
      toast(res?.error || 'Impossibile leggere il JSON del cliente.', 'error'); return;
    }
    state.jsonRaw = res.json_raw;
    state.extracted = res.extracted || state.extracted;
    state.checklistDraft = JSON.parse(JSON.stringify(res.json_raw));
    _ensureChecklistSkeleton(state.checklistDraft);
    const ov = document.createElement('div');
    ov.className = 'checklist-overlay';
    ov.id = 'checklist-overlay';
    ov.innerHTML = `
      <div class="cl-modal">
        <div class="cl-header">
          <div class="cl-title">Checklist dati tecnico — ${escHtml(state.currentClient?.name || '')}</div>
          <div class="cl-header-actions">
            <button class="btn btn-outline" data-cl-action="close">Annulla</button>
            <button class="btn btn-primary" data-cl-action="save">Salva e sovrascrivi JSON</button>
          </div>
        </div>
        ${_nCapModificati() > 0 ? `<div class="cl-red-warn">${_WARN_TRI} Hai già modificato ${_nCapModificati()} capitolo/i: salvando e sovrascrivendo il JSON <b>tutte le modifiche fatte andranno perse</b>.</div>` : ''}
        <div class="cl-intro">Controlla e correggi i dati inseriti dal tecnico. Al salvataggio il JSON viene
          sovrascritto e diventa la base <b>definitiva</b> per la generazione del DVR (viene comunque conservato un backup).</div>
        <div id="cl-warnings"></div>
        <input class="cl-search" type="text" placeholder="Filtra campi…" data-cl-action="search">
        <div class="cl-body">${_buildChecklistChapters(state.checklistDraft)}</div>
      </div>`;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    ov.addEventListener('input', _onChecklistInput);
    ov.addEventListener('change', _onChecklistInput);
    ov.addEventListener('click', _onChecklistClick);
    ov.addEventListener('keyup', _onChecklistSearch);
    await _loadChecklistWarnings(path);
  }

  async function _loadChecklistWarnings(path) {
    let avvisi = [];
    try { avvisi = await call('controlla_dati', path) || []; } catch (e) { avvisi = []; }
    const box = document.getElementById('cl-warnings');
    if (!box) return;
    const aperto = document.getElementById('cl-warn-list')?.style.display === 'block';
    box.innerHTML = _wxBox(avvisi, 'cl-warn-list', 'cl-warn-chev', 'toggleChecklistWarn', '');
    if (aperto && avvisi.length) { const l = document.getElementById('cl-warn-list'); if (l) { l.style.display = 'block'; l.closest('.wx')?.classList.add('open'); } }
    _wxBind(box, true);
  }

  // Controllo dati in TEMPO REALE mentre si compila la checklist: si ricontrolla la bozza (senza salvare)
  let _clWarnT = null;
  function _clWarnLive() {
    clearTimeout(_clWarnT);
    _clWarnT = setTimeout(async () => {
      if (!document.getElementById('checklist-overlay') || !state.checklistDraft) return;
      let avvisi = [];
      try { avvisi = await call('controlla_dati', '', state.checklistDraft) || []; } catch (e) { avvisi = []; }
      if (!Array.isArray(avvisi)) avvisi = [];
      const box = document.getElementById('cl-warnings'); if (!box) return;
      const aperto = document.getElementById('cl-warn-list')?.style.display === 'block';
      box.innerHTML = _wxBox(avvisi, 'cl-warn-list', 'cl-warn-chev', 'toggleChecklistWarn', '');
      if (aperto && avvisi.length) { const l = document.getElementById('cl-warn-list'); if (l) { l.style.display = 'block'; l.closest('.wx')?.classList.add('open'); } }
      _wxBind(box, true);
    }, 700);
  }

  // Clic su una segnalazione: apre la maschera del capitolo e ne evidenzia lo spazio da completare
  function _wxBind(box, dalChecklist) {
    box.querySelectorAll('[data-cap-goto]').forEach(el => el.addEventListener('click', () => {
      const a = ((state.warnLists || {})[el.getAttribute('data-wl')] || [])[parseInt(el.getAttribute('data-wi'), 10)];
      state.pendingFocus = a ? { cap: String(a.cap_id), msg: a.messaggio, fix: a.soluzione || '', campo: a.campo || '', idx: (a.idx === undefined ? null : a.idx) } : null;
      if (dalChecklist) closeChecklist();
      editChapter(el.getAttribute('data-cap-goto'));
    }));
  }

  /* ── Campi lasciati vuoti: avviso direttamente sul campo ─────────────────── */
  const VUOTO_TXT = 'Il campo è stato lasciato vuoto';
  function _cap6VuotiHtml(s) {
    return (s.vuoti || []).map(v => `<div class="vuoto-nota" style="margin:4px 0 8px">${ic('alert', 13)} Il campo ${escHtml(v.campo)} è stato lasciato vuoto: ${escHtml(v.uso)}</div>`).join('');
  }
  function _vuotoNotaHtml(extra) {
    return `<div class="vuoto-nota">${ic('alert', 13)} ${VUOTO_TXT}${extra ? '. ' + escHtml(extra) : ''}</div>`;
  }
  function _applyPendingFocus() {
    const pf = state.pendingFocus;
    if (!pf || String(pf.cap) !== String(state.currentChapter)) return;
    state.pendingFocus = null;
    const cont = document.getElementById('manual-sections');
    if (!cont) return;
    document.getElementById('warn-focus')?.remove();
    document.getElementById('warn-float')?.remove();
    // Avviso in sovraimpressione, vicino al punto da completare; «Ho capito» lo sposta in alto nel capitolo
    state.warnPf = pf;
    const _html = (conBtn) => _alertH('warning', 'Da completare:',
      `${escHtml(pf.msg || '')}`,
      `${pf.fix ? `<p class="p-alert__hint" style="margin-top:6px"><b>Come risolvere:</b> ${escHtml(pf.fix)}</p>` : ''}
       ${conBtn}`,
      conBtn ? 'id="warn-float-card"' : 'id="warn-focus"');
    const _float = document.createElement('div');
    _float.id = 'warn-float';
    _float.innerHTML = _html(`<button type="button" class="p-btn p-btn--sm" style="margin-top:8px" onclick="App.warnFloatOk()">Ho capito</button>`);
    document.body.appendChild(_float);
    // spazio da evidenziare: gruppo/locale indicato, altrimenti il campo, altrimenti l'intero capitolo
    let el = null;
    if (pf.campo === 'cap2_gruppi' && pf.idx !== null) el = document.getElementById(`cap2-g${pf.idx}`);
    else if (pf.campo === 'cap3_locali' && pf.idx !== null) el = document.getElementById(`cap3-l${pf.idx}`);
    if (!el && pf.campo) el = document.querySelector(`[data-field-id="${pf.campo}"]`) || document.getElementById(`field-${pf.campo}`)?.closest('.field-wrap, [data-field-id]');
    if (el) {
      const body = el.querySelector(':scope > .cap2-accordion-body'); if (body) body.classList.add('open');
      let d = el.closest('details'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
      el.classList.add('warn-focus-target');
      const inp = el.querySelector('input:not([type=checkbox]), textarea, select');
      const stop = () => el.classList.remove('warn-focus-target');
      el.addEventListener('input', stop, { once: true }); el.addEventListener('change', stop, { once: true });
      setTimeout(() => { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) {} } }, 120);
    } else {
      const w = document.getElementById('warn-focus'); if (w) { w.classList.add('warn-focus-target'); w.scrollIntoView({ block: 'start' }); }
    }
    _warnFloatPlace(el);
  }

  let _warnFloatEl = null, _warnFloatCleanup = null;
  function _warnFloatPlace(target) {
    const f = document.getElementById('warn-float'); if (!f) return;
    _warnFloatEl = target;
    const place = () => {
      const fl = document.getElementById('warn-float'); if (!fl) return;
      const vh = window.innerHeight, h = fl.offsetHeight || 140;
      let top = vh - h - 90;                       // senza bersaglio: in basso, sopra la barra dei pulsanti
      if (_warnFloatEl && document.body.contains(_warnFloatEl)) {
        const r = _warnFloatEl.getBoundingClientRect();
        top = r.top + 56;                           // appena sotto la testata del punto da completare
        if (r.bottom < 120 || r.top > vh - 120) top = Math.min(Math.max(r.top + 56, 90), vh - h - 90);
        top = Math.max(90, Math.min(top, vh - h - 90));
      }
      fl.style.top = top + 'px';
    };
    place();
    setTimeout(place, 450); setTimeout(place, 900);
    const sc = () => place();
    window.addEventListener('scroll', sc, true); window.addEventListener('resize', sc);
    _warnFloatCleanup = () => { window.removeEventListener('scroll', sc, true); window.removeEventListener('resize', sc); };
  }
  function warnFloatOk() {
    if (_warnFloatCleanup) { _warnFloatCleanup(); _warnFloatCleanup = null; }
    document.getElementById('warn-float')?.remove();
    const pf = state.warnPf; const cont = document.getElementById('manual-sections');
    if (!pf || !cont) return;
    document.getElementById('warn-focus')?.remove();
    // la visuale resta dove è: l'avviso va in cima al capitolo ma il contenuto che si sta guardando non si muove
    const ancora = (_warnFloatEl && document.body.contains(_warnFloatEl)) ? _warnFloatEl : cont.firstElementChild;
    const y0 = ancora ? ancora.getBoundingClientRect().top : 0;
    cont.insertAdjacentHTML('afterbegin', _alertH('warning', 'Da completare:',
      `${escHtml(pf.msg || '')}`,
      `${pf.fix ? `<p class="p-alert__hint" style="margin-top:6px"><b>Come risolvere:</b> ${escHtml(pf.fix)}</p>` : ''}
       <button type="button" class="p-btn p-btn--sm" style="margin-top:8px" onclick="document.getElementById('warn-focus').remove()">Ho capito</button>`,
      'id="warn-focus"'));
    if (ancora) {
      let sc = cont.parentElement;
      while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      const d = ancora.getBoundingClientRect().top - y0;
      if (d) { if (sc && sc !== document.body) sc.scrollTop += d; else window.scrollBy(0, d); }
    }
  }

  function closeChecklist() {
    const ov = document.getElementById('checklist-overlay');
    if (ov) ov.remove();
    document.body.style.overflow = '';
    state.checklistDraft = null;
  }

  // Scheletro dei campi ATTESI: garantisce che la checklist mostri SEMPRE tutti i
  // campi importanti (anche se assenti nel JSON), così il tecnico può inserirli e
  // risolvere le segnalazioni. Aggiunge solo le chiavi MANCANTI (non sovrascrive).
  function _ensureChecklistSkeleton(draft) {
    if (!draft || typeof draft !== 'object') return;
    const a = draft.anagrafica = draft.anagrafica || {};
    const scalari = {
      ragione_sociale: '', partita_iva: '', codice_fiscale: '', indirizzo_sede_operativa: '',
      indirizzo_sede_legale: '', cap: '', citta: '', provincia: '',
      sede_operativa: '', telefono: '', email: '', pec: '',
      tipologia_attivita: '', codice_ateco: '',
      num_uomini: '', num_donne: '', num_minori: '', num_stranieri: '',
      rspp: '', rls: '', medico_competente: '',
    };
    for (const k in scalari) if (!(k in a)) a[k] = scalari[k];
    // Datore/i di lavoro: se manca, crea una scheda vuota compilabile
    if (!Array.isArray(a.datori_lavoro) || a.datori_lavoro.length === 0) {
      a.datori_lavoro = [{ nominativo: '', ruolo: 'Titolare' }];
    }
    // Figure/liste opzionali: non le forziamo (l'utente le aggiunge con "+ Aggiungi").
  }

  // Click su una segnalazione → apre la checklist (se chiusa), scorre al campo
  // interessato e lo evidenzia.
  async function gotoChecklistField(targetJson) {
    let target;
    try { target = JSON.parse(targetJson); } catch (e) { target = null; }
    if (!Array.isArray(target) || !target.length) return;
    if (!document.getElementById('checklist-overlay')) {
      await openChecklist();
    }
    _scrollHighlightChecklist(target);
  }

  function _findChecklistTarget(target) {
    const ov = document.getElementById('checklist-overlay');
    if (!ov) return null;
    // Miglior match sul data-cl-path (prefisso più lungo che combacia col target)
    let best = null, bestLen = -1, bestExact = false;
    ov.querySelectorAll('[data-cl-path]').forEach(el => {
      if (el.hasAttribute('data-cl-action') && el.getAttribute('data-cl-action') !== 'bool') return; // salta ✕ e + Aggiungi
      let p; try { p = JSON.parse(el.getAttribute('data-cl-path')); } catch (e) { return; }
      if (!Array.isArray(p)) return;
      const n = Math.min(p.length, target.length);
      for (let i = 0; i < n; i++) if (String(p[i]) !== String(target[i])) return;
      if (n < target.length && p.length < target.length) { /* percorso piu' corto: solo contenitore */ }
      const score = n * 10 + (p.length === target.length ? 5 : 0);
      if (score > bestLen) { best = el; bestLen = score; bestExact = (p.length === target.length && n === target.length); }
    });
    if (best) {
      if (!bestExact) { const c = best.closest('.cl-item, .cl-group'); if (c) return c; }
      return best;
    }
    // Fallback: la sottosezione della prima chiave (es. "anagrafica")
    return ov.querySelector(`[data-cl-section="${CSS.escape(String(target[0]))}"]`);
  }

  function _scrollHighlightChecklist(target) {
    const ov = document.getElementById('checklist-overlay');
    const el = _findChecklistTarget(target);
    if (!el || !ov) return;
    // Espande tutti i <details> antenati (le sezioni chiuse) e toglie il filtro di ricerca
    let d = el.closest('details');
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    const box = el.closest('.cl-field, .cl-listitem, .cl-item, .cl-group, .cl-subsec') || el;
    const body = ov.querySelector('.cl-body');
    // Scroll istantaneo calcolato sul contenitore, ripetuto dopo l'assestamento del layout
    const vai = () => {
      if (!body) { box.scrollIntoView({ block: 'center' }); return; }
      const r = box.getBoundingClientRect(), b = body.getBoundingClientRect();
      body.scrollTop += (r.top - b.top) - (b.height / 2 - r.height / 2);
    };
    vai();
    requestAnimationFrame(vai);
    setTimeout(() => {
      vai();
      box.classList.remove('cl-flash'); void box.offsetWidth; box.classList.add('cl-flash');
      const inp = box.querySelector('input, textarea, select');
      if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) {} }
      setTimeout(() => box.classList.remove('cl-flash'), 2800);
    }, 280);
  }

  function _clSubsection(sectionKey, data) {
    const title = CHECKLIST_SECTION_TITLES[sectionKey] || _clPretty(sectionKey);
    return `<div class="cl-subsec" data-cl-section="${escAttr(sectionKey)}">
      <div class="cl-subsec-title">${escHtml(title)}</div>
      ${_clRenderNode(data[sectionKey], [sectionKey])}
    </div>`;
  }

  function _buildChecklistChapters(data) {
    data = data || {};
    const usate = new Set();
    const blocks = [];
    CHECKLIST_CHAPTERS.forEach(cap => {
      const secs = cap.sections.filter(s => (s in data) && !_clEmpty(data[s]) && !_clHiddenKey(s));
      if (!secs.length) return;
      secs.forEach(s => usate.add(s));
      const inner = secs.map(s => _clSubsection(s, data)).join('');
      const open = blocks.length < 1 ? ' open' : '';
      blocks.push(`<details class="cl-section${open}">
        <summary><span class="cl-cap-num">Cap. ${cap.id}</span><span>${escHtml(cap.title)}</span></summary>
        <div class="cl-section-body">${inner}</div>
      </details>`);
    });
    // Sezioni non mappate (future/sconosciute), non nascoste → "Altri dati"
    const altre = Object.keys(data).filter(k =>
      !usate.has(k) && !_clHiddenKey(k) && !_clEmpty(data[k]));
    if (altre.length) {
      const inner = altre.map(s => _clSubsection(s, data)).join('');
      blocks.push(`<details class="cl-section">
        <summary><span>Altri dati</span></summary>
        <div class="cl-section-body">${inner}</div>
      </details>`);
    }
    return blocks.join('') || '<div class="cl-empty">Nessun dato da mostrare.</div>';
  }

  function _clRenderNode(value, path) {
    if (Array.isArray(value)) return _clRenderArray(value, path);
    if (value && typeof value === 'object') return _clRenderObject(value, path);
    return `<div class="cl-field cl-field--solo">${_clRenderScalar(value, path)}</div>`;
  }

  function _clRenderObject(obj, path) {
    // Salta le chiavi tecniche (_id, _*) e gli oggetti annidati vuoti.
    const keys = Object.keys(obj).filter(k => !_clHiddenKey(k));
    let voce = 0;
    const rows = keys.map(k => {
      const child = obj[k];
      const label = _clIsIdLike(k) ? `Voce ${++voce}` : _clPretty(k);
      if (child && typeof child === 'object') {
        if (_clEmpty(child)) return '';   // oggetto/array vuoto → niente da mostrare
        return `<div class="cl-group" data-cl-key="${escAttr(label)}">
          <div class="cl-group-label">${escHtml(label)}</div>
          <div class="cl-group-body">${_clRenderNode(child, [...path, k])}</div>
        </div>`;
      }
      return `<div class="cl-field" data-cl-key="${escAttr(label)}">
        <label class="cl-field-label">${escHtml(label)}</label>
        ${_clRenderScalar(child, [...path, k])}
      </div>`;
    }).filter(Boolean).join('');
    return rows || '<div class="cl-empty">— nessun dato —</div>';
  }

  function _clVisibleKeys(obj) { return Object.keys(obj).filter(k => !_clHiddenKey(k)); }

  // Titolo significativo di un elemento-oggetto (es. nome del gruppo omogeneo)
  function _clItemTitle(item, idx) {
    if (item && typeof item === 'object') {
      for (const k of ['nome', 'nominativo', 'denominazione', 'gruppo', 'titolo', 'fase_lavoro', 'descrizione', 'tipo']) {
        if (item[k] && typeof item[k] === 'string' && item[k].trim()) return item[k];
      }
    }
    return `#${idx + 1}`;
  }

  // Array "semplice": ogni elemento è un oggetto con UN solo campo scalare
  // visibile (es. attrezzature: [{nome}]) → lista compatta (solo i valori).
  function _clIsSimpleObjList(arr) {
    return arr.length > 0 && arr.every(it => {
      if (!it || typeof it !== 'object' || Array.isArray(it)) return false;
      const ks = _clVisibleKeys(it);
      return ks.length === 1 && (it[ks[0]] == null || typeof it[ks[0]] !== 'object');
    });
  }
  function _clIsScalarList(arr) {
    return arr.length > 0 && arr.every(it => it == null || typeof it !== 'object');
  }

  function _clListRow(scalarHtml, itemPath) {
    return `<div class="cl-listitem">
      ${scalarHtml}
      <button class="cl-rm-btn" data-cl-action="remove-item" data-cl-path="${_clPathAttr(itemPath)}" title="Rimuovi">✕</button>
    </div>`;
  }

  function _clRenderArray(arr, path) {
    const addBtn = `<button type="button" class="p-btn p-btn--sm p-add-row" data-cl-action="add-item" data-cl-path="${_clPathAttr(path)}">${ic('plus', 14)} Aggiungi</button>`;
    // Lista compatta di oggetti mono-campo (attrezzature, ruoli…): solo i valori
    if (_clIsSimpleObjList(arr)) {
      const key = _clVisibleKeys(arr[0])[0];
      const rows = arr.map((it, idx) =>
        _clListRow(_clRenderScalar(it[key], [...path, idx, key]), [...path, idx])).join('');
      return `<div class="cl-array cl-array--list">${rows}${addBtn}</div>`;
    }
    // Lista compatta di scalari
    if (_clIsScalarList(arr)) {
      const rows = arr.map((it, idx) =>
        _clListRow(_clRenderScalar(it, [...path, idx]), [...path, idx])).join('');
      return `<div class="cl-array cl-array--list">${rows}${addBtn}</div>`;
    }
    // Altrimenti: una card per elemento con TITOLO significativo (es. nome gruppo)
    const items = arr.map((item, idx) => {
      const inner = (item && typeof item === 'object')
        ? _clRenderNode(item, [...path, idx])
        : `<div class="cl-field cl-field--solo">${_clRenderScalar(item, [...path, idx])}</div>`;
      return `<div class="cl-item">
        <div class="cl-item-hdr">
          <span class="cl-item-n">${escHtml(_clItemTitle(item, idx))}</span>
          <button class="cl-rm-btn" data-cl-action="remove-item" data-cl-path="${_clPathAttr([...path, idx])}" title="Rimuovi">✕</button>
        </div>
        <div class="cl-item-body">${inner}</div>
      </div>`;
    }).join('');
    return `<div class="cl-array">
      ${items || '<div class="cl-empty">Nessun elemento</div>'}
      ${addBtn}
    </div>`;
  }

  // Scelte a valori fissi → PULSANTI (invece di testo libero tipo "non_presente").
  // Il codice interno resta invariato; è solo la maschera per il tecnico. Il valore
  // corrente è sempre incluso tra le opzioni (nessuna perdita di dati).
  const CHECKLIST_ENUMS = [
    { match: ['presente', 'non_presente'],
      opts: [['presente', 'Presente'], ['non_presente', 'Non presente']] },
    { match: ['assente'],
      opts: [['presente', 'Presente'], ['assente', 'Assente']] },
    { match: ['annuale', 'biennale', 'triennale', 'quinquennale'],
      opts: [['annuale', 'Annuale'], ['biennale', 'Biennale'], ['triennale', 'Triennale'], ['quinquennale', 'Quinquennale']] },
    { match: ['necessaria', 'non_necessaria'],
      opts: [['necessaria', 'Necessaria'], ['non_necessaria', 'Non necessaria']] },
  ];
  function _clEnumFor(v) {
    if (typeof v !== 'string' || !v) return null;
    for (const g of CHECKLIST_ENUMS) {
      if (g.match.includes(v)) {
        const has = g.opts.some(o => o[0] === v);
        return { opts: has ? g.opts : [[v, _clPretty(v)], ...g.opts] };
      }
    }
    return null;
  }

  // Campi "orario / turni di lavoro" → testo libero + inserimento guidato di fasce orarie
  function _clIsTurni(k) { return /orari|turn/i.test(String(k)); }
  function _clRenderTurni(value, path) {
    // Semplificato (feedback 2026-10-13): solo uno spazio di testo libero per
    // scrivere i turni a mano (nella maggior parte dei casi "Diurno con pausa
    // pranzo"); rimosso l'inserimento guidato di fasce orarie.
    const p = _clPathAttr(path);
    const s = value == null ? '' : String(value);
    return `<div class="cl-turni">
      <input class="cl-input" type="text" value="${escAttr(s)}"
        placeholder="es. Diurno con pausa pranzo" data-cl-path="${p}" data-cl-vtype="string">
    </div>`;
  }

  function _clRenderScalar(value, path, keyName) {
    const p = _clPathAttr(path);
    // Orario/turni → widget guidato (mostra comunque il testo del tecnico)
    const lastKey = keyName != null ? keyName : path[path.length - 1];
    if (typeof lastKey === 'string' && _clIsTurni(lastKey) &&
        (value == null || typeof value === 'string')) {
      return _clRenderTurni(value, path);
    }
    // Booleano (vero o "True"/"False") → toggle Sì/No
    if (typeof value === 'boolean' || _clIsBoolStr(value)) {
      const on = value === true || value === 'True' || value === 'true';
      const vtype = (typeof value === 'boolean') ? 'bool' : 'boolstr';
      return `<span class="cl-sn" data-cl-path="${p}" data-cl-vtype="${vtype}">${_segHtml([
        { label: 'Sì', pressed: on, attrs: ' data-cl-action="bool" data-cl-val="1"' },
        { label: 'No', pressed: !on, attrs: ' data-cl-action="bool" data-cl-val="0"' }], { sm: true })}</span>`;
    }
    // Scelta a valori fissi (es. presente / non presente / assente) → pulsanti
    const en = _clEnumFor(value);
    if (en) {
      return `<span class="cl-enum" data-cl-path="${p}">
        ${_segHtml(en.opts.map(([code, lab]) => ({ label: escHtml(lab), pressed: value === code, attrs: ` data-cl-action="enum" data-cl-code="${escAttr(code)}"` })), { sm: true })}
      </span>`;
    }
    // Numero → input numerico
    if (typeof value === 'number') {
      return `<input class="cl-input cl-num" type="number" step="any" value="${escAttr(String(value))}"
        data-cl-path="${p}" data-cl-vtype="number">`;
    }
    // null → campo vuoto (resta null se non compilato)
    if (value === null) {
      return `<input class="cl-input" type="text" value="" placeholder="— non specificato —"
        data-cl-path="${p}" data-cl-vtype="null">`;
    }
    // Testo (textarea se lungo/multilinea)
    const s = String(value);
    if (s.length > 60 || s.includes('\n')) {
      return `<textarea class="cl-input cl-textarea" rows="2" data-cl-path="${p}" data-cl-vtype="string">${escHtml(s)}</textarea>`;
    }
    return `<input class="cl-input" type="text" value="${escAttr(s)}" data-cl-path="${p}" data-cl-vtype="string">`;
  }

  function _clRef(path) {
    let node = state.checklistDraft;
    for (let i = 0; i < path.length - 1; i++) node = node[path[i]];
    return [node, path[path.length - 1]];
  }

  function _clBlankLike(sample) {
    if (Array.isArray(sample)) return [];
    if (sample && typeof sample === 'object') {
      const o = {}; for (const k in sample) o[k] = _clBlankLike(sample[k]); return o;
    }
    if (typeof sample === 'boolean') return false;
    if (sample === 'True' || sample === 'False') return 'False';
    if (typeof sample === 'number') return 0;
    return '';
  }

  function _onChecklistInput(e) {
    const el = e.target;
    if (!el.dataset || el.dataset.clPath === undefined) return;
    if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') return;
    if (el.classList.contains('cl-sn-btn')) return;
    const path = JSON.parse(el.dataset.clPath);
    const vtype = el.dataset.clVtype || 'string';
    let val = el.value;
    if (vtype === 'number') {
      const t = String(val).trim();
      if (t === '') val = null;                         // numero svuotato → null
      else { const n = Number(t.replace(',', '.')); val = isNaN(n) ? val : n; }
    } else if (vtype === 'null') {
      val = (String(val).trim() === '') ? null : val;   // resta null se vuoto
    }
    const [parent, key] = _clRef(path);
    if (parent) parent[key] = val;
    _clWarnLive();
  }

  function _onChecklistClick(e) {
    const btn = e.target.closest('[data-cl-action]');
    if (!btn) return;
    const action = btn.dataset.clAction;
    if (action === 'close') return closeChecklist();
    if (action === 'save') return saveChecklist();
    if (action === 'bool') {
      const span = btn.closest('.cl-sn');
      const path = JSON.parse(span.dataset.clPath);
      const vtype = span.dataset.clVtype;
      const on = btn.dataset.clVal === '1';
      const val = vtype === 'bool' ? on : (on ? 'True' : 'False');
      const [parent, key] = _clRef(path);
      if (parent) parent[key] = val;
      span.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      return;
    }
    if (action === 'remove-item') {
      const path = JSON.parse(btn.dataset.clPath);
      const idx = path[path.length - 1];
      const [arr] = _clRef(path);
      if (Array.isArray(arr)) { arr.splice(idx, 1); _clRefreshBody(); }
      return;
    }
    if (action === 'add-item') {
      const path = JSON.parse(btn.dataset.clPath);
      const arr = path.reduce((n, k) => n[k], state.checklistDraft);
      if (Array.isArray(arr)) { arr.push(arr.length ? _clBlankLike(arr[0]) : ''); _clRefreshBody(); }
      return;
    }
    if (action === 'enum') {
      const span = btn.closest('.cl-enum');
      const path = JSON.parse(span.dataset.clPath);
      const [parent, key] = _clRef(path);
      if (parent) parent[key] = btn.dataset.clCode;
      span.querySelectorAll('.p-seg__opt').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      return;
    }
    if (action === 'turno-add') {
      const wrap = btn.closest('.cl-guided');
      const from = wrap.querySelector('.cl-g-from').value;
      const to = wrap.querySelector('.cl-g-to').value;
      if (!from || !to) { toast('Imposta ora inizio e fine del turno.', 'error'); return; }
      const seg = `${from}-${to}`;
      const path = JSON.parse(btn.dataset.clPath);
      const [parent, key] = _clRef(path);
      const cur = (parent[key] == null ? '' : String(parent[key])).trim();
      const val = cur ? `${cur} e ${seg}` : seg;
      parent[key] = val;
      const inp = wrap.closest('.cl-turni').querySelector('input.cl-input');
      if (inp) inp.value = val;
      wrap.querySelector('.cl-g-from').value = '';
      wrap.querySelector('.cl-g-to').value = '';
      return;
    }
  }

  function _clRefreshBody() {
    const ov = document.getElementById('checklist-overlay');
    if (!ov) return;
    const body = ov.querySelector('.cl-body');
    const dets = [...body.querySelectorAll(':scope > details')];
    const openState = dets.map(d => d.open);
    const scroll = body.scrollTop;
    body.innerHTML = _buildChecklistChapters(state.checklistDraft);
    [...body.querySelectorAll(':scope > details')].forEach((d, i) => {
      if (openState[i] !== undefined) d.open = openState[i];
    });
    body.scrollTop = scroll;
  }

  function _onChecklistSearch(e) {
    if (!e.target.classList.contains('cl-search')) return;
    const q = e.target.value.trim().toLowerCase();
    const ov = document.getElementById('checklist-overlay');
    if (!ov) return;
    ov.querySelectorAll('.cl-field, .cl-group').forEach(el => {
      const key = (el.getAttribute('data-cl-key') || '').toLowerCase();
      el.style.display = (!q || key.includes(q)) ? '' : 'none';
    });
    if (q) ov.querySelectorAll('.cl-section').forEach(d => { d.open = true; });
  }

  function _nCapModificati() {
    return (state.currentClient?.chapters || []).filter(c =>
      c && !c.manual_edit && ((c.form_data && Object.keys(c.form_data).length) || c.output_path)).length;
  }
  function _redConfirm(titolo, testo, okLabel) {
    return new Promise(res => {
      const o = document.createElement('div');
      o.className = 'red-confirm-ov';
      o.innerHTML = `<div class="red-confirm">
        <div class="red-confirm-h">${_WARN_TRI}<span>${escHtml(titolo)}</span></div>
        <div class="red-confirm-t">${testo}</div>
        <div class="red-confirm-b"><button class="btn btn-outline" data-r="0">Annulla</button>
          <button class="btn red-confirm-ok" data-r="1">${escHtml(okLabel)}</button></div></div>`;
      o.addEventListener('click', ev => {
        const b = ev.target.closest('[data-r]');
        if (!b && ev.target !== o) return;
        o.remove(); res(!!b && b.getAttribute('data-r') === '1');
      });
      document.body.appendChild(o);
    });
  }

  async function saveChecklist() {
    const path = state.currentClient?.json_path || '';
    if (!path) { toast('Percorso JSON non disponibile.', 'error'); return; }
    const nMod = _nCapModificati();
    if (nMod > 0) {
      const ok = await _redConfirm('Attenzione: perderai le modifiche già fatte',
        `Sovrascrivendo il JSON <b>tutte le modifiche fatte ai capitoli (${nMod}) andranno perse</b>: i capitoli già compilati verranno rigenerati dai dati corretti. L'operazione non si può annullare.`,
        'Sì, sovrascrivi e perdi le modifiche');
      if (!ok) return;
    }
    showLoading('Salvataggio JSON…');
    const res = await call('save_json', path, state.checklistDraft);
    hideLoading();
    if (!res || res.error) { toast(res?.error || 'Errore nel salvataggio', 'error'); return; }
    state.jsonRaw = res.json_raw;
    if (res.extracted) state.extracted = res.extracted;
    closeChecklist();
    // Le bozze dei capitoli sono state ri-derivate dal JSON corretto → ricarica
    // la history così la vista capitoli riflette lo stato aggiornato.
    await refreshHistory();
    const upd = (state.history || []).find(c => c.json_path === state.currentClient?.json_path);
    if (upd) state.currentClient = upd;
    const n = res.bozze_azzerate || 0;
    toast(n > 0
      ? `Checklist salvata. ${n} capitolo/i verranno ri-generati dai dati corretti.`
      : 'Checklist salvata: il JSON è la nuova base per il DVR.', 'success', 4500);
    if (state.currentClient) renderChaptersList(state.currentClient);
  }

  function buildFullData() {
    // Layer 1: tutti i campi estratti da json_loader.py
    // (include indirizzo_up con fallback all'indirizzo completo, unita_produttiva, ecc.)
    const data = { ...(state.extracted || {}) };

    // Layer 2: override con campi auto del schema (json_extractor, stessa fonte ma normalizzata)
    Object.assign(data, state.autoFields);

    // Layer 3: override con i valori inseriti/modificati manualmente nel form
    for (const [k, v] of Object.entries(state.formValues)) {
      data[k] = v;
    }

    // Raccogli tabelle dal DOM che non sono state aggiornate via input
    state.manualFields.filter(f => f.type === 'table').forEach(fd => {
      if (data[fd.id] === undefined) onTableChange(fd.id);
      if (state.formValues[fd.id] !== undefined) data[fd.id] = state.formValues[fd.id];
    });
    state.manualFields.filter(f => f.type === 'checkbox_group').forEach(fd => {
      onCbgChange(fd.id);
      if (state.formValues[fd.id] !== undefined) data[fd.id] = state.formValues[fd.id];
    });

    // Tabelle prefill (dal JSON) + eventuali modifiche manuali
    for (const [k, v] of Object.entries(state.tablePrefill)) {
      if (data[k] === undefined) data[k] = v;
    }

    // Normalizza formato tabelle per docx_filler
    const antinc = data['addetti_antincendio'];
    if (Array.isArray(antinc)) {
      data['addetti_antincendio'] = antinc.map(r => {
        if (Array.isArray(r)) return { nome: r[0] || '', luogo: r[1] || '' };
        return { nome: r.nominativo || r.nome || '', luogo: r.luogo || '' };
      });
    }
    const soccorso = data['addetti_primo_soccorso'];
    if (Array.isArray(soccorso)) {
      data['addetti_primo_soccorso'] = soccorso.map(r => {
        if (Array.isArray(r)) return { nome: r[0] || '', luogo: r[1] || '' };
        return { nome: r.nominativo || r.nome || '', luogo: r.luogo || '' };
      });
    }
    const soci = data['soci'];
    if (Array.isArray(soci)) {
      data['soci'] = soci.map(r => {
        if (Array.isArray(r)) return { nome: r[0] || '', qualifica: r[1] || '' };
        return r;
      });
    }

    // Defaults
    if (!data['soci']) data['soci'] = [];
    if (!data['addetti_antincendio']) data['addetti_antincendio'] = [];
    if (!data['addetti_primo_soccorso']) data['addetti_primo_soccorso'] = [];
    if (!data['gruppi']) data['gruppi'] = [];
    if (!data['fascia_dipendenti']) data['fascia_dipendenti'] = '';
    if (!data['turni']) data['turni'] = ['', '', ''];
    if (!data['dirigenti']) data['dirigenti'] = [];
    if (!data['preposti']) data['preposti'] = [];

    // Passa i dati impianti dal JSON grezzo (per cap4)
    if (state.jsonRaw && state.jsonRaw.impianti) {
      data['impianti'] = state.jsonRaw.impianti;
    }

    // Normalizza cap4_editor
    const cap4 = data['cap4_editor'];
    if (cap4 && typeof cap4 === 'object') {
      if (!cap4.attrezzature) cap4.attrezzature = [];
      data['cap4_editor'] = cap4;
    }

    // Normalizza cap5_editor (nuovo modello: toggle segnaletica)
    const cap5 = data['cap5_editor'];
    if (cap5 && typeof cap5 === 'object') {
      data['cap5_editor'] = {
        applicazione_in_azienda: cap5.applicazione_in_azienda !== false,
        impianto_termico: !!cap5.impianto_termico,
        serbatoio: !!cap5.serbatoio,
        categoria_ce: !!cap5.categoria_ce,
        gestuali: !!cap5.gestuali,
        seg_sez: cap5.seg_sez || undefined,
      };
    }

    // Normalizza cap2_gruppi: sincronizza fasi e dpi_gruppo dal DOM prima di inviare
    const cap2 = data['cap2_gruppi'];
    if (cap2 && typeof cap2 === 'object' && cap2.gruppi) {
      cap2.gruppi.forEach((g, gi) => {
        const gid = `cap2-g${gi}`;
        const fasiContainer = document.getElementById(`${gid}-fasi`);
        if (fasiContainer) {
          const rows = [...fasiContainer.querySelectorAll('.cap2-fase-row')];
          g.fasi = rows.map(r => ({
            fase: r.querySelector('input[type=text]')?.value || '',
            dpi: [...r.querySelectorAll('.cap2-fase-dpi-checks input[type=checkbox]:checked')].map(c => c.value),
          }));
          // fasi_dpi = fasi con i DPI per sottofase (consumato dal filler)
          g.fasi_dpi = g.fasi.map(f => ({ fase: f.fase, dpi: f.dpi || [] }));
        }
        if (!g.fasi) g.fasi = [];
        const dpiContainer = document.getElementById(`${gid}-dpi`);
        if (dpiContainer) {
          g.dpi_gruppo = [...dpiContainer.querySelectorAll('input[type=checkbox]:checked')].map(c => c.value);
        }
        if (!g.dpi_gruppo) g.dpi_gruppo = [];
        // I DPI di gruppo ereditano anche quelli scelti nelle singole fasi
        const _seenDpi = new Set(g.dpi_gruppo.map(d => (d || '').toLowerCase()));
        (g.fasi_dpi || []).flatMap(f => f.dpi || []).forEach(d => {
          if (d && !_seenDpi.has(d.toLowerCase())) { _seenDpi.add(d.toLowerCase()); g.dpi_gruppo.push(d); }
        });
        if (!g.schede) g.schede = Array.from({length:33}, (_,i)=>({id:i+1,presente:false,p:0,d:0}));
        g.schede.forEach(s => { s.presente = (parseInt(s.p) > 0 && parseInt(s.d) > 0); });
      });
      data['cap2_gruppi'] = cap2;
    }

    // Normalizza cap3_locali
    const cap3 = data['cap3_locali'];
    if (cap3 && typeof cap3 === 'object' && cap3.locali) {
      cap3.locali.forEach(loc => {
        if (!loc.rischi) loc.rischi = Array.from({length:16}, (_,i) => ({id:i+1, presente:false, p:0, d:0}));
        loc.rischi.forEach(r => { r.presente = (parseInt(r.p) > 0 && parseInt(r.d) > 0); });
      });
      data['cap3_locali'] = cap3;
    }

    // Normalizza cap6_editor (modello Ed. 2.0: gruppi → movimentazioni → varianti)
    const cap6 = data['cap6_editor'];
    if (cap6 && typeof cap6 === 'object') {
      if (!Array.isArray(cap6.gruppi)) cap6.gruppi = [];
      cap6.gruppi.forEach(g => {
        g.movimentazioni = (g.movimentazioni || []).filter(
          m => m && m.mov_key && Array.isArray(m.varianti) && m.varianti.length);
      });
      data['cap6_editor'] = cap6;
    }

    // Normalizza cap6b_editor (gruppi → modelli traino/spinta)
    const cap6b = data['cap6b_editor'];
    if (cap6b && typeof cap6b === 'object') {
      if (!Array.isArray(cap6b.gruppi)) cap6b.gruppi = [];
      cap6b.gruppi.forEach(g => {
        g.modelli = (g.modelli || []).filter(k => typeof k === 'string' && k);
      });
      data['cap6b_editor'] = cap6b;
    }

    // Normalizza cap7_editor (gruppi → schede-attività)
    const cap7 = data['cap7_editor'];
    if (cap7 && typeof cap7 === 'object') {
      if (!Array.isArray(cap7.gruppi)) cap7.gruppi = [];
      cap7.gruppi.forEach(g => {
        g.schede = (g.schede || []).filter(k => typeof k === 'string' && k);
      });
      data['cap7_editor'] = cap7;
    }

    // Normalizza cap20_editor
    const cap20 = data['cap20_editor'];
    if (cap20 && typeof cap20 === 'object') {
      if (!cap20.aree) cap20.aree = [];
      cap20.aree.forEach(a => {
        if (!a.classificazione) a.classificazione = {};
        if (!a.classificazione.livello) a.classificazione.livello = 'Basso';
        // CPI / DPR 151 «Rientra» ⇒ «L'azienda rientra tra quelle elencate nel DPR 151/2011»
        if ((a.cpi || a.dpr_rientra === 'rientra') && !a.classificazione.c1) {
          a.classificazione.c1 = true; a.classificazione._c1_auto = true;
          if (!a.classificazione._livello_manuale) a.classificazione.livello = 'Non Basso';
        }
      });
      cap20.idoneita_tecnica = (cap20.idoneita_tecnica === true || String(cap20.idoneita_tecnica || '').trim().toLowerCase() === 'necessaria') ? 'necessaria' : 'non_necessaria';
      if (!cap20.piano_emergenza) cap20.piano_emergenza = {c1:false, c2:false, c3:false, necessario:false};
      // c3 (luoghi rientranti nell'allegato I DPR 151/2011) è DERIVABILE:
      // se almeno un'area rientra nel DPR, c3 = Sì (non si chiede all'utente)
      if (cap20.aree.some(a => a.dpr_rientra === 'rientra')) cap20.piano_emergenza.c3 = true;
      if (!cap20.piano_emergenza.manuale)
        cap20.piano_emergenza.necessario =
          !!(cap20.piano_emergenza.c1 || cap20.piano_emergenza.c2 || cap20.piano_emergenza.c3);
      if (!cap20.livello_formazione) cap20.livello_formazione = '1';
      if (!Array.isArray(cap20.livelli_formazione) || !cap20.livelli_formazione.length) cap20.livelli_formazione = [String(cap20.livello_formazione)];
      if (!cap20.idoneita_tecnica) cap20.idoneita_tecnica = 'non_necessaria';
      if (cap20.has_cantieri === undefined) cap20.has_cantieri = false;
      data['cap20_editor'] = cap20;
    }

    // Cap0: mappa applicabilità per il docx Formalizzazione. Riflette le
    // esclusioni reali per i capitoli generati (unica fonte) + la scelta per
    // quelli informativi.
    const cap0e = data['cap0_editor'];
    if (cap0e && cap0e.applicabilita) {
      const appl = { ...cap0e.applicabilita };
      const escl = (state.currentClient && state.currentClient.capitoli_esclusi) || {};
      (state.cap0Meta || []).forEach(m => {
        if (m.core) appl[m.id] = true;
        else if (m.implementato) appl[m.id] = !escl[m.id];
      });
      data['cap0_applicabilita'] = appl;
      if (cap0e.data_emissione) data['data_emissione'] = cap0e.data_emissione;
      if (cap0e.super_g) data['cap0_super_g'] = true;
    }

    // Nomi dei gruppi omogenei dal JSON (usati da Cap17 §6.5, ecc.)
    const _grOmog = (state.jsonRaw && state.jsonRaw.ciclo_lavoro && state.jsonRaw.ciclo_lavoro.gruppi) || [];
    data['gruppi_omogenei'] = _grOmog.map(g => g.nome).filter(Boolean);

    // Normalizza cap21_editor: passa i gruppi omogenei ORIGINALI (dal JSON)
    // per la tabella §2.1.2, distinti dalle mansioni accorpate (elenco puntato).
    const cap21 = data['cap21_editor'];
    if (cap21 && typeof cap21 === 'object') {
      const gr = (state.jsonRaw && state.jsonRaw.ciclo_lavoro && state.jsonRaw.ciclo_lavoro.gruppi) || [];
      cap21.gruppi_originali = gr.map((g, i) => ({ id: i + 1, nome: g.nome || `Gruppo ${i + 1}` }));
      data['cap21_editor'] = cap21;
    }

    return data;
  }

  /* ── Preview ────────────────────────────────────────────────────────── */
  async function previewChapter() {
    const allData = buildFullData();
    showLoading('Generazione anteprima…');
    const res = await call('preview_chapter', state.currentChapter, allData,
                           state.currentClient?.json_path || '');
    hideLoading();
    if (res?.error) { toast(res.error, 'error'); return; }
    // da ora, se l'utente modifica la maschera, l'anteprima aperta è obsoleta
    state.previewOpenChapter = state.currentChapter;
    _hidePreviewStaleBanner();
    toast('Anteprima aperta in Word. Sommario e n° pagine verranno aggiornati automaticamente nell\'esportazione finale.', 'info', 5000);
  }

  /* ── Anteprima obsoleta dopo modifica maschera (feedback 2026-11-09) ──── */
  function _resetPreviewState() {
    state.previewOpenChapter = null;
    _hidePreviewStaleBanner();
  }

  function _maybeStalePreview() {
    if (state.previewOpenChapter && state.previewOpenChapter === state.currentChapter) {
      _showPreviewStaleBanner();
    }
  }

  function _showPreviewStaleBanner() {
    if (document.getElementById('preview-stale-banner')) return;
    const bar = document.createElement('div');
    bar.id = 'preview-stale-banner';
    bar.className = 'preview-stale-banner';
    bar.innerHTML =
      `<span class="psb-ico">${ic('info', 16)}</span>` +
      `<span class="psb-txt">Hai modificato i dati dopo l'anteprima: quella aperta è <b>obsoleta</b>.</span>` +
      `<button class="psb-btn" onclick="App.aggiornaAnteprima()">Chiudi e riapri anteprima</button>` +
      `<button class="psb-close" title="Ignora" onclick="App.dismissPreviewStale()">${ic('x', 14)}</button>`;
    document.body.appendChild(bar);
  }

  function _hidePreviewStaleBanner() {
    const b = document.getElementById('preview-stale-banner');
    if (b) b.remove();
  }

  function dismissPreviewStale() { _hidePreviewStaleBanner(); }

  async function aggiornaAnteprima() {
    _hidePreviewStaleBanner();
    const allData = buildFullData();
    showLoading('Aggiorno l\'anteprima…');
    const res = await call('aggiorna_anteprima', state.currentChapter, allData,
                           state.currentClient?.json_path || '');
    hideLoading();
    if (res?.error) { toast(res.error, 'error'); return; }
    state.previewOpenChapter = state.currentChapter;
    toast('Anteprima aggiornata in Word.', 'success', 4000);
  }

  // Chiamata dal backend (watcher) quando l'anteprima viene salvata in Word.
  // Il salvataggio è ORA AUTOMATICO (il watcher rende permanente la modifica a
  // ogni Save di Word): qui aggiorniamo solo il badge e diamo conferma.
  let _previewSavedToastAt = 0;
  async function onPreviewSaved() {
    try { await refreshHistory(); } catch (e) {}
    const upd = (state.history || []).find(c => c.id === state.currentClient?.id);
    if (upd) {
      state.currentClient = upd;
      if (state.view === 'client') renderChaptersList(upd);
    }
    // Evita di ripetere il toast a ogni salvataggio ravvicinato.
    const now = Date.now();
    if (now - _previewSavedToastAt > 3000) {
      _previewSavedToastAt = now;
      toast('Modifiche dell\'anteprima salvate nel capitolo', 'success', 3500);
    }
  }

  /* ── Open file ──────────────────────────────────────────────────────── */
  async function openFile(path) {
    const res = await call('open_file', path);
    if (res?.error) toast(res.error, 'error');
  }

  /* ── Apri fogli di calcolo Excel del capitolo (Cap6/7/10/11) ─────────── */
  async function apriFogliCalcolo(chapterId) {
    const allData = buildFullData();
    showLoading('Apertura fogli di calcolo in Excel…');
    const res = await call('apri_fogli_calcolo', String(chapterId), allData,
                           state.currentClient?.json_path || '');
    hideLoading();
    if (res?.error) { toast(res.error, 'error', 5000); return; }
    // Conferma + istruzioni (feedback 2026-10-13): il tecnico compila il foglio
    // in Excel, lo SALVA, e i file verranno inclusi nell'esportazione.
    toast(`${res.aperti || 0} foglio/i aperto/i in Excel. Compilali e SALVALI (⌘S): ` +
          `i fogli verranno salvati nell'esportazione del DVR.`, 'success', 7000);
  }

  /* ── Config ─────────────────────────────────────────────────────────── */
  // «Indietro» da Impostazioni / RAS: torna alla schermata di provenienza (cliente + sezione), altrimenti Home
  function _ricordaProvenienza() {
    if (state.view === 'client' && state.currentClient?.id) state.tornaA = { id: state.currentClient.id, sez: state.clientSection };
    else if (state.view === 'home') state.tornaA = null;
  }
  function tornaIndietroDa() {
    const t = state.tornaA; state.tornaA = null;
    if (t && state.history.find(c => c.id === t.id)) showClient(t.id, t.sez); else showHome();
  }

  async function showConfig() {
    _ricordaProvenienza();
    const cfg = await call('get_config') || {};
    state.config = cfg;
    const nomeEl = document.getElementById('cfg-nome-utente');
    if (nomeEl) nomeEl.value = cfg.nome_utente || '';
    document.getElementById('cfg-root-folder').value = cfg.root_folder || '';
    const clientiEl = document.getElementById('cfg-clienti-folder');
    if (clientiEl) clientiEl.value = cfg.clienti_folder || '';
    _updateDerivedPaths(cfg);
    await checkTemplate();
    showView('config');
  }

  /* ── Note di rilascio (modale) ─────────────────────────────────────── */
  function showReleaseNotes() {
    const old = document.getElementById('release-modal-overlay');
    if (old) old.remove();
    const ov = document.createElement('div');
    ov.id = 'release-modal-overlay';
    ov.className = 'survey-email-overlay';
    ov.innerHTML = `
      <div class="survey-email-card release-modal">
        <h3>Note di rilascio</h3>
        <p class="release-copyright">Il presente software è stato ideato e sviluppato da
        <strong>Marco Mancuso</strong> e <strong>Sara Carlorecchio</strong>. Opera tutelata ai sensi della normativa vigente in materia
        di diritto d'autore e proprietà intellettuale. Tutti i diritti sono riservati al titolare.
        È fatto espresso divieto di riproduzione, distribuzione, vendita, sublicenza, modifica o
        qualsiasi forma di utilizzo del software — in tutto o in parte — senza previa autorizzazione
        scritta del titolare dei diritti. La violazione di tali disposizioni costituisce illecito
        perseguibile nelle sedi competenti.</p>
        <div class="survey-email-actions">
          <button class="btn btn-primary" onclick="document.getElementById('release-modal-overlay').remove()">Chiudi</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
  }

  function _updateDerivedPaths(cfg) {
    const root  = cfg.root_folder || '';
    const panel = document.getElementById('cfg-derived-paths');
    if (panel) panel.style.display = root ? 'block' : 'none';
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || '—'; };
    set('cfg-derived-template', cfg.template_folder);
    set('cfg-derived-clienti',  cfg.clienti_folder);
    set('cfg-derived-proc',     cfg.procedure_folder);
  }

  async function pickRootFolder() {
    const folder = await call('pick_root_folder');
    if (!folder) return;
    document.getElementById('cfg-root-folder').value = folder;
    const res = await call('save_config', { root_folder: folder });
    if (res?.ok) {
      const cfg = await call('get_config');
      _updateDerivedPaths(cfg);
      await checkTemplate();
      toast('Cartella principale impostata', 'success');
    }
  }

  async function pickClientiFolder() {
    const folder = await call('pick_clienti_folder');
    if (!folder) return;
    const el = document.getElementById('cfg-clienti-folder');
    if (el) el.value = folder;
    const res = await call('save_config', { clienti_folder: folder });
    if (res?.ok) {
      toast('Cartella clienti impostata (separata dagli aggiornamenti)', 'success');
      const cfg = await call('get_config');
      state.config = cfg;
    } else {
      toast('Errore nel salvataggio della cartella clienti', 'error');
    }
  }

  async function checkTemplate() {
    const res = await call('check_template_configured');
    const status = document.getElementById('template-status');
    if (!status) return;
    status.className = 'template-status ' + (res?.ok ? 'ok' : 'warn');
    status.innerHTML = res?.ok
      ? (ic('check', 13) + ' Template trovati ✓')
      : (ic('alert', 13) + ' ' + escHtml(res?.msg || 'Nessuna cartella configurata'));
  }

  async function saveConfig() {
    const root = document.getElementById('cfg-root-folder').value;
    const nomeEl = document.getElementById('cfg-nome-utente');
    const nome = nomeEl ? nomeEl.value.trim() : '';
    const res = await call('save_config', { root_folder: root, nome_utente: nome });
    if (res?.ok) {
      toast('Configurazione salvata', 'success');
      state.config.nome_utente = nome;
      _updateAvatar(nome);
    } else toast('Errore nel salvataggio', 'error');
    const cfg = await call('get_config');
    _updateDerivedPaths(cfg);
    await checkTemplate();
  }

  /* ── Loading overlay ────────────────────────────────────────────────── */
  function showLoading(msg = 'Caricamento…') {
    if (state.navigating) return;   // passaggio tra capitoli: nessun lampo di overlay
    document.getElementById('loading-msg').textContent = msg;
    const ov = document.getElementById('loading-overlay');
    if (ov.classList.contains('visible') || _loadT) return;
    // compare solo se l'operazione dura più di ~150 ms: niente lampo per quelle veloci
    _loadT = setTimeout(() => { _loadT = null; ov.classList.add('visible'); }, 150);
  }
  let _loadT = null;

  function hideLoading() {
    if (_loadT) { clearTimeout(_loadT); _loadT = null; }
    document.getElementById('loading-overlay').classList.remove('visible');
  }

  /* ── Toast ──────────────────────────────────────────────────────────── */
  /* ── Aggiornamenti via GitHub ───────────────────────────────────────── */
  let _updRetry = 0, _updLast = 0;
  function _updKey(info) { return `${info.app_version_remote || ''}|${info.app_build_remote || ''}`; }

  async function _checkUpdates() {
    _updLast = Date.now();
    try {
      const info = await call('updater_check');
      if (!info || !info.ok) {                             // offline/errore: riprova (max 3 volte)
        if (_updRetry < 3) { _updRetry++; setTimeout(_checkUpdates, 60000); }
        return;
      }
      _updRetry = 0;
      if (!info.app_update) return;                        // già aggiornato
      state._updateInfo = info;
      // Schermata a tutto schermo; se l'utente ha scelto «Più tardi» per QUESTA
      // versione resta solo il promemoria in basso (riappare all'avvio successivo).
      if (state._updSnooze === _updKey(info)) _renderUpdateBanner(info);
      else _renderUpdateOverlay(info);
    } catch (e) { /* l'assenza di rete non deve disturbare l'avvio */ }
  }

  // Controlli periodici: ogni 30 minuti e quando la finestra torna in primo piano.
  function _avviaControlloPeriodico() {
    setInterval(_checkUpdates, 30 * 60 * 1000);
    window.addEventListener('focus', () => {
      if (Date.now() - _updLast > 10 * 60 * 1000) _checkUpdates();
    });
  }

  // ── Avviso «nuova versione» A TUTTO SCHERMO ──
  function _renderUpdateOverlay(info) {
    const old = document.getElementById('update-overlay');
    if (old) old.remove();
    const rem = escHtml(info.app_version_remote || '');
    const loc = escHtml(info.app_version_local || '');
    const note = (info.note || []).map(n => `<li>${escHtml(n)}</li>`).join('');
    const el = document.createElement('div');
    el.id = 'update-overlay';
    el.className = 'upd-ovl';
    el.innerHTML = `<div class="upd-card" role="dialog" aria-modal="true">
      <img class="upd-logo" src="Logo_stone.png" alt="">
      ${info.prova ? '<div class="upd-prova">MODALITÀ PROVA — nessun aggiornamento reale</div>' : ''}
      <div class="upd-pill">NUOVA VERSIONE DISPONIBILE</div>
      <h2 class="upd-h">Presidia ${rem} è pronta</h2>
      <p class="upd-sub">Stai usando la versione <b>${loc}</b>${info.app_data_local ? ` (compilata il ${escHtml(info.app_data_local)})` : ''}.
        Aggiorna per avere le ultime novità e correzioni.</p>
      ${note ? `<div class="upd-box"><div class="upd-box-t">Novità</div><ul class="upd-list">${note}</ul></div>` : ''}
      <div class="upd-box upd-steps"><div class="upd-box-t">Come aggiornare</div>
        <ol><li>Apri <b>GitHub Desktop</b></li><li>Premi <b>Fetch origin</b>, poi <b>Pull origin</b></li>
        <li><b>Chiudi e riapri</b> Presidia</li></ol>
        <details class="upd-help"><summary>Compare l'errore «Unable to pull when changes are present»?</summary>
          <p>Succede quando i file dell'app in questa cartella risultano modificati. Non perdi nulla: i clienti sono salvati a parte, nei Documenti.</p>
          <ol><li>In GitHub Desktop apri la scheda <b>Changes</b></li>
            <li>Tasto destro su un file → <b>Discard all changes…</b> → conferma</li>
            <li>Premi di nuovo <b>Pull origin</b></li></ol></details></div>
      <div class="upd-act">
        <button class="btn btn-primary upd-go" onclick="App.updaterOpenGithub()">Apri GitHub Desktop</button>
        ${info.obbligatorio ? '' : '<button class="btn btn-ghost upd-later" onclick="App.updaterLater()">Più tardi</button>'}
      </div>
      ${info.obbligatorio ? '<p class="upd-oblig">Questo aggiornamento è obbligatorio.</p>' : ''}
    </div>`;
    document.body.appendChild(el);
    const bar = document.getElementById('update-banner'); if (bar) bar.remove();
  }

  function updaterLater() {
    const info = state._updateInfo;
    if (info) { state._updSnooze = _updKey(info); }
    const el = document.getElementById('update-overlay'); if (el) el.remove();
    if (info) _renderUpdateBanner(info);                   // promemoria discreto
  }

  function updaterShow() {
    if (state._updateInfo) _renderUpdateOverlay(state._updateInfo);
  }

  // Controllo MANUALE (clic sul badge versione): dà SEMPRE un riscontro visibile,
  // così è facile verificare che il meccanismo funzioni (feedback Marco).
  async function controllaAggiornamenti() {
    showLoading('Controllo aggiornamenti…');
    let info = null;
    try { info = await call('updater_check'); } catch (e) {}
    hideLoading();
    if (!info || !info.ok) {
      toast('Impossibile verificare gli aggiornamenti ora (connessione assente o GitHub non raggiungibile).', 'error', 5000);
      return;
    }
    if (info.app_update) {
      state._updateInfo = info;
      _renderUpdateOverlay(info);
    } else {
      toast(`Sei già alla versione più recente (${info.app_version_local || ''}).`, 'info', 4000);
    }
  }

  // Banner SOLO informativo: avvisa che c'è una nuova versione su GitHub e
  // offre un pulsante che apre il repo. NON scarica né modifica file in locale
  // (l'aggiornamento si fa con GitHub Desktop → Pull, come sempre).
  function _renderUpdateBanner(info) {
    const old = document.getElementById('update-banner');
    if (old) old.remove();
    const ver = escHtml(info.app_version_remote || '');
    const bar = document.createElement('div');
    bar.id = 'update-banner';
    bar.className = 'update-banner';
    bar.innerHTML =
      `<span class="ub-ico">${ic('download', 16)}</span>` +
      `<span class="ub-txt">È disponibile una nuova versione${ver ? ` (${ver})` : ''} · aggiornala con GitHub Desktop</span>` +
      `<span class="ub-actions"><button class="ub-btn ub-primary" onclick="App.updaterShow()">Dettagli</button></span>` +
      `<button class="ub-close" title="Chiudi" onclick="App.updaterDismiss()">${ic('x', 14)}</button>`;
    document.body.appendChild(bar);
  }

  async function updaterOpenGithub() {
    try { await call('apri_github'); } catch (e) {}
  }

  function updaterDismiss() {
    const bar = document.getElementById('update-banner');
    if (bar) bar.remove();
  }

  async function updaterApplySupporto() {
    const info = state._updateInfo || {};
    const list = info.supporto_changed || [];
    if (!list.length) { updaterDismiss(); return; }
    if (!info.root_configurata) {
      toast('Configura prima la cartella di supporto nelle impostazioni', 'error');
      return;
    }
    showLoading(`Aggiornamento file di supporto… (${list.length})`);
    const res = await call('updater_apply_supporto', list);
    hideLoading();
    if (res && res.ok) {
      toast(`Aggiornati ${res.scaricati} file di supporto`, 'success');
      updaterDismiss();
    } else {
      const falliti = (res && res.falliti) ? res.falliti.length : 0;
      const scar = (res && res.scaricati) || 0;
      const extra = (res && res.errore) ? ': ' + res.errore : '';
      toast(`Aggiornati ${scar}, non riusciti ${falliti}${extra}`, 'error', 5000);
    }
  }

  async function updaterDownloadApp() {
    const res = await call('updater_download_app');
    if (res && res.ok) {
      toast("Download avviato nel browser: scarica lo ZIP e sostituisci l'app", 'info', 6000);
    } else {
      toast('Impossibile avviare il download della nuova app', 'error');
    }
  }

  function toast(msg, type = 'info', duration = 3500) {
    const toastIcons = {
      success: ic('check',  14),
      error:   ic('x',      14),
      info:    ic('info',   14),
    };
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.innerHTML = `<span class="toast-icon">${toastIcons[type] || toastIcons.info}</span><span>${escHtml(msg)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, duration);
  }

  /* Selettore Sì/No e scelte brevi (DESIGN.md §5.2): stesso markup di PUI.seg(), in forma di stringa HTML.
     opts: [{label, onclick, pressed, id}]. L'opzione scelta ha aria-pressed="true" (blu pieno, sempre). */
  // ── Avvisi (Passaggio 4): stesso markup di PUI.alert (testo con HTML ammesso) ──
  const _ALERT_IC = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
    danger: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'
  };
  const _alertIcon = (tone) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_ALERT_IC[tone] || _ALERT_IC.info}</svg>`;
  const _alertH = (tone, title, bodyHtml, extraHtml = '', attrs = '') =>
    `<div class="p-alert p-alert--${tone}" role="${tone === 'danger' ? 'alert' : 'note'}" ${attrs}><span class="p-alert__icon">${_alertIcon(tone)}</span><div class="p-alert__body"><p>${title ? `<span class="p-alert__title">${title}</span> ` : ''}${bodyHtml}</p>${extraHtml}</div></div>`;

  // ── Pulsanti (Passaggio 3): stesso markup di PUI.addRow / PUI.addBlock / PUI.removeButton ──
  const _addRowH   = (onclick, label, attrs = '') => `<button type="button" class="p-btn p-btn--sm p-add-row" ${attrs} onclick="${onclick}">${ic('plus', 14)} ${label}</button>`;
  const _addBlockH = (onclick, label) => `<button type="button" class="p-add-block" onclick="${onclick}">+ ${label}</button>`;
  const _rmH       = (onclick, label = 'Elimina') => `<button type="button" class="p-btn p-btn--icon p-btn--danger" aria-label="${label}" title="${label}" onclick="${onclick}">${ic('x', 16)}</button>`;

  function _segHtml(opts, o = {}) {
    return `<div class="p-seg${o.sm ? ' p-seg--sm' : ''}"${o.id ? ` id="${o.id}"` : ''} role="group" aria-label="${escAttr(o.label || '')}">` +
      opts.map(x => `<button type="button" class="p-seg__opt"${x.id ? ` id="${x.id}"` : ''} aria-pressed="${x.pressed ? 'true' : 'false'}"${x.onclick ? ` onclick="${x.onclick}"` : ''}${x.attrs || ''}>${x.label}</button>`).join('') +
      `</div>`;
  }
  const _segSiNo = (si, onSi, onNo, o = {}) => _segHtml([
    { label: 'Sì', pressed: si === true, onclick: onSi, id: o.idSi },
    { label: 'No', pressed: si === false, onclick: onNo, id: o.idNo }], o);
  // imposta l'opzione scelta (indice) di un selettore già in pagina
  function _segSet(group, idx) {
    if (!group) return;
    group.querySelectorAll('.p-seg__opt').forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
  }

  /* ── Utilities ──────────────────────────────────────────────────────── */
  function escHtml(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function escAttr(s) {
    return String(s ?? '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Escape per stringhe passate DENTRO un handler JS inline (on*="App.fn('...')").
  // escAttr NON basta: l'apostrofo (&#39;) viene ridecodificato dall'HTML e rompe
  // il literal JS. JSON.stringify produce una stringa JS valida e ci togliamo gli
  // apici esterni (li mettiamo noi nel template).
  function escJs(s) {
    return escAttr(JSON.stringify(String(s ?? '')).slice(1, -1));
  }

  /* ── Export bulk ────────────────────────────────────────────────────── */
  async function exportClientDocx() {
    if (!state.currentClient?.json_path) return;
    const hasDocs = (state.currentClient.chapters || []).some(ch => ch.output_path);
    if (!hasDocs) { toast('Nessun documento generato per questo cliente', 'error'); return; }
    showLoading('Copia DOCX in corso…');
    const res = await call('export_client_docx', state.currentClient.json_path);
    hideLoading();
    if (!res || res.cancelled) return;
    if (res.ok) toast(`${res.count} file copiati in: ${res.dest}`, 'success', 5000);
    else toast(res.error || 'Errore durante l\'esportazione', 'error');
  }

  async function exportClientPdf() {
    if (!state.currentClient?.json_path) return;
    const hasDocs = (state.currentClient.chapters || []).some(ch => ch.output_path);
    if (!hasDocs) { toast('Nessun documento generato per questo cliente', 'error'); return; }
    showLoading('Conversione PDF (Word in apertura)…');
    const res = await call('export_client_pdf', state.currentClient.json_path);
    hideLoading();
    if (!res || res.cancelled) return;
    if (res.ok) toast(`${res.count} PDF salvati in: ${res.dest}`, 'success', 5000);
    else toast(res.error || 'Errore durante la conversione', 'error');
  }

  /* ── Custom dropdown wrapper ─────────────────────────────────────────── */
  function wrapSelectCustom(sel) {
    if (!sel || sel.dataset.cselWrapped || sel.classList.contains('csel-hidden')) return;
    if (sel.closest('.csel')) return;
    sel.dataset.cselWrapped = '1';
    sel.classList.add('csel-hidden');

    const wrap = document.createElement('div');
    wrap.className = 'csel';

    const chevron = `<svg class="csel-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'csel-btn';
    btn.innerHTML = `<span class="csel-val"></span>${chevron}`;
    wrap.appendChild(btn);

    const panel = document.createElement('div');
    panel.className = 'csel-panel';
    panel.setAttribute('role', 'listbox');
    document.body.appendChild(panel);

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);

    function _posPanel() {
      const r = btn.getBoundingClientRect();
      panel.style.top   = `${r.bottom + 4}px`;
      panel.style.left  = `${r.left}px`;
      panel.style.width = `${r.width}px`;
    }

    const searchable = !!sel.dataset.searchable;

    function _renderOpts(filter) {
      const q = (filter || '').toLowerCase();
      let optsContainer = panel.querySelector('.csel-opts');
      if (!optsContainer) {
        optsContainer = document.createElement('div');
        optsContainer.className = 'csel-opts';
        panel.appendChild(optsContainer);
      }
      optsContainer.innerHTML = '';
      const val = sel.value;
      Array.from(sel.options).forEach(opt => {
        if (q && !opt.text.toLowerCase().includes(q)) return;
        const d = document.createElement('div');
        d.className = 'csel-opt' + (opt.value === val ? ' csel-sel' : '');
        d.setAttribute('role', 'option');
        d.dataset.val = opt.value;
        d.textContent = opt.text;
        d.addEventListener('mousedown', e => {
          e.preventDefault();
          sel.value = d.dataset.val;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          _close();
          _sync();
        });
        optsContainer.appendChild(d);
      });
    }

    function _sync() {
      if (searchable) {
        _renderOpts(panel.querySelector('.csel-search')?.value || '');
      } else {
        panel.innerHTML = '';
        _renderOpts('');
      }
      const selOpt = sel.options[sel.selectedIndex];
      btn.querySelector('.csel-val').textContent = selOpt ? selOpt.text : '';
    }

    function _open() {
      if (searchable && !panel.querySelector('.csel-search')) {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'csel-search';
        inp.placeholder = 'Cerca…';
        inp.addEventListener('input', () => _renderOpts(inp.value));
        panel.insertBefore(inp, panel.firstChild);
      }
      _posPanel();
      wrap.classList.add('open');
      panel.classList.add('open');
      if (searchable) setTimeout(() => panel.querySelector('.csel-search')?.focus(), 10);
    }
    function _close() {
      wrap.classList.remove('open');
      panel.classList.remove('open');
    }

    btn.addEventListener('click', () => wrap.classList.contains('open') ? _close() : _open());
    document.addEventListener('mousedown', e => {
      if (!wrap.contains(e.target) && !panel.contains(e.target)) _close();
    });
    sel.addEventListener('change', _sync);

    _sync();
  }

  // Auto-wrap any <select> inserted into the DOM
  const _cselObs = new MutationObserver(mutations => {
    mutations.forEach(m => m.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return;
      const sels = node.tagName === 'SELECT'
        ? [node]
        : [...(node.querySelectorAll?.('select:not(.csel-hidden)') ?? [])];
      sels.forEach(wrapSelectCustom);
    }));
  });
  _cselObs.observe(document.body, { childList: true, subtree: true });

  async function exportAllTogether() {
    if (!state.currentClient?.json_path) return;
    const hasDocs = (state.currentClient.chapters || []).some(ch => ch.output_path);
    if (!hasDocs) { toast('Nessun documento generato per questo cliente', 'error'); return; }
    showLoading('Esporta DOCX + PDF in corso…');
    const res = await call('export_client_all', state.currentClient.json_path);
    hideLoading();
    if (!res || res.cancelled) return;
    if (res.ok) toast(`${res.count} documenti (DOCX + PDF) salvati in: ${res.dest}`, 'success', 5000);
    else toast(res.error || 'Errore durante l\'esportazione', 'error');
  }

  function _buildSuggestedName(chId, formData) {
    const prefix = {
      '1':'1_Anagrafica','2':'2_ValRischi','3':'3_Luoghi','4':'4_Attrezzature',
      '5':'5_Segnaletica','6':'6_MMC','7':'7_MovimentiRipetitivi','8':'8_Videoterminali',
      '10':'10_Rumore','11':'11_Vibrazioni','14':'14_Chimico','17':'17_Biologico',
      '20':'20_Incendio','21':'21_StressLavoro','22':'22_NearMiss',
    }[String(chId)] || `${chId}_Cap`;
    const rag = ((formData && formData.ragione_sociale) || 'Azienda')
      .replace(/[^\w\s-]/g, '').trim();
    return `${prefix}_${rag}.docx`;
  }

  async function compileAllToFolder(format) {
    const client = state.currentClient;
    if (!client) return;
    // Gate template: evita errori a raffica se la cartella template non è configurata
    const tmplCheck = await call('check_template_configured');
    if (!tmplCheck?.ok) {
      toast((tmplCheck?.msg || 'Template non configurato') + ' — Vai in Configurazione', 'error', 5000);
      setTimeout(() => showConfig(), 700);
      return;
    }
    // Export di TUTTI i capitoli applicabili (attivi, non esclusi, non nascosti),
    // ANCHE quelli non ancora aperti nella maschera (feedback Marco 2026-11-12,
    // #17/#18 Cap22): per i capitoli senza bozza il backend ricostruisce dal JSON
    // del cliente (prefill in `_merge_json_prefill` + `_capitoli`). I capitoli già
    // lavorati portano la loro form_data / modifica manuale.
    const _lavorati = new Map((client.chapters || []).map(c => [c.id, c]));
    const chaptersList = (state.chaptersCache || [])
      .filter(ch => ch.active && !_isCapEscluso(ch.id)
                    && !_hiddenForClient(ch.id, client))
      .map(ch => {
        const w = _lavorati.get(ch.id) || {};
        return {
          id: ch.id,
          form_data: w.form_data || {},
          suggested_name: _buildSuggestedName(ch.id, w.form_data || {}),
          manual_edit: !!w.manual_edit,
          output_path: w.output_path || '',
        };
      });
    if (!chaptersList.length) {
      toast('Nessun capitolo applicabile da esportare.', 'error'); return;
    }
    const label = format === 'pdf' ? 'PDF' : format === 'all' ? 'DOCX + PDF' : 'DOCX';
    showLoading(`Generazione ${label} in corso…`);
    const apiCall = format === 'pdf' ? 'compile_all_to_folder_pdf'
                  : format === 'all' ? 'compile_all_to_folder_all'
                  : 'compile_all_to_folder';
    const res = await call(apiCall, chaptersList,
                           state.currentClient?.json_path || '');
    hideLoading();
    if (!res || res.cancelled) return;
    if (res.error) { toast(res.error, 'error'); return; }
    for (const item of (res.paths || [])) {
      const ch = (client.chapters || []).find(c => c.id === item.chapter_id);
      // I capitoli modificati a mano mantengono il loro .docx e il flag manual_edit:
      // non li ri-salviamo (altrimenti perderebbero la modifica manuale).
      if (ch && !ch.manual_edit) {
        await call('save_to_history',
          client.name || 'Azienda', client.json_path || '',
          item.chapter_id, `Capitolo ${item.chapter_id}`,
          item.path, ch.form_data
        );
      }
    }
    // Esportazione riuscita: la checklist PDF non serve più (pesa) → eliminata
    try { const _e = await call('checklist_elimina', client.json_path || ''); if (_e && _e.eliminata) { state.checklistPath = ''; state.ckOpen = false; state.vbOpen = false; state.vbDisp = false; document.body.classList.remove('vb-open'); toast('Checklist e verbale PDF eliminati dopo l\'esportazione', 'info', 3500); } } catch (e) {}
    await refreshHistory();
    const updated = state.history.find(c => c.json_path === client.json_path);
    if (updated) { state.currentClient = updated; renderChaptersList(updated); }
    const alg = res.allegati;
    const msgAlg = (alg && alg.n)
      ? ` + ${alg.n} allegati (cartella "Allegati")`
      : '';
    toast(`${res.count} document${res.count === 1 ? 'o' : 'i'} salvati${msgAlg}`, 'success', 5000);
    // #17: l'export genera anche il PIANO DI INTERVENTO del cliente (se manca
    // viene creato), usando le scelte segnaletica e il tecnico già salvati.
    try {
      const piano = await call('genera_piano_intervento', client.json_path, false);
      if (piano && !piano.error) {
        toast(`Piano di intervento generato (${piano.n_compilati || 0}/${piano.n_totali || 0} file)`,
              'success', 4000);
      } else if (piano && piano.error) {
        toast('DVR esportato, ma Piano di intervento non generato: ' + piano.error, 'info', 5000);
      }
    } catch (e) {}
  }

  /* ── Public API ─────────────────────────────────────────────────────── */
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('dvr-theme', next); } catch (e) {}
    call('save_config', { tema: next });
  }

  return {
    init, showHome, showClient, showConfig, toggleTheme,
    pickJson, chiudiChangelog, openTechDrive, apriDrive, driveChiudi, driveApriBrowser, driveApriClienteBrowser, driveApriUrl, driveOrdine, driveSortMenu, driveRecenti, driveLettera, driveAggiorna, driveFiltro, driveScegli, driveIndietro, driveScarica, onDragOver, onDragLeave, onDrop, dismissImportSuccess,
    apriRas, apriRasCliente, rasScegli, rasApriRecente, rasChiudi, rasCampo, rasGenera, rasApriCartella,
    toggleChecklistSplit, ckZoom, toggleVerbale, vbZoom, strumentoApri, strumentoSalva, strumentoElimina, onPickTipoDvr, toggleDvrType, onToggleCap2Semplificato, setClientSection, generaAllegati,
    apriCartellaAllegati, apriCartellaAllegatiCliente, apriAllegato, apriAllegatoN, onToggleAllegato,
    esportaAllegatiPdf, chiudiAlg32Fullscreen, onAlg32Toggle, onAlg32Pos,
    onPianoTecnico, onPianoEstintorePeso, generaPiano, pianoToggle, pianoOpz, pianoCampo, pianoExpand, pianoAuto,
    generaLettera, apriCartellaLettera, onLetteraToggle, onLetteraCampo, letteraAuto,
    letteraExpand, letteraExpandAll,
    onToggleTemplateCap, onToggleCapitoloEscluso, toggleShowExcluded,
    startChapter, recompileChapter, openChapterForm,
    goBackFromForm, toggleAutoSection,
    onFieldInput, onOptionSelect, onHomeSearch, onHomeFilter,
    onTableChange, addTableRow, removeTableRow,
    onCbgChange, addCbgRow, removeCbgRow,
    onInailSearch, onInailFocus, onInailBlur,
    selectInailCode, clearInailCode,
    previewChapter, aggiornaAnteprima, dismissPreviewStale,
    onPreviewSaved, openFile, apriFogliCalcolo,
    pickRootFolder, pickClientiFolder, saveConfig,
    deleteClient, applySavedFormData,
    onChapterFilter, continuaProssimo,
    // Navigazione capitoli
    saveChapterDraft, goToNextChapter, goToPrevChapter,
    editChapter, exportChapterFromHistory, previewChapterFromHistory,
    // Cap2 editor
    toggleCap2Group, onCap2FieldChange, onCap2SchedaChange,
    onCap2ListSync, onCap2ListAdd, onCap2ListRemove,
    addCap2Fase, importaFasiDaDescrizione, removeCap2Fase, onCap2FaseDpiToggle, filterDpi,
    // Cap3 editor
    toggleCap3Locale, onCap3FieldChange, onCap3RischioChange, onCap3PresenteToggle,
    onCap3AddManual, onCap3AddLocale, onCap3RemoveLocale,
    // Cap4 editor
    onCap4Change, onCap4Imp, onCap4AttrChange, onCap4AttrInclude, onCap4Ispezione,
    onCap4AttrFilter, onCap4AttrShowIncl, onCap4AttrAdd, onCap4AttrRemove,
    onCap4ProcUse, onCap4ProcSearch, onCap4ProcPick, onCap4ProcAllSuggested,
    // Cap5 editor
    warnFloatOk, onCap5Toggle, onCap5Sez, onCap5Cartello, onCap5CartTutti, onCap5Extra, onCap5Aggiungi,
    // Cap1 turno picker
    onTurnoChange, onTurniSemplice,
    // Cap8 editor
    onCap8Change,
    // Procedure picker
    onProcedureChange, filterProcedures,
    // Cap20 editor
    onCap20Field, onCap20Sn, onCap20Livello, onCap20ArrText, onCap20Gruppo,
    toggleCap20Full, onCap20Dpr,
    onCap0Toggle,
    onCap0DataEmissione,
    onCap0SuperG,
    openChecklist, closeChecklist, saveChecklist, toggleClientWarn, showClientWarn, toggleChecklistWarn, gotoChecklistField,
    onCap20Idon, onCap20AddArea, onCap20DupArea, onCap20DelArea, onCap20PE, onCap20PEOvr, onCap20StratField, onCap20StratAdeg, onCap20LF, onCap20Global, onCap20Strategia,
    onCap20DprSearch, onCap20DprSelect, onCap20DprBlur,
    toggleC20Area,
    // Cap6 editor
    onC6VarToggle, onCap6Sel, onCap6Field,
    onGruppoManuale, cap6AddS, cap6DelS, cap6DelMov, cap6Ripristina, cap7Ripristina, cap6bRipristina,
    openCap6Misure, saveCap6Misure, closeCap6Misure, onCap6MisMain, onCap6MisSub,
    // Cap10 editor
    onC10Fonometro, onC10GruppoField,
    onC10AddGruppo, onC10RemoveGruppo,
    onC10AddMisura, onC10RemoveMisura, onC10Misura, onC10Rischio,
    onC10Prescrizione,
    toggleC10Gruppo,
    // Cap14 editor
    pickSchedaValutazione, removeSchedaValutazione,
    onCap14SchedaToggle, onCap14Search,
    onCap14ProdName, onCap14ProdRemove, onCap14ProdGroup, onCap14ProdAdd,
    onCap14ProdSchedaSearch, onCap14ProdSchedaPick, onCap14ProdUseSuggested,
    // Cap7 editor
    onC7SchedaToggle, onC6bModelloToggle, onCap6bField, onCap6bMis, cap6bToggleAdd, cap6bAggiungi, cap6bRimuovi, onCap7Field, onCap7Misura, onCap7Libero, saveCap7Schede,
    cap6UsaTemplate, c6TopToggle, c6CalcToggle, onCap7Tempo, cap7ToggleAdd, cap7Aggiungi, cap7Rimuovi,
    cap6ToggleAdd, cap6Aggiungi, cap6Rimuovi,
    // Cap17 editor
    onC17Settore,
    // Cap21 editor
    onC21Settore, onC21GruppoNome, onC21MergeCheck,
    onC21AccorpaSubmit, onC21SciogliGruppo, onC21DataField,
    // Cap11 editor
    onC11Acc, onC11GruppoField, onC11Toggle, onC11Att, onC11AddAtt, onC11RemoveAtt, onC11Presc,
    onC11AddGruppo, onC11RemoveGruppo, onC11PrescrizioneGen,
    backClient, tornaIndietroDa, grpOpenToggle, exportClientDocx, exportClientPdf, exportAllTogether, compileAllToFolder,
    showReleaseNotes,
    toast, showLoading, hideLoading,
    // Aggiornamenti GitHub
    updaterDismiss, updaterApplySupporto, updaterDownloadApp, updaterOpenGithub, updaterLater, updaterShow,
    controllaAggiornamenti,
  };
})();

// Espone App su window così che il backend (watcher anteprima) possa
// invocarlo via evaluate_js("window.App.onPreviewSaved()").
window.App = App;

/* ── Bootstrap ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => App.init());
