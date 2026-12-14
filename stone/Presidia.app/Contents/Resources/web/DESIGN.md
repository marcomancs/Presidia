# Presidia — Regole grafiche

> **Per Claude Code:** leggi questo file **prima di qualsiasi modifica all'interfaccia** di Presidia (schermate, capitoli, modali, nuovi moduli).
> Le regole valgono sia per rifare la grafica attuale sia per tutto quello che si aggiunge in futuro.
> Se una regola non copre il caso, **non inventare uno stile nuovo**: scegli il componente più vicino tra quelli qui sotto e segnala il dubbio nel riepilogo finale.

---

## 0. In breve

1. **Per ogni funzione esiste un solo componente.** Un Sì/No è sempre lo stesso Sì/No, in ogni capitolo.
2. **Il colore indica sempre un significato.** Verde = OK, giallo = da decidere, rosso = escluso o rischio alto, grigio = neutro, blu = azione o informazione. Mai colori per decorare.
3. **Nessun colore o misura scritti a mano.** Si usano solo le variabili e le classi di `presidia-ui.css` (prefisso `p-`).
4. **Si cambia l'aspetto, non il funzionamento.** Restano invariati logica, ordine dei campi, `id`, `name`, attributi `data-*`, gestori di eventi e dati salvati nel JSON.
5. **Ogni nuovo componente passa da qui.** Se serve qualcosa che non esiste, va aggiunto in `presidia-ui.css` / `presidia-ui.js`, al catalogo (`catalogo.html`) e a questo file. Solo dopo si usa nella schermata.

---

## 1. I file

| File | Cosa contiene | Chi lo modifica |
|---|---|---|
| `DESIGN.md` | Queste regole | Solo quando si aggiunge o cambia un componente |
| `presidia-ui.css` | Variabili (colori, testi, spazi, angoli) e classi dei componenti | Solo per aggiungere componenti o correggere valori |
| `presidia-ui.js` | Funzioni che creano i componenti già pronti (`PUI.seg()`, `PUI.alert()`…) | Come sopra |
| `catalogo.html` | Pagina che mostra tutti i componenti, in tema chiaro e scuro | Va aggiornata insieme al CSS |

**Installazione (una volta sola):**
1. Copiare i tre file nella cartella `web/` del software, accanto agli altri file dell'interfaccia.
2. Collegare `presidia-ui.css` **dopo** gli altri fogli di stile e `presidia-ui.js` prima degli script delle schermate.
3. Aggiungere la classe `p-app` all'elemento che contiene tutta l'app (di solito `<body>`).
4. In `presidia-ui.css`, in `--p-font`, sostituire `"FONT_ATTUALE"` con il nome del font già usato dal software (va cercato nel CSS esistente). **Il font non cambia.**
5. Collegare il tema scuro: le variabili scure sono sotto `[data-theme="dark"]`. Va adattato al meccanismo già usato dal pulsante sole/luna. Ad esempio, se oggi il tema mette una classe `dark` sul body, si cambia il selettore in `.dark`.

Se il software costruisce l'HTML come stringhe invece che con il DOM, usare il **markup** indicato per ogni componente: le classi sono le stesse e il risultato deve essere identico a quello di `PUI.*`.

---

## 2. Colori

### 2.1 Colori di base

| Variabile | Chiaro | Scuro | Uso |
|---|---|---|---|
| `--p-primary` | #103D5E | #4E92CC | Pulsante principale, opzione scelta, link, schede attive |
| `--p-bg` | #F4F5F7 | #0F141B | Sfondo della pagina |
| `--p-surface` | #FFFFFF | #171D26 | Card, campi, pulsanti secondari |
| `--p-surface-muted` | #F7F8FA | #1C232E | Riquadri dentro una card (es. "Classificazione") |
| `--p-border` | #E3E6EA | #262E3A | Bordi di card, separatori di riga |
| `--p-border-control` | #D9DDE2 | #323B48 | Bordi di campi, pulsanti e selettori |
| `--p-text` | #1A1F27 | #ECEBE6 | Testo |
| `--p-text-secondary` | #6B7480 | #949DAA | Note, testo di supporto, percorso |
| `--p-text-label` | #3D4655 | #B8BFC9 | Etichette dei campi |
| `--p-sidebar` | #103D5E | #0B1118 | Barra laterale |
| `--p-group-header` | #103D5E | #1D3B57 | Intestazione di gruppi, aree, locali |

### 2.2 Colori con significato

Si usano **solo** per stati, esiti e livelli di rischio.

| Tono | Significa | Esempi d'uso |
|---|---|---|
| **success** (verde) | OK, incluso, completato, rischio basso | "Fatto", "Nel DVR", "Pre-selezionato", dati importati dal JSON |
| **warning** (giallo) | Da decidere, in corso, rischio medio | "Bozza", "Scelta tecnico", JSON senza dati per quel capitolo |
| **danger** (rosso) | Escluso, errore, rischio alto | "Escluso", template non trovato, campo obbligatorio vuoto |
| **info** (blu) | Spiegazione, aiuto | "Come si compila questo capitolo" |
| **neutral** (grigio) | Neutro, non ancora toccato | "Da fare", "Non rilevato", "In sviluppo", contatori |

Ogni tono ha tre variabili: `--p-<tono>-bg`, `--p-<tono>-text` e `--p-<tono>-border`.

**Vietato:**
- Usare il verde o il rosso per il Sì e il No. Una risposta "No" non è un errore: il Sì/No scelto è sempre blu (vedi 5.2).
- Usare colori che non sono in queste tabelle. Niente verdi "simili": oggi nel software ce ne sono tre famiglie diverse (#2E9E5B, #15803D, #155724), e da adesso il verde è uno solo.
- Dare a un'istruzione l'aspetto di un'etichetta colorata (es. "lascia vuoto se non presenti"). Le istruzioni sono note sotto il campo.

---

## 3. Testi

| Livello | Classe | Misura | Uso |
|---|---|---|---|
| Titolo pagina | `.p-page__title` / `.p-h1` | 24 px, 600 | Uno per schermata: "Cap. 20 — Valutazione del rischio incendio" |
| Titolo sezione | `.p-h2` | 17 px, 600 | "A — Pericoli di incendio", "Capitoli nel DVR" |
| Sottotitolo | `.p-h3` | 14 px, 600 | Raggruppamenti dentro una sezione |
| Testo | (base) | 14 px, 400 | Righe, domande, contenuto dei campi |
| Etichetta campo | `.p-label` | 13 px, 500 | Sopra ogni campo |
| Nota | `.p-hint`, `.p-section-note` | 12–13 px, colore secondario | Spiegazioni brevi |

**Regole di scrittura:**
- **Maiuscole solo a inizio frase** e nei nomi propri o sigle: "Gruppo omogeneo — Baristi", non "GRUPPO OMOGENEO". Niente titoli tutti in maiuscolo, nemmeno piccoli e spaziati.
- **"Sì" sempre con l'accento.** Mai "SI", "Si" o "SÌ".
- I titoli dei capitoli hanno sempre lo stesso formato: `Cap. N — Nome capitolo`. Il nome viene dalla stessa fonte per tutti i capitoli. Oggi la barra mostra "CAPITOLO 0 — CAPITOLO 0": è un errore da correggere.
- Niente punto finale nei pulsanti e nei titoli. Le note e le spiegazioni lo hanno.
- Pulsanti con un verbo: "Genera lettera", "Carica JSON RAS", "Aggiungi gruppo".
- Un testo non deve citare un pulsante che non esiste. Esempio da correggere: "procedi con Valida e Salva" nei Cap. 19 e 22.
- **Campi obbligatori: un solo asterisco rosso** (`.p-label__req`). Oggi in alcuni campi ce ne sono due.

---

## 4. Misure e impaginazione

### 4.1 Valori fissi

- **Spaziature:** solo 4 · 8 · 12 · 16 · 24 · 32 · 40 px (`--p-s1` … `--p-s7`).
- **Angoli:** 8 px per i controlli (pulsanti, campi, selettori), 12 px per card, avvisi e gruppi, a pillola per le etichette di stato.
- **Larghezza del contenuto:** 1040 px centrato (`.p-page`). Si usano 1200 px (`.p-page--wide`) solo per la home e per le schermate con tabelle larghe.
- **Margini della pagina:** 40 px ai lati, 24 px in alto.
- **Ombre:** nessuna, tranne il bordo di focus. Card e pannelli si distinguono con il bordo.

### 4.2 Struttura di ogni schermata

Tutte le schermate seguono lo stesso ordine, dall'alto in basso:

1. **Percorso** (`PUI.breadcrumb`): sostituisce TUTTI i "torna indietro". Esempio: `DVR › Resilienza Srl › Capitoli`.
2. **Titolo della pagina**, con eventuale sottotitolo e un'etichetta di stato a destra.
3. **Avviso** generale, se serve: uno solo, in cima.
4. **Contenuto**: sezioni, gruppi, card.
5. **Barra azioni** (`.p-actionbar`), se la schermata ha azioni di avanzamento (editor capitolo).

Ci sono tre modelli di schermata. Una nuova schermata usa uno di questi:

| Modello | Dove | Composizione |
|---|---|---|
| **Pannello** | Home | `.p-page--wide`, numeri riassuntivi in alto, elenco DVR + area di caricamento JSON |
| **Scheda** | Scheda cliente, RAS, Impostazioni, moduli futuri (HACCP, Cantieri, Commerciale) | `.p-page`, percorso, banner cliente (dove c'è un cliente), schede (`.p-tabs`) per le sotto-sezioni |
| **Editor** | Ogni capitolo | `.p-topbar` (percorso + titolo + stato), `.p-page` con il contenuto, `.p-actionbar` in fondo |

### 4.3 Banner del cliente

- Una sola versione, uguale in tutte le schede del cliente: iniziali, ragione sociale, data di creazione, i tre passaggi (1 Dati controllati · 2 Capitoli · 3 Genera DVR) e il pulsante "Checklist tecnico".
- Il banner occupa la stessa larghezza del contenuto che sta sotto.

### 4.4 Sotto-sezioni del cliente

- Capitoli, Allegati, Lettera di consegna e Piano di intervento sono **schede** (`.p-tabs`) sotto il banner.
- Il "Tipo di DVR" è sempre un selettore a pulsanti (`PUI.seg`) nella stessa posizione. Non va mai una volta come card grandi e una volta come menu a tendina.

---

## 5. Componenti — "se ti serve X, usa Y"

| Ti serve… | Usa | Non usare |
|---|---|---|
| Una risposta Sì / No | `PUI.seg()` (selettore) | Interruttore, caselle, pulsanti colorati verde/rosso |
| Sì / No / Non applicabile | `PUI.siNoNa()` | Tre pulsanti sciolti |
| Una scelta tra 2 e 4 opzioni (Basso/Non basso, Livello 1-2-3, Presente/Non presente, Tipo DVR) | `PUI.seg({options})` | Pulsanti singoli, radio sparsi |
| Una scelta tra 5 o più opzioni (fonometro, settore, voce INAIL) | `PUI.select()` | Selettore a pulsanti |
| Scegliere più voci da un elenco (attrezzature, procedure, allegati) | `.p-checklist` + campo di ricerca | Tabelle con colonne di Sì/No |
| Includere/escludere una riga (lettera di consegna) | `.p-check` nella riga + etichetta di stato | Bordo scuro spesso intorno alla riga |
| Accendere/spegnere un'impostazione con effetto immediato (tema scuro) | `PUI.switch()` | Interruttore per dati del DVR |
| Un testo breve | `.p-input` dentro `PUI.field()` | Campi senza etichetta |
| Un testo lungo | `.p-textarea` | |
| Un numero | `.p-input type="number"` | |
| Una data | `.p-input type="date"` | |
| Mostrare lo stato di qualcosa | `PUI.badge('<stato>')` | Testo colorato libero |
| Mostrare un conteggio ("17 campi", "3 schede") | `PUI.count()` | Etichetta colorata |
| Spiegare come si compila una sezione | `PUI.alert({tone:'info'})` | Riquadri con bordo laterale, testi in corsivo |
| Dire che i dati arrivano dal JSON | `PUI.alert({tone:'success'})` | Barre verdi diverse da capitolo a capitolo |
| Dire che nel JSON mancano i dati | `PUI.alert({tone:'warning'})` | Etichette grigie "NESSUN DATO" |
| Un errore | `PUI.alert({tone:'danger'})` | |
| Un gruppo omogeneo, un'area, un locale, una fase | `PUI.group()` | Barre blu ognuna diversa, titoli in maiuscolo |
| Aggiungere una voce a una lista | `PUI.addRow()` | |
| Aggiungere un blocco intero (gruppo, area, locale) | `PUI.addBlock()` (largo, tratteggiato, in fondo) | Pulsante blu pieno |
| Eliminare una voce | `PUI.removeButton()` (× grigia, rossa al passaggio del mouse) | × rosse fisse, × in riquadri grigi |
| Tornare indietro | `PUI.breadcrumb()` | "‹ Tutti i DVR", "‹ Home", "Torna alla Home"… |
| Una sezione vuota o non ancora disponibile | `PUI.empty()` | Testi diversi per ogni modulo |
| Una matrice P × D | `.p-pd` + `PUI.risk()` | Quadratini verdi in un capitolo e blu in un altro |
| Una finestra sopra la pagina | `.p-modal` | |

### 5.1 Pulsanti

| Tipo | Classe | Quando |
|---|---|---|
| Principale | `.p-btn .p-btn--primary` | **Uno solo per schermata** (o per modale): l'azione che porta avanti il lavoro, come "Prossimo capitolo", "Genera DVR" o "Salva" |
| Secondario | `.p-btn` | Tutte le altre azioni: "Anteprima", "Apri cartella", "Annulla" |
| Testo | `.p-btn .p-btn--ghost` | Azioni di poco peso dentro una card: "Mostra tutti", "Ripristina le schede originali" |
| Piccolo | aggiungere `.p-btn--sm` | Dentro righe, card e tabelle |
| Pericoloso | aggiungere `.p-btn--danger` | Eliminare, sovrascrivere |

```html
<button type="button" class="p-btn p-btn--primary">Prossimo capitolo</button>
<button type="button" class="p-btn">Anteprima</button>
<button type="button" class="p-btn p-btn--sm p-add-row">+ Aggiungi riga</button>
<button type="button" class="p-add-block">+ Aggiungi gruppo omogeneo</button>
```

- Un pulsante disattivato si usa solo se il motivo è evidente. Se no, il pulsante resta attivo e spiega cosa manca quando lo si preme.
- "Capitolo precedente" e "Prossimo capitolo" mostrano il numero del capitolo di destinazione (es. "‹ Cap. 17", "Cap. 21 ›") e saltano i capitoli esclusi.

### 5.2 Selettore (Sì/No e scelte brevi)

L'opzione scelta è **blu pieno**, le altre sono bianche con il testo grigio, a prescindere da quale sia la risposta. Il colore verde/giallo/rosso va solo sul **risultato** (es. livello di rischio calcolato), mai sui pulsanti della risposta.

```html
<div class="p-seg" role="group" aria-label="Soggetta a CPI">
  <button type="button" class="p-seg__opt" aria-pressed="false">Sì</button>
  <button type="button" class="p-seg__opt" aria-pressed="true">No</button>
</div>
```

Elenco di domande con risposta: ogni riga è una `.p-row`. Il selettore sta sempre nella colonna di destra, **allineato con le righe sopra e sotto**, anche quando alcune righe hanno N/A e altre no (`.p-row__control` ha una larghezza minima fissa).

```html
<div class="p-row">
  <div class="p-row__text">Compartimentazione verso altre attività</div>
  <div class="p-row__control"><!-- PUI.siNoNa() --></div>
</div>
```

**Una riga = una domanda.** Se il testo del modello contiene due domande unite (succede oggi nel Cap. 20, "Strategia antincendio"), vanno separate in due righe, ognuna con il suo selettore. Questo va fatto nel modello o nella lettura del modello, non nascondendo il testo.

### 5.3 Etichette di stato

Gli stati del software sono un elenco chiuso, definito in `PUI.STATI`. Per usarne uno nuovo bisogna prima aggiungerlo lì.

| Chiave | Testo | Tono |
|---|---|---|
| `da_fare` | Da fare | grigio |
| `bozza` | Bozza | giallo |
| `fatto` | Fatto | verde |
| `pronto` | Pronto | verde |
| `nel_dvr` | Nel DVR | verde |
| `escluso` | Escluso | rosso |
| `preselezionato` | Pre-selezionato | verde |
| `scelta_tecnico` | Scelta tecnico | giallo |
| `non_rilevato` | Non rilevato | grigio |
| `in_sviluppo` | In sviluppo (con lucchetto) | grigio |
| `nessun_dato` | Nessun dato | grigio |
| `precompilato` | Precompilato | blu |

```html
<span class="p-badge p-badge--warning">Bozza</span>
```

### 5.4 Avvisi

Un solo componente con quattro toni. Ha sempre icona, titolo breve in grassetto e una o due frasi. Si mette **in cima** alla sezione a cui si riferisce.

```html
<div class="p-alert p-alert--success" role="note">
  <span class="p-alert__icon"><!-- icona --></span>
  <div class="p-alert__body"><p><span class="p-alert__title">14 campi presi dal JSON.</span> Sono già compilati: controllali.</p></div>
</div>
```

- Al massimo **un avviso per sezione**. Se servono più informazioni, vanno in un elenco dentro lo stesso avviso.
- Niente bordo colorato solo a sinistra, niente riquadri con un'etichetta dentro ("VALUTAZIONE A MODELLI").

### 5.5 Gruppi (gruppi omogenei, aree, locali, fasi)

Un solo aspetto: barra blu con numero tondo, nome, contatore a destra e freccia per aprire o chiudere. Sotto c'è il contenuto bianco.

```html
<section class="p-group">
  <button type="button" class="p-group__head" aria-expanded="true">
    <span class="p-group__num">1</span>
    <span class="p-group__title">Gruppo omogeneo — Baristi</span>
    <span class="p-group__count">3 schede</span>
    <span class="p-group__chevron"><!-- icona freccia --></span>
  </button>
  <div class="p-group__body">…</div>
</section>
```

- Titolo: `<Tipo> — <Nome>`. Esempi: "Gruppo omogeneo — Baristi", "Area omogenea — Intera attività", "Locale — Magazzino".
- Il contatore usa sempre il formato "N cose": "3 schede", "0 modelli", "9 pericoli".
- Le azioni del gruppo (es. elimina, documento) sono icone dentro `.p-group__actions`, a destra prima della freccia.

### 5.6 Campi

```html
<div class="p-field">
  <label class="p-label" for="n-lav">Numero lavoratori totali<span class="p-label__req" aria-hidden="true">*</span></label>
  <input class="p-input" id="n-lav" type="number" placeholder="26">
  <span class="p-hint">Compresi titolari e soci lavoratori.</span>
</div>
```

- Due campi per riga con `.p-fields`, tre con `.p-fields--3`. Su schermi stretti vanno uno sotto l'altro.
- Il placeholder è un esempio reale ("Sala, cucina, magazzino"), senza "es." e senza ripetere l'etichetta.
- Le etichette sono "Etichetta campo" (13 px). Non ci sono titoli in maiuscolo sopra i campi.

### 5.7 Elenchi di spunte (attrezzature, procedure)

- Griglia a 3 colonne (`.p-checklist`), con un campo di ricerca e il conteggio ("405 procedure") sopra.
- Le voci selezionate hanno bordo e fondo blu chiaro.
- **Le voci si mostrano con `PUI.cleanLabel()`**. La funzione toglie nomi file e nomi PC ("-DESKTOP-S7JP78N", ". docx"), ripara i caratteri rovinati ("ΓÇô" → "–") e trasforma le voci TUTTE MAIUSCOLE in iniziale maiuscola. Il dato salvato non cambia. La soluzione vera è leggere i file con codifica UTF-8 e pulire i nomi alla fonte: `cleanLabel` è solo una rete di sicurezza. Voci come "Macchina caffe ├ü", dove non si capisce la lettera originale, vanno corrette a mano nel catalogo.

### 5.8 Tabelle e matrice P × D

- Tabelle dentro `.p-table-wrap`, che scorre in orizzontale se la tabella è larga.
- Matrice di rischio:
  - P e D sono pulsantini numerati (`.p-pd__opt`): il valore scelto è blu pieno, come nel selettore.
  - R è un riquadro (`PUI.risk(valore, classe)`) colorato in base alla **classe di rischio già calcolata dal software** (`low`/`medium`/`high`).
  - **Non inventare soglie nuove**: si collega il colore alla classificazione che esiste già.
  - "Presente / Non presente" (Cap. 3) usa il selettore, non pulsanti rossi pieni.

### 5.9 Stato vuoto e moduli in sviluppo

```html
<div class="p-empty">
  <span class="p-empty__icon"><!-- icona --></span>
  <p class="p-empty__title">Nessun JSON RAS caricato</p>
  <p class="p-empty__text">Carica il file esportato dalla checklist RAS.</p>
  <button type="button" class="p-btn p-btn--primary">Carica JSON RAS</button>
</div>
```

- Moduli in sviluppo (HACCP, Cantieri, Commerciale): stesso componente, con lucchetto, titolo = nome del modulo e una frase uguale per tutti ("Modulo in sviluppo: sarà disponibile prossimamente."). Una riga in più è ammessa solo per dire cosa conterrà.
- **Ogni modulo deve avere uno stato coerente in tutti i punti in cui compare.** Oggi il RAS appare come "Nessun JSON RAS" nel menu, "in sviluppo" nella scheda e funzionante nella sua pagina: va deciso un solo stato.

### 5.10 Modali

- Titolo a sinistra, pulsante × a destra, corpo che scorre, piede con "Annulla" (secondario) e un solo pulsante principale.
- Si usano per scelte brevi o controlli (Checklist dati tecnico, JSON dei tecnici). Un'attività lunga va in una pagina, non in una modale.

---

## 6. Tema scuro

- Ogni componente deve funzionare in entrambi i temi. Usando solo le variabili `--p-*` funziona da solo.
- **Anche la barra laterale cambia** (`--p-sidebar`). Oggi resta blu chiaro sul fondo scuro.
- Niente bianco o nero scritti nel codice, tranne il testo bianco sulla barra blu dei gruppi e sul pulsante principale (già gestiti dalle variabili).
- Dopo ogni modifica, controllare la schermata anche in tema scuro.

---

## 7. Accessibilità minima

- Pulsanti veri (`<button type="button">`), link veri (`<a href>`), etichette collegate ai campi (`<label for>`). Niente `div` cliccabili.
- Il selettore usa `aria-pressed`, i gruppi apribili `aria-expanded`, le schede `aria-selected`.
- I pulsanti con sola icona hanno `aria-label` ("Elimina", "Apri documento").
- Il testo grigio deve restare leggibile: non schiarire `--p-text-secondary`.
- Il focus da tastiera è sempre visibile (gestito da `.p-app :focus-visible`).

---

## 8. Checklist prima di dire "finito"

Per ogni schermata nuova o modificata:

- [ ] Ci sono solo classi `p-*` e variabili `--p-*`: nessun colore esadecimale, nessuna misura inventata, nessuno `style=""` con colori.
- [ ] Il percorso è in alto e non ci sono altri "torna indietro".
- [ ] Il titolo è nel formato giusto e c'è un solo pulsante principale.
- [ ] I Sì/No e le scelte brevi usano tutti `p-seg`, allineati a destra sulla stessa colonna.
- [ ] Le etichette di stato vengono da `PUI.STATI`.
- [ ] C'è al massimo un avviso per sezione, con il tono giusto.
- [ ] I gruppi usano `p-group`, i pulsanti "aggiungi" sono di uno dei due tipi.
- [ ] I testi sono senza MAIUSCOLO, con "Sì" accentato e un solo asterisco.
- [ ] Le etichette che arrivano da file passano da `PUI.cleanLabel()`.
- [ ] La schermata è stata controllata in tema chiaro e in tema scuro.
- [ ] Funzionamento invariato: stessi campi, stesso ordine, stesso JSON salvato.
- [ ] Gli screenshot prima/dopo sono stati confrontati e l'unica differenza è grafica.

---

## 9. Piano per sistemare la grafica attuale

Si procede **un componente alla volta su tutto il software**, non una schermata alla volta. Dopo ogni passaggio:

1. Rigenerare gli screenshot con lo stesso sistema usato per la cartella `05_Screenshot_App_Interna`.
2. Confrontarli con quelli di prima.
3. Verificare che il JSON salvato e il DVR generato siano identici su un cliente di prova (es. la copia sandbox di RESILIENZA SRL).
4. Fermarsi e chiedere conferma prima del passaggio successivo.

**Non modificare mai:** logica di compilazione, lettura del template Word, nomi dei campi del JSON, `id`, `name`, attributi `data-*`, gestori di eventi, ordine dei capitoli e delle domande.

### Passaggio 0 — Installazione
Collegare i file come da §1, impostare il font e il tema scuro, aprire `catalogo.html` e verificare che tutti i componenti si vedano bene nel software.

### Passaggio 1 — Correzioni veloci
- Titolo dell'editor: "CAPITOLO N — CAPITOLO N" → `Cap. N — <nome capitolo>` per tutti i capitoli (oggi è giusto solo nei Cap. 1 e 2).
- Doppio asterisco nei campi obbligatori (es. "RSPP - Tipologia * *").
- Testo "procedi con Valida e Salva" nei Cap. 19 e 22: il pulsante non esiste più.
- Pagina RAS senza margini: va messa dentro `.p-page`.
- Schermata di attivazione licenza: mostra "Error 404 Not Found" (`web/index.html` non trovato). Da verificare.
- Impostazioni: la cartella clienti punta a `/private/tmp/...`. Se non dipende dalla copia di prova, va segnalato all'utente: è una cartella temporanea.

### Passaggio 2 — Selettore Sì/No e scelte brevi
Sostituire con `p-seg` tutte le varianti di oggi:

| Dove | Oggi |
|---|---|
| Allegati | SI verde pieno / NO rosso pieno |
| Cap. 0, Cap. 20 | blu pieno / bianco |
| Cap. 4 (CE, Ante-CE), Cap. 5 | contorno verde / contorno rosso |
| Cap. 8 | SI grigio / NO rosso contornato |
| Cap. 3 | "Presente" blu / "Non presente" rosso pieno |
| Cap. 20 strategia | Sì / No / N/A disallineati |
| Cap. 11 | interruttori HAV / WBV → selettore Sì/No; radio accelerometro → selettore |
| Tipo DVR, Livello rischio, Livello formazione, Idoneità tecnica, Gruppi presenti | pulsanti vari → selettore |

Correggere anche le righe del Cap. 20 con due domande in una (§5.2).

### Passaggio 3 — Pulsanti
- Un solo pulsante principale per schermata.
- "Aggiungi" ridotto a due tipi:

| Dove | Oggi | Diventa |
|---|---|---|
| Cap. 1 | "+ Aggiungi riga" contornato | `addRow` |
| Cap. 2 | "+ Aggiungi" tratteggiato piccolo | `addRow` |
| Cap. 2 | "+ Aggiungi fase" | `addRow` |
| Cap. 3 | "+ Aggiungi locale" largo tratteggiato | `addBlock` |
| Cap. 4 | "+Aggiungi" | `addRow` |
| Cap. 6, 7, 6b | "+ Aggiungi valutazione specifica" | `addBlock` |
| Cap. 10 | "+ Aggiungi gruppo omogeneo" tratteggiato | `addBlock` |
| Cap. 11 | "+ Aggiungi gruppo omogeneo" blu pieno | `addBlock` |
| Cap. 14 | "+ Prodotto" | `addRow` "Aggiungi prodotto" |
| Cap. 14 | "Aggiungi SDS esterna" | `addRow` |

- Elimina: tutte le × diventano `removeButton`, comprese la × rossa delle fasi (Cap. 2) e le × in riquadri grigi.

### Passaggio 4 — Avvisi e titoli
- Box istruzioni:
  - "Come si usa la sezione" (Cap. 6), "Come si compila questo capitolo" (Cap. 10), il riquadro azzurro (Cap. 0, 20) e il riquadro con barra laterale (Cap. 5, 6, 7, 6b) → `alert info`.
  - "Dati estratti automaticamente dal file" (Cap. 1, 19, 6b, 22) → `alert success`.
  - "NESSUN DATO" (Cap. 6b) → `alert warning`.
  - "VALUTAZIONE A MODELLI" (Cap. 6, 7) → `alert info` con titolo "Valutazione a modelli.".
- Titoli di sezione ridotti a `p-h2` / `p-h3`:
  - maiuscolo grigio centrato tra due linee ("FORMALIZZAZIONE", "LUOGHI DI LAVORO"…);
  - maiuscolo blu a sinistra (lettera di consegna, "DENOMINAZIONE E DESCRIZIONE");
  - fasce grigie con numero (Cap. 10) o senza (Cap. 11, 17, 21).
- I chip piccoli in cima ai capitoli ("● 3.3 ● 3.4…"): se servono, diventano `p-count` con un'etichetta chiara. Se non servono, si tolgono. Chiedere prima.

### Passaggio 5 — Gruppi
Portare a `p-group`:
- "① Baristi" (Cap. 2, 3)
- "• Gruppo 1 — Baristi" (Cap. 6, 7, 6b)
- "BARISTI" (Cap. 14)
- "AREA OMOGENEA N° 1" e "Gestione dell'Emergenza" (Cap. 20)
- "Gruppo omogeneo 1 — Gruppo 1" (Cap. 11)
- l'elenco numerato di gruppi (Cap. 21) può restare un elenco di campi, ma con lo stesso formato dei titoli.

### Passaggio 6 — Etichette di stato
- Portare a `PUI.badge` tutte le etichette: lettera di consegna, Cap. 0 (Nel DVR / Escluso), menu moduli (In sviluppo / Nessun JSON RAS), card capitoli (Disponibile → Da fare / Bozza / Fatto).
- Le etichette usate come istruzioni ("lascia vuoto se non presenti") diventano note `.p-hint`. "precompilati" diventa `badge('precompilato')`.

### Passaggio 7 — Struttura delle schermate
- Percorso al posto di "‹ Tutti i DVR", "‹ Cosa vuoi gestire?", "‹ RESILIENZA SRL", "‹ Home", "Torna alla Home".
- Larghezze uniformate (§4.1): il banner cliente è largo quanto il contenuto.
- Banner del cliente in un'unica versione (§4.3).
- Tipo DVR sempre come selettore (§4.4).
- Moduli in sviluppo con `PUI.empty` (§5.9).
- Righe della lettera di consegna: casella + testo + etichetta, senza il bordo scuro spesso sulle righe selezionate.

### Passaggio 8 — Tema scuro
Barra laterale, gruppi, avvisi ed etichette con le variabili scure. Controllare ogni schermata.

### Passaggio 9 — Pulizia dei dati mostrati
`PUI.cleanLabel` su elenchi di attrezzature, procedure e prodotti. Poi, separatamente, sistemare la codifica alla fonte e le voci da correggere a mano.

---

## 10. Cosa NON fare (riassunto)

- Creare una variante "simile" di un componente che esiste già.
- Scrivere colori esadecimali, `rgb()`, misure in px fuori dalla scala, o `style="color:…"` nelle schermate.
- Usare verde e rosso per le risposte Sì e No.
- Scrivere titoli o etichette TUTTI IN MAIUSCOLO.
- Mettere più di un pulsante principale nella stessa schermata.
- Aggiungere "torna indietro" fatti a mano.
- Cambiare la logica, i dati o l'ordine delle domande per "far tornare" la grafica.
- Rifare più componenti nello stesso passaggio senza il confronto prima/dopo.
