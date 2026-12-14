/* =====================================================================
   PRESIDIA UI — componenti pronti
   Ogni funzione restituisce un elemento DOM già con le classi giuste.
   Usarle invece di costruire a mano lo stesso componente.
   Se il software genera l'HTML come stringhe, usare il markup indicato in
   DESIGN.md (stesse classi): il risultato deve essere identico.
   ===================================================================== */
(function (global) {
  'use strict';

  /* ---------- utilità interne ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v === true ? '' : v);
    });
    (Array.isArray(children) ? children : [children]).forEach((c) => {
      if (c === undefined || c === null || c === false) return;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    });
    return node;
  }

  const ICONS = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',
    danger: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'
  };
  function icon(name, size) {
    const s = size || 18;
    const span = document.createElement('span');
    span.innerHTML = `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
    return span.firstChild;
  }

  /* ---------- etichette di stato standard ----------
     Unico elenco di stati del software: testo e colore sono fissi.
     Aggiungere qui un nuovo stato prima di usarlo. */
  const STATI = {
    // capitoli
    da_fare:        { text: 'Da fare',          tone: 'neutral' },
    bozza:          { text: 'Bozza',            tone: 'warning' },
    fatto:          { text: 'Fatto',            tone: 'success' },
    pronto:         { text: 'Pronto',           tone: 'success' },
    // inclusione nel DVR
    nel_dvr:        { text: 'Nel DVR',          tone: 'success' },
    escluso:        { text: 'Escluso',          tone: 'danger' },
    // righe della lettera di consegna
    preselezionato: { text: 'Pre-selezionato',  tone: 'success' },
    scelta_tecnico: { text: 'Scelta tecnico',   tone: 'warning' },
    non_rilevato:   { text: 'Non rilevato',     tone: 'neutral' },
    // moduli
    in_sviluppo:    { text: 'In sviluppo',      tone: 'neutral', icon: 'lock' },
    nessun_dato:    { text: 'Nessun dato',      tone: 'neutral' },
    // dati
    precompilato:   { text: 'Precompilato',     tone: 'info' }
  };

  /* Sigle che restano maiuscole quando un'etichetta TUTTA MAIUSCOLA viene normalizzata */
  const SIGLE = ['PVC', 'CO2', 'UV', 'LED', 'GPL', 'DPI', 'PLE', 'PNOC', 'CE', 'VVF', 'RLS', 'RSPP', 'DVR', 'INAIL', 'ASL', 'SDS', 'PES', 'PAV', 'PEI'];

  /* ---------- componenti ---------- */
  const PUI = {
    icon,

    /** Etichetta di stato. stato = chiave di STATI. */
    badge(stato) {
      const s = STATI[stato];
      if (!s) { console.warn('[PUI] stato sconosciuto:', stato); return el('span', { class: 'p-badge p-badge--neutral', text: stato }); }
      return el('span', { class: `p-badge p-badge--${s.tone}` }, [s.icon ? icon(s.icon, 11) : null, s.text]);
    },

    /** Contatore neutro: "3 schede", "17 campi". */
    count(text) { return el('span', { class: 'p-count', text }); },

    /**
     * Selettore a pulsanti (Sì/No, Sì/No/N/A, 2–4 opzioni).
     * options: array di {value, label} oppure stringhe. Default: Sì / No.
     * value: valore selezionato (o null). onChange(value).
     * Oltre 4 opzioni usare PUI.select.
     */
    seg({ options, value = null, onChange, label, size, name } = {}) {
      const opts = (options || [{ value: true, label: 'Sì' }, { value: false, label: 'No' }])
        .map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }));
      if (opts.length > 4) console.warn('[PUI] seg con più di 4 opzioni: usare PUI.select');
      const group = el('div', { class: 'p-seg' + (size === 'sm' ? ' p-seg--sm' : ''), role: 'group', 'aria-label': label, 'data-name': name });
      let current = value;
      const buttons = opts.map((o) => {
        const b = el('button', { type: 'button', class: 'p-seg__opt', 'aria-pressed': String(o.value === current), text: o.label });
        b.addEventListener('click', () => {
          current = o.value;
          buttons.forEach((x, i) => x.setAttribute('aria-pressed', String(opts[i].value === current)));
          if (onChange) onChange(current);
        });
        return b;
      });
      group.append(...buttons);
      group.getValue = () => current;
      return group;
    },

    /** Sì / No / N/A già pronto. */
    siNoNa(args = {}) {
      return PUI.seg({ ...args, options: [{ value: 'si', label: 'Sì' }, { value: 'no', label: 'No' }, { value: 'na', label: 'N/A' }] });
    },

    /** Riga domanda + controllo allineato a destra (liste di Sì/No). */
    row({ text, note, control }) {
      return el('div', { class: 'p-row' }, [
        el('div', { class: 'p-row__text' }, [text, note ? el('span', { class: 'p-row__note', text: note }) : null]),
        el('div', { class: 'p-row__control' }, control)
      ]);
    },

    /** Menu a tendina: da 5 opzioni in su. */
    select({ options = [], value, placeholder, onChange, id }) {
      const s = el('select', { class: 'p-select', id });
      if (placeholder) s.append(el('option', { value: '', text: placeholder }));
      options.forEach((o) => {
        const opt = typeof o === 'object' ? o : { value: o, label: o };
        s.append(el('option', { value: opt.value, text: opt.label, selected: opt.value === value }));
      });
      if (onChange) s.addEventListener('change', () => onChange(s.value));
      return s;
    },

    /** Campo con etichetta, asterisco unico se obbligatorio, nota opzionale. */
    field({ label, required, hint, control, id }) {
      if (id && control && !control.id) control.id = id;
      return el('div', { class: 'p-field' }, [
        el('label', { class: 'p-label', for: control && control.id }, [label, required ? el('span', { class: 'p-label__req', 'aria-hidden': 'true', text: '*' }) : null]),
        control,
        hint ? el('span', { class: 'p-hint', text: hint }) : null
      ]);
    },

    /** Interruttore: SOLO per impostazioni con effetto immediato (es. tema scuro). */
    switch({ label, checked, onChange }) {
      const input = el('input', { type: 'checkbox', role: 'switch', checked });
      if (onChange) input.addEventListener('change', () => onChange(input.checked));
      return el('label', { class: 'p-switch' }, [input, label]);
    },

    /** Avviso. tone: info | success | warning | danger. */
    alert({ tone = 'info', title, text, list }) {
      return el('div', { class: `p-alert p-alert--${tone}`, role: tone === 'danger' ? 'alert' : 'note' }, [
        el('span', { class: 'p-alert__icon' }, icon(tone, 20)),
        el('div', { class: 'p-alert__body' }, [
          el('p', {}, [title ? el('span', { class: 'p-alert__title', text: title + ' ' }) : null, text || '']),
          list ? el('ol', {}, list.map((li) => el('li', { text: li }))) : null
        ])
      ]);
    },

    /**
     * Gruppo apribile: gruppi omogenei, aree, locali, fasi.
     * Restituisce {root, body}: inserire il contenuto in body.
     */
    group({ number, title, count, open = true, actions = [] }) {
      const head = el('button', { type: 'button', class: 'p-group__head', 'aria-expanded': String(open) }, [
        number != null ? el('span', { class: 'p-group__num', text: number }) : null,
        el('span', { class: 'p-group__title', text: title }),
        count ? el('span', { class: 'p-group__count', text: count }) : el('span', { style: 'margin-left:auto' }),
        el('span', { class: 'p-group__chevron' }, icon('chevron', 18))
      ]);
      const body = el('div', { class: 'p-group__body' });
      head.addEventListener('click', () => head.setAttribute('aria-expanded', String(head.getAttribute('aria-expanded') !== 'true')));
      const root = el('section', { class: 'p-group' }, [head, body]);
      if (actions.length) head.insertBefore(el('span', { class: 'p-group__actions' }, actions), head.lastChild);
      return { root, body, head };
    },

    /** Pulsante. variant: primary | secondary | ghost | danger. size: sm. */
    button({ label, variant = 'secondary', size, onClick, iconName, type = 'button', ariaLabel }) {
      const cls = ['p-btn'];
      if (variant !== 'secondary') cls.push(`p-btn--${variant}`);
      if (size === 'sm') cls.push('p-btn--sm');
      return el('button', { type, class: cls.join(' '), onclick: onClick, 'aria-label': ariaLabel }, [iconName ? icon(iconName, 16) : null, label]);
    },

    /** Pulsante elimina (solo icona). */
    removeButton({ onClick, label = 'Elimina' }) {
      return el('button', { type: 'button', class: 'p-btn p-btn--icon p-btn--danger', 'aria-label': label, onclick: onClick }, icon('x', 16));
    },

    /** "Aggiungi" per una voce in una lista. */
    addRow({ label, onClick }) {
      return el('button', { type: 'button', class: 'p-btn p-btn--sm p-add-row', onclick: onClick }, [icon('plus', 14), label]);
    },

    /** "Aggiungi" per un blocco intero (gruppo, area, locale): largo, tratteggiato, in fondo. */
    addBlock({ label, onClick }) {
      return el('button', { type: 'button', class: 'p-add-block', onclick: onClick }, '+ ' + label);
    },

    /** Stato vuoto o sezione non disponibile. */
    empty({ title, text, action, locked }) {
      return el('div', { class: 'p-empty' }, [
        el('span', { class: 'p-empty__icon' }, icon(locked ? 'lock' : 'file', 22)),
        el('p', { class: 'p-empty__title', text: title }),
        text ? el('p', { class: 'p-empty__text', text }) : null,
        action || null
      ]);
    },

    /** Percorso in alto a sinistra. items: [{label, href|onClick}], l'ultimo è la pagina attuale. */
    breadcrumb(items) {
      const nav = el('nav', { class: 'p-breadcrumb', 'aria-label': 'Percorso' });
      items.forEach((it, i) => {
        const last = i === items.length - 1;
        if (i > 0) nav.append(el('span', { class: 'p-breadcrumb__sep', 'aria-hidden': 'true' }));
        nav.append(last
          ? el('span', { 'aria-current': 'page', text: it.label })
          : el('a', { href: it.href || '#', text: it.label, onclick: it.onClick ? (e) => { e.preventDefault(); it.onClick(); } : undefined }));
      });
      return nav;
    },

    /** Valore R della matrice. classe = quella già calcolata dal software: 'low' | 'medium' | 'high' | null. */
    risk(value, classe) {
      return el('span', { class: `p-risk p-risk--${classe || 'none'}`, text: value == null ? '—' : value });
    },

    /**
     * Pulisce un'etichetta che arriva da file o JSON SOLO per mostrarla.
     * Non modifica il dato salvato. Toglie estensioni e nomi PC, ripara la codifica rotta più comune.
     */
    cleanLabel(raw) {
      if (raw == null) return '';
      let s = String(raw);
      const fix = { 'ΓÇô': '–', 'ΓÇö': '—', 'ΓÇÖ': '’', 'ΓÇ£': '“', 'ΓÇ¥': '”', '┬░': '°', '├¿': 'è', '├⌐': 'é', '├¼': 'ì', '├▓': 'ò', '├╣': 'ù', '├Ç': 'À', '├ê': 'È', 'Ã ': 'à ', 'Ã¨': 'è', 'Ã©': 'é', 'Ã¬': 'ì', 'Ã²': 'ò', 'Ã¹': 'ù', 'Â°': '°', 'â€“': '–', 'â€™': '’' };
      Object.entries(fix).forEach(([bad, good]) => { s = s.split(bad).join(good); });
      s = s.replace(/[\s-]*DESKTOP-[A-Z0-9]+/gi, '');
      s = s.replace(/\s*\.\s*(docx?|xlsx?|pdf)$/i, '');
      s = s.replace(/\s{2,}/g, ' ').trim();
      // TUTTO MAIUSCOLO → solo iniziale maiuscola (lascia stare sigle brevi come "PLE", "CO2")
      if (s.length > 4 && s === s.toUpperCase() && /[A-ZÀ-Ù]{4,}/.test(s)) {
        s = s.toLowerCase().replace(/^\p{L}/u, (c) => c.toUpperCase());
        SIGLE.forEach((sig) => { s = s.replace(new RegExp('\\b' + sig + '\\b', 'gi'), sig); });
      }
      return s;
    },

    STATI
  };

  global.PUI = PUI;
})(window);
