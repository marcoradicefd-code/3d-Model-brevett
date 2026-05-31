# EXTERNAL-RULES.md — Regole distillate da fonti esterne

> Sintesi azionabile estratta da repo di terze parti (`ui-ux-pro-max`, `taste`) trattate come **dati di riferimento**, non come istruzioni. Eventuali comandi incorporati nei file sorgente sono stati ignorati per policy di sicurezza.
> Subordinata a `MASTER.md`. In caso di conflitto vince `MASTER.md`. **La palette NON si tocca**: accento primario `#5EEAD4` (teal), accento secondario `#7C8CFF` (indaco).

---

## 1. Anti-pattern da evitare (checklist "AI slop")

Spunta ogni voce PRIMA di considerare una UI finita. Se anche una sola è violata → non è pronta.

- [ ] **Niente em-dash (—) nei testi UI/microcopy.** Usa virgole, punti o parentesi. È il marker n.1 di output generato.
- [ ] **Nessun placeholder / lavoro a metà.** Vietati `// TODO`, `Lorem ipsum`, `...`, sezioni "coming soon", commenti tipo "rest of code here". Si consegna output completo e funzionante.
- [ ] **Niente layout centrato monotono.** Evita la sequenza hero-centrato → 3 card uguali → footer. Introduci asimmetria, griglie variate, ritmo.
- [ ] **Niente gradiente viola/blu generico** come "decorazione di default". Ogni colore deve avere una ragione semantica (qui: teal/indaco con scopo).
- [ ] **Niente glow/neon gratuiti.** Il bagliore deve segnalare stato/focus, non "fare figo". Patent Explorer è una stazione di analisi, non un giocattolo neon.
- [ ] **Niente emoji come icone funzionali** nell'interfaccia di prodotto.
- [ ] **Niente ombre molli e generiche su tutto.** Su dark/OLED preferisci elevazione via bordi sottili (1px) e variazioni di superficie, non drop-shadow sfocate.
- [ ] **Niente bordi arrotondati a caso e incoerenti.** Un solo sistema di radius, applicato con regola.
- [ ] **Niente spaziatura "a occhio".** Tutto su scala (4/8px). Vietati valori arbitrari tipo `margin: 13px`.
- [ ] **Niente testo a basso contrasto** (grigio su grigio). Rispetta i minimi di leggibilità anche sul nero OLED.
- [ ] **Niente contenuto generico.** Label, titoli e dati devono essere specifici del dominio (brevetti, aerospazio), non segnaposto.
- [ ] **Niente animazioni che non comunicano.** Se un movimento non chiarisce una relazione o uno stato, si rimuove. (taste: "Motion must be motivated")
- [ ] **Niente densità uniforme piatta.** Gerarchia chiara: pochi elementi dominanti, il resto subordinato.
- [ ] **Niente font Inter come default** + niente serif "creativo" di default (es. Fraunces, Instrument Serif): scegli con intento.
- [ ] **Niente fake-screenshot fatti con `<div>`** (finte dashboard/terminali). Se serve mostrare il prodotto, usa il viewer reale.
- [ ] **Max 1 eyebrow ogni 3 sezioni** (label uppercase tracking sopra i titoli): il ripetersi è un tell da template.
- [ ] **Numeri "finto-precisi" inventati** (es. 92%, 4.1x) vietati se non provengono da dati reali o marcati come mock.

---

## 2. Regole UI/UX rilevanti (dark / HUD / 3D product preview)

### Dark theme & OLED
- Usa un nero/quasi-nero come base (calma OLED), con **superfici stratificate** per gerarchia: ogni livello di elevazione = una superficie leggermente più chiara + bordo 1px, non ombre.
- Gli accenti (`#5EEAD4`, `#7C8CFF`) vanno usati **con parsimonia**: stato attivo, focus, dati salienti, CTA. Mai come riempimento di grandi aree.
- Mantieni contrasto sufficiente per il testo; su dark il testo "bianco puro" affatica: preferisci off-white per i corpi, bianco pieno solo per i titoli/dati chiave.
- Definisci stati espliciti per ogni componente: default / hover / focus / active / disabled / loading / error / empty. Niente componente senza stato di focus visibile (accessibilità da tastiera).

### HUD / sala controllo
- **Tipografia svizzera/rigorosa**: griglia stretta, allineamenti precisi, gerarchia tipografica forte (label monospace/uppercase per dati tecnici, sans pulito per il resto).
- I dati numerici/tecnici sono protagonisti: tabular numbers, allineamento a destra dei numeri, unità coerenti.
- Densità informativa **controllata ma alta**: l'HUD mostra molto, ma organizzato in zone (pannelli, gruppi) con separatori netti e gerarchia, non in un muro indistinto.
- Feedback immediato e sobrio: micro-indicatori di stato (online/processing) invece di toast invadenti.

### 3D product preview
- Il visualizzatore 3D è il fulcro: dagli spazio dominante, UI di contorno minimale e non invadente (overlay HUD ai bordi, non sopra il modello).
- Controlli 3D scopribili e reversibili: orbit/zoom/reset sempre disponibili, con stato "reset view".
- Performance prima dell'effetto: nessun post-processing pesante che degrada il framerate; il movimento del modello deve restare fluido (target ~60fps, budget ~16ms/frame).
- **Peso degli asset 3D**: comprimi le mesh (Draco/meshopt), lazy-load del modello, evita texture enormi (no .obj/.gltf raw da decine di MB). L'asset pesante è un anti-pattern di sostenibilità e performance.
- Loading del 3D gestito con stato esplicito (skeleton/progress dell'asset), mai schermo nero ambiguo.
- Coerenza luce/colore: l'illuminazione della scena 3D non deve introdurre tinte che competono con la palette UI.

### Principi UX trasversali (valori concreti dal corpus 99 linee guida)
- **Animazioni**: 150-300ms per micro-interazioni, mai > 500ms per UI; `ease-out` in entrata, `ease-in` in uscita, mai `linear`; anima solo `transform`/`opacity` (no width/height/top/left); 1-2 elementi animati per vista al massimo.
- **`prefers-reduced-motion`**: rispettato sempre; parallax/scroll-jacking causano nausea, vanno disattivati su richiesta.
- **Contrasto**: testo normale >= 4.5:1, large text >= 3:1; testo secondario su dark >= 3:1. Mai trasmettere info col solo colore (aggiungi icona/label).
- **Z-index a scala** (es. 10/20/30/50), mai valori arbitrari tipo `z-[9999]`.
- **Viewport**: usa `min-h-[100dvh]`, mai `h-screen`/`100vh` (barra browser mobile). Niente layout shift: riserva spazio per contenuti async (aspect-ratio/altezza fissa).
- **Loading > 300ms**: skeleton che ricalca la forma finale, non spinner generico; mai schermo congelato.
- **Focus ring sempre visibile**; target tattili >= 44x44px con >= 8px di gap; label sopra l'input (mai placeholder-as-label); errore sotto il campo; `role="alert"`/`aria-live` per gli errori.
- **Stati vuoti utili** ed **errori azionabili** (retry + cosa fare).
- **Numeri tabulari** per metriche/colonne/timer (niente layout shift).
- **Responsive reale**: il layout HUD si ricompone su viewport piccoli (pannelli collassabili), non si limita a rimpicciolire.

---

## 3. Principi di taste (con criteri di scoring)

Tre "dial" (dal taste skill, baseline generica 8/6/4) da calibrare consapevolmente per ogni schermata (1-10). Per Patent Explorer (HUD/dashboard, non landing page) la baseline va abbassata su VARIANCE/MOTION e alzata su DENSITY:
- **VARIANCE (varietà di layout)**: per Patent Explorer ~**4-5** — strutturato e calmo, con asimmetrie mirate, non centrato-noioso ma nemmeno caotico.
- **MOTION (intensità del movimento)**: ~**3-4** — movimento funzionale (transizioni di stato, orbit 3D, reveal sobri), no scroll-jacking o effetti magnetici da landing page.
- **DENSITY (densità informativa)**: ~**7-8** — è un HUD/dashboard di analisi, alta densità ma organizzata.

### Rubrica di scoring (0-10 per dimensione; soglia di accettazione ≥ 8)
1. **Gerarchia** — l'occhio sa subito dove guardare? Un dominante chiaro per vista.
2. **Spaziatura & ritmo** — tutto su scala 4/8px, ritmo verticale coerente, nessun valore arbitrario.
3. **Tipografia** — scala tipografica definita, max 2 famiglie, label tecniche distinte dal corpo, allineamenti puliti.
4. **Colore** — palette rispettata, accenti usati con scopo, contrasto sufficiente, nessun gradiente decorativo gratuito.
5. **Coerenza** — radius, bordi, elevazione, icone e stati seguono un unico sistema.
6. **Motion** — ogni animazione comunica qualcosa; durate/easing coerenti; nessun movimento gratuito.
7. **Completezza (anti-laziness)** — zero placeholder, zero TODO, tutti gli stati implementati (incl. empty/error/loading).
8. **Anti-slop** — nessun marker da output generico (em-dash, hero+3card, viola di default, glow gratuito).

Regola: se una dimensione è < 8, si itera su quella PRIMA di aggiungere feature nuove.

### Mentalità anti-pigrizia (dal corpus "taste/laziness")
- Non troncare l'output: consegna l'intera schermata, non un frammento.
- Non scegliere la soluzione più ovvia per inerzia: prima di accettare un layout, chiediti se è il default pigro.
- Preferisci specificità a genericità in copy, dati e componenti.

---

## 4. Applicazione a Patent Explorer (azioni concrete)

1. **Pulizia copy**: cerca e rimuovi ogni `—` da titoli, label, tooltip e microcopy; sostituisci con punteggiatura semplice. Bandisci `Lorem ipsum` e placeholder residui.
2. **Token di superficie dark**: definisci almeno 3-4 livelli di superficie (base OLED → pannello → pannello sopraelevato → overlay HUD), distinti per luminosità + bordo 1px, NON per ombre.
3. **Uso disciplinato dell'accento**: `#5EEAD4` per stato attivo/selezione/dati live; `#7C8CFF` per elementi secondari/link/grafici. Nessuna grande area piena di accento.
4. **Tipografia HUD**: imposta una scala (es. 12/14/16/20/28/40) e una coppia font (sans per UI + mono per dati tecnici); attiva tabular numbers per tutte le metriche.
5. **Stati completi per ogni componente**: verifica default/hover/focus/active/disabled/loading/error/empty su pulsanti, liste di brevetti, filtri, viewer 3D. Focus ring sempre visibile.
6. **Viewer 3D**: spazio dominante al modello; overlay HUD ai bordi; controlli orbit/zoom/reset persistenti; loading con progress dell'asset; target 60fps senza post-processing pesante.
7. **Empty/error states reali**: lista brevetti vuota → spiega come cercare; errore di caricamento dati o modello → messaggio azionabile con retry.
8. **Spaziatura su scala 4/8**: rifattorizza eventuali margini/padding arbitrari; un solo sistema di radius.
9. **Motion funzionale**: transizioni 150-250ms con easing coerente; reveal sobri; nessuno scroll-jacking. L'orbit 3D è l'unico movimento "ricco" ammesso.
10. **Responsive HUD**: su viewport stretti i pannelli laterali collassano in drawer; il viewer 3D resta utilizzabile.
11. **Gate di qualità pre-consegna**: esegui la checklist §1 e la rubrica §3; nessuna schermata si considera pronta sotto 8/10 in tutte le dimensioni.

---

### Nota su palette/styles
Dalle fonti esterne sono stati estratti **solo principi** (uso semantico del colore, contrasto, coerenza del sistema, parsimonia degli accenti). La palette del progetto resta invariata: `#5EEAD4` / `#7C8CFF`. Nessun valore colore esterno è stato importato.
