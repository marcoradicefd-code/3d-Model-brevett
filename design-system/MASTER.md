# Patent Explorer — Design System (MASTER.md)

> Fonte di verità del design. Ogni decisione visiva, di codice o di motion deve essere coerente con questo documento. In caso di dubbio, prevale il brief: **i colori non si toccano**.

---

## 1. Filosofia & Mood

**Patent Explorer** è uno strumento di precisione per esplorare brevetti aerospaziali e tecnologie antigravità in 3D. Non è un giocattolo neon: è una stazione di analisi. L'estetica è quella di un **HUD da sala controllo**, costruita su rigore svizzero e calma OLED.

**Principi guida**

- **Dark-first, OLED-true.** Il nero profondo non è uno sfondo: è spazio. Lascia respirare il 3D, riduce l'affaticamento, dà peso agli accenti.
- **Swiss / Minimalismo strutturale.** Griglia, gerarchia tipografica, allineamento implacabile. Niente decorazione gratuita. Lo spazio bianco (qui: nero) è un componente.
- **HUD / Sci-Fi FUI misurato.** Bordi sottili luminosi, marcatori, hotspot, coordinate, tabular-nums. La tecnologia si percepisce, non si urla.
- **Il prodotto è il 3D.** L'UI è cornice e strumentazione. Quando il modello 3D è in scena, l'interfaccia arretra.
- **Massimo 2 accenti.** `#5EEAD4` (teal — interazione primaria, dati, stato attivo) e `#7C8CFF` (indigo — secondario, link, accenti strutturali). Mai un terzo colore vivo.
- **Quiete in movimento.** Animazioni precise e brevi sull'UI; il 3D respira lentissimo in idle. Niente frenesia.

**Mood in tre parole:** *Strumento. Spazio. Precisione.*

**Riferimenti mentali:** cockpit glass-cockpit, telemetria NASA, Teenage Engineering, Linear in dark mode, Blade Runner FUI sobrio.

---

## 2. Palette

Palette chiusa. **Non aggiungere, non modificare gli HEX.** Due soli accenti.

### Superfici & testo

| Token | HEX | Uso | Note contrasto |
|---|---|---|---|
| `--bg-0` | `#0A0A0B` | Fondo app, bordo più basso del gradiente di sfondo, viewport 3D | Base OLED |
| `--bg-1` | `#101014` | Fondo alto del gradiente verticale, header/footer scuri | Gradiente `#0A0A0B → #101014` |
| `--surface` | `#15151A` | Pannelli, card, list rows, tooltip, modali | Su `--bg-0`: separazione affidata al bordo, non al contrasto |
| `--border` | `#26262E` | Bordi sottili (1px), divisori, contorni inattivi | Solo struttura, mai testo |
| `--text-1` | `#F4F4F5` | Testo primario, titoli, valori, label attive | Su `#15151A` ≈ **15.8:1** (AAA) |
| `--text-2` | `#9A9AA5` | Testo secondario, metadati, hint, label inattive | Su `#15151A` ≈ **5.7:1** (AA ✓ ≥4.5:1). Su `#0A0A0B` ≈ **6.6:1** ✓ |

> **Regola contrasto:** il testo secondario `--text-2` resta sempre su `--surface` o `--bg-*`, mai su superfici più chiare che ne abbasserebbero il rapporto sotto 4.5:1. Per testo molto piccolo (<13px) o disabilitato non-essenziale è ammesso scendere fino a 3:1, ma mai per contenuto leggibile.

### Accenti

| Token | HEX | Uso | Note contrasto |
|---|---|---|---|
| `--accent` | `#5EEAD4` | Azione primaria, focus ring, selezione, hotspot attivo, dati live, emissive 3D primaria | Su `#0A0A0B` ≈ **13.4:1**. Come testo su scuro: eccellente. **Mai** testo scuro su pieno teal in blocchi ampi senza verifica |
| `--accent-2` | `#7C8CFF` | Accento secondario, link, connettori HUD, badge categoria, emissive 3D secondaria | Su `#0A0A0B` ≈ **7.2:1** ✓. Usare con parsimonia, mai accanto al teal in modo competitivo |

### Derivati ammessi (solo opacità degli accenti/testo, nessun nuovo hue)

| Token | Valore | Uso |
|---|---|---|
| `--accent-12` | `rgba(94,234,212,0.12)` | Fill di stato selected, hover su row |
| `--accent-glow` | `rgba(94,234,212,0.35)` | Glow misurato (focus, hotspot) |
| `--accent2-12` | `rgba(124,140,255,0.12)` | Fill badge/link hover |
| `--scrim` | `rgba(10,10,11,0.72)` | Scrim dietro modali/loading |
| `--hairline` | `rgba(244,244,245,0.06)` | Bordo luminoso interno (inner stroke) |

### Stati semantici

Non introdurre verdi/rossi/gialli generici. Riusa gli accenti + opacità del testo:

- **Successo / live:** `--accent` (`#5EEAD4`).
- **Info / link:** `--accent-2` (`#7C8CFF`).
- **Warning / errore:** unica eccezione consentita — `#F2A65A` (warning) e `#FF6B6B` (error), **solo** per messaggi di sistema, mai come decorazione. Usare con bordo sottile e fill 12%, mai pieni.

---

## 3. Tipografia

Tre famiglie, ruoli netti.

| Famiglia | Ruolo | Caratteristiche |
|---|---|---|
| **Space Grotesk** | Display, titoli, numeri grandi di scena | Geometrico, tecnico, carattere. Tracking stretto |
| **Inter** | Body, UI, label, descrizioni | Neutro, leggibilissimo a corpo piccolo |
| **IBM Plex Mono** | Codici brevetto, ID, coordinate, valori HUD | `font-variant-numeric: tabular-nums` sempre |

### Scala tipografica (rem, base 16px)

| Token | Size | Line-height | Tracking | Font | Uso |
|---|---|---|---|---|---|
| `display-xl` | 3.5rem / 56px | 1.04 | -0.02em | Space Grotesk 600 | Titolo schermata, splash |
| `display-l` | 2.5rem / 40px | 1.08 | -0.02em | Space Grotesk 600 | Titolo brevetto in DetailPanel |
| `h1` | 1.75rem / 28px | 1.15 | -0.015em | Space Grotesk 600 | Sezione |
| `h2` | 1.25rem / 20px | 1.2 | -0.01em | Space Grotesk 500 | Sottosezione, header pannello |
| `body-l` | 1.0625rem / 17px | 1.55 | 0 | Inter 400 | Testo descrittivo lungo |
| `body` | 0.9375rem / 15px | 1.5 | 0 | Inter 400 | Body UI standard |
| `label` | 0.8125rem / 13px | 1.3 | 0.01em | Inter 500 | Label, voci lista |
| `caption` | 0.75rem / 12px | 1.35 | 0.02em | Inter 500 | Metadati, hint |
| `overline` | 0.6875rem / 11px | 1.2 | **0.14em** | Inter 600 UPPERCASE | Etichette HUD, header colonna |
| `mono` | 0.8125rem / 13px | 1.4 | 0 | IBM Plex Mono 400 | Codici, ID, coordinate (tabular-nums) |
| `mono-s` | 0.6875rem / 11px | 1.3 | 0.02em | IBM Plex Mono 500 | Telemetria minuta, ticks |

**Regole**

- Numeri di dati/codici sempre **tabular-nums** (allineamento colonne).
- Overline (uppercase + tracking 0.14em) è la firma HUD: usalo per header di colonna, label di gruppo, stato.
- Mai più di 3 livelli gerarchici visibili nello stesso blocco.
- Lunghezza riga body: 60–75 caratteri.

---

## 4. Spaziatura & Griglia

**Scala base 8px.** Step intermedio 4px solo per micro-allineamenti (icona/testo).

| Token | px | Uso |
|---|---|---|
| `space-1` | 4 | Gap icona-label, padding interno chip |
| `space-2` | 8 | Gap base tra elementi correlati |
| `space-3` | 12 | Padding interno controlli |
| `space-4` | 16 | Padding card/row, gap colonna |
| `space-5` | 24 | Padding pannello, separazione gruppi |
| `space-6` | 32 | Margine sezione |
| `space-8` | 48 | Gutter maggiore, respiro top-level |
| `space-10` | 64 | Spaziatura di scena |

### Layout

- **Shell a 3 zone:** `PatentList` (sinistra, larghezza 320–360px), `Viewport 3D` (centro, fluido), `DetailPanel` (destra, 360–420px, on-demand/overlay).
- **Griglia interna pannelli:** 8px baseline. Colonne liste su griglia implicita; allineamento ottico per i mono.
- **Densità:** comoda ma compatta. Row di lista 44–48px d'altezza, target touch ≥44px.
- **Bordi come separatori,** non ombre. Divisori `1px solid --border`.
- **Safe areas:** il viewport 3D ha padding logico di 24px per gli overlay HUD (hotspot mai a filo bordo).

---

## 5. Raggi & Elevazione

### Raggi

| Token | Valore | Uso |
|---|---|---|
| `radius-s` | 8px | Chip, badge, input piccoli |
| `radius-m` | 12px | Bottoni, row, controlli |
| `radius-l` | 16px | Card, pannelli, modali, tooltip |
| `radius-full` | 999px | Toggle, pill, indicatori |

Range operativo **12–16px**. Niente angoli vivi (squadrati solo per ticks/righelli HUD), niente raggi sopra 16px.

### Elevazione — glow, non ombre

Le ombre sono **quasi assenti**. La gerarchia di profondità si costruisce con **bordi sottili luminosi + glow misurato**.

| Livello | Tecnica | Esempio |
|---|---|---|
| `e0` base | `1px solid --border` + inner `--hairline` | Superficie pannello a riposo |
| `e1` raised | bordo + `box-shadow: 0 1px 0 rgba(0,0,0,.4), inset 0 0 0 1px --hairline` | Card sopra il pannello |
| `e2` floating | bordo + `box-shadow: 0 8px 24px rgba(0,0,0,.45)` (ombra unica ammessa, soft, mai dura) | Tooltip, dropdown, modale |
| `focus` | `box-shadow: 0 0 0 1px --accent, 0 0 12px --accent-glow` | Elemento con focus/selezione |
| `glow-hud` | `box-shadow: 0 0 16px var(--accent-glow)` su elemento 1px | Hotspot attivo, marcatore live |

**Regole glow**

- Glow sempre **legato a un accento** e **misurato** (raggio ≤16px, opacità ≤0.35). Mai aloni diffusi a tutto schermo.
- Glow segnala **stato** (attivo/focus/live), mai estetica permanente su elementi a riposo.
- Una sola ombra "vera" consentita: `e2` per elementi flottanti, morbida.

---

## 6. Componenti

Tutti gli stati elencati sono obbligatori. Transizioni: vedi §7.

### 6.1 PatentList (lista sinistra)

Lista verticale scrollabile di brevetti. Ogni row: codice (mono), titolo (label), categoria (overline + dot accento), anno (mono, tabular).

```
┌─────────────────────────────┐
│ ▌ US-3,xxx,xxx   ANTIGRAV    │  ← row
│   Field Propulsion Array     │
│   1968 · CLASS B64G          │
└─────────────────────────────┘
```

| Stato | Aspetto |
|---|---|
| **default** | Fondo trasparente su `--surface`. Testo: codice `--text-1`, meta `--text-2`. Divisore 1px `--border` |
| **hover** | Fill `--accent-12`. Barra sinistra 2px `--accent` (slide-in 180ms). Cursore pointer |
| **active (press)** | Fill leggermente più intenso, scala 0.99, 120ms |
| **selected** | Barra sinistra 2px piena `--accent`, fill `--accent-12` persistente, codice in `--accent`, focus glow leggero. Sincronizzato con camera focus sul modello |
| **focus-visible** | Focus ring §5 attorno alla row |
| **disabled** | Opacità 0.4, no hover |

- Header sticky con `overline`: "BREVETTI · N". Conteggio in mono.
- Filtri/search in cima (vedi Controls). Empty state: testo `--text-2` centrato + hint.

### 6.2 DetailPanel (destra)

Pannello scheda del brevetto selezionato. Entra con spring da destra (vedi §7).

Struttura: header (codice mono + titolo `display-l`), badge categoria (`--accent-2`), abstract (`body`), tabella metadati (mono tabular: inventore, anno, classe IPC, cessionario), lista hotspot collegati, azioni.

| Stato | Aspetto |
|---|---|
| **chiuso** | translateX(100%), opacità 0, non interattivo |
| **aperto** | translateX(0), spring; bordo sinistro 1px `--border` + hairline interno |
| **loading contenuto** | Skeleton rows (shimmer lentissimo, vedi LoadingScreen) |
| **scroll** | Header diventa compatto (titolo → h2) con transizione 200ms |

- Riga metadati: label `overline` `--text-2` a sinistra, valore mono `--text-1` a destra, allineati su colonna.
- Chiusura: tasto Esc, click su scrim (se overlay), bottone X in alto a destra.

### 6.3 Controls (toolbar / camera / filtri)

Cluster di controlli sul viewport: zoom, reset camera, toggle layer (wireframe/exploded/solid), filtri categoria, search.

Tipologie: **icon-button**, **toggle/segmented**, **slider**, **search input**.

| Stato | Icon-button | Toggle / Segmented |
|---|---|---|
| **default** | `--surface`, icona `--text-2`, bordo `--border`, `radius-m` | Track `--surface`, item inattivo `--text-2` |
| **hover** | Icona → `--text-1`, bordo → `rgba(94,234,212,.4)` | Item hover fill `--accent-12` |
| **active/on** | Icona `--accent`, fill `--accent-12`, focus glow | Item selezionato fill `--accent-12`, testo `--accent`, indicatore 2px |
| **focus-visible** | Focus ring §5 | Focus ring sull'item |
| **disabled** | Opacità 0.4 | Opacità 0.4 |

- **Search input:** mono per il valore, placeholder `--text-2`, bordo che si illumina (`--accent`) al focus con glow misurato. Icona lente a sinistra (SVG stroke, mai emoji).
- **Slider:** track `--border`, fill percorso `--accent`, thumb cerchio `--surface` con bordo `--accent` e glow su grab.
- Tutti gli icon-button: target ≥40px, tooltip al hover (vedi 6.5).

### 6.4 Hotspot (marcatore 3D)

Punto interattivo ancorato al modello (componente brevettuale). Vive nello spazio 3D ma è renderizzato come overlay 2D (billboard).

Anatomia: anello sottile 1px + punto centrale + linea connettore opzionale verso label HUD.

| Stato | Aspetto |
|---|---|
| **default** | Anello 1px `--accent-2` a opacità 0.6, punto 4px. Pulsazione idle lentissima (vedi §7) |
| **hover** | Anello → `--accent`, glow-hud, punto 6px, label HUD appare con connettore (linea 1px `--accent`) |
| **active/selected** | Anello pieno `--accent`, glow stabile, label ancorata persistente. Camera può fare focus |
| **occluso** (dietro geometria) | Opacità 0.25, no glow, non cliccabile fino a rotazione |
| **focus (tastiera)** | Anello `--accent` + focus ring 2D; navigabile con Tab/frecce |

- Label HUD: `mono-s` su mini-superficie `--surface` con bordo `--border`, connettore con piccolo "elbow" stile FUI.
- Mai più di ~8 hotspot visibili contemporaneamente: oltre, raggruppa in cluster con badge contatore (mono).

### 6.5 Tooltip

Micro-superficie informativa, on-hover/focus.

| Stato | Aspetto |
|---|---|
| **hidden** | opacità 0, scale 0.98, non in DOM-flow |
| **shown** | `--surface`, bordo `--border` + hairline, `radius-m`, padding `space-2/space-3`, testo `caption` `--text-1`, ombra `e2` morbida |
| **with shortcut** | Tasto in `mono-s` dentro chip `--bg-0` bordo `--border` |

- Delay apertura 350ms, chiusura immediata. Freccia opzionale 6px.
- Posizionamento smart (flip su collisione). Mai coprire l'elemento sorgente.
- Solo testo essenziale: una riga, max due. Niente paragrafi.

### 6.6 LoadingScreen

Schermata/overlay di caricamento (boot app, fetch modello 3D, fetch dataset).

Composizione: fondo gradiente `--bg-0 → --bg-1`, al centro un **marcatore HUD** (anello sottile + tick rotanti lentissimi), titolo `Patent Explorer` in `display-l`, sotto una riga di stato in `mono` con percentuale tabular e fase ("DECODIFICA GEOMETRIA · 64%").

| Elemento | Comportamento |
|---|---|
| **Anello progress** | Stroke `--border` di base, arco `--accent` proporzionale al progresso, glow misurato sull'estremità |
| **Tick HUD** | Rotazione lentissima continua (vedi §7 idle), `--accent-2` a bassa opacità |
| **Stato testo** | `overline` per la fase, `mono` per la percentuale |
| **Skeleton** (caricamento dati in-app) | Blocchi `--surface` con shimmer da sinistra a destra, ciclo 1600ms, ampiezza opacità 0.06→0.12 |
| **Completamento** | Fade-out 300ms + leggera scala-in del contenuto reale |

- Nessuno spinner generico circolare. Il loader è strumentazione HUD coerente col tema.
- Indeterminato: arco che oscilla con easing, non rotazione costante meccanica.

---

## 7. Motion

> "Quiete in movimento". UI veloce e precisa, 3D che respira piano.

### Durate & easing

- **Easing standard UI:** `cubic-bezier(.22, 1, .36, 1)` (ease-out espressivo). È il default per quasi tutto.
- **Durate UI:** **150–300ms**.
  - `micro` 150ms — hover, color/opacity, press.
  - `base` 220ms — pannelli che cambiano, fade contenuti, slide barra row.
  - `enter` 300ms — comparsa di superfici (tooltip già pronto, modale).
- **Pannelli:** entrata/uscita con **spring** (es. `stiffness 320, damping 34`, ~280–360ms percepiti). DetailPanel scivola da destra con leggero overshoot trattenuto.
- **Camera 3D (smooth focus):** transizione camera verso un hotspot/brevetto in **600–900ms** con easing morbido (damping alto, no overshoot brusco). Il framing si "posa", non scatta.
- **Idle 3D lentissimo:** rotazione/parallax ambientale del modello a riposo, ciclo **40–90s** per giro completo o oscillazione minima. Pulsazione hotspot idle: ciclo **3–4s**, opacità 0.6→1.0. Percezione: vivo ma fermo.

### Regole

- Anima **solo** `transform` e `opacity` per performance (no animazioni di layout costose).
- Niente animazioni in catena lunghe; max 2 proprietà per transizione.
- Lo stato attivo è istantaneo nella sostanza, morbido nel feedback (il dato cambia subito, l'evidenziazione segue).

### Reduced motion

`@media (prefers-reduced-motion: reduce)`:

- Disabilita idle 3D, pulsazioni hotspot, parallax e shimmer.
- Sostituisci spring/slide con fade ≤120ms.
- Camera focus: salto diretto con micro-crossfade (≤150ms), nessun travelling.
- Mantieni i focus ring e i cambi di colore di stato (sono informazione, non decorazione).

---

## 8. 3D / HUD

Linee guida per scena, materiali e postprocessing. Il 3D deve sembrare **tecnico e pulito**, non plasticoso.

### Scena & illuminazione

- **Fondo:** trasparente o gradiente `--bg-0 → --bg-1`; il modello galleggia nello spazio nero OLED.
- **Luci:** key + fill freddi, neutri (no tint colorate forti). Un sottile rim/edge-light può tendere all'accento per definire la silhouette.
- **Grid/floor:** opzionale, righello HUD a terra in `--border`/`--accent-2` a bassissima opacità, dissolto in lontananza.

### Materiali

- **Base modello:** PBR metallico sobrio — albedo desaturato neutro (grigi tecnici), metalness medio-alta, roughness media. Niente colori saturi sulla geometria.
- **Wireframe / exploded view:** linee 1px `--text-2`, edge attivi `--accent`.
- **Emissive d'accento:** componenti evidenziati / hotspot attivi usano emissive `--accent` (o `--accent-2` per il secondario), intensità contenuta. L'emissive è **informazione** (cosa è attivo/selezionato), non styling diffuso.
- **Highlight selezione:** outline/fresnel `--accent` sul componente selezionato, sottile.

### Postprocessing (soft)

- **Bloom:** **misurato**, soglia alta — deve far brillare solo gli emissive d'accento e gli hotspot, non l'intera scena. Niente bagliore generale.
- **Ambient occlusion:** SSAO leggero per dare massa ai dettagli meccanici.
- **Tone mapping:** ACES o filmic neutro; preserva i neri OLED senza schiacciare.
- **Grain/dithering:** finissimo, per evitare banding nei gradienti scuri.
- **DOF:** opzionale e leggero quando la camera fa focus su un componente; mai sfocature drammatiche.
- **No:** chromatic aberration vistosa, vignette pesante, lens flare, glow viola/rosa.

### Coerenza HUD ↔ 3D

- Gli stessi due accenti del 2D valgono nel 3D. Teal = primario/selezione, indigo = secondario/connettori.
- Gli overlay HUD (hotspot, label, righelli) condividono tipografia mono e overline dell'UI.

---

## 9. Accessibilità

Requisito, non opzione.

### Contrasto

- Testo primario e secondario rispettano **≥4.5:1** (vedi §2; `--text-2` su `--surface` ≈ 5.7:1).
- Elementi UI non testuali e bordi di stato: **≥3:1**. I bordi `--border` da soli (≈1.3:1) non sono mai l'unico indicatore di uno stato critico — affianca colore d'accento + forma.
- Lo stato (selected/active) non è veicolato dal **solo** colore: aggiungi barra/indicatore/icona.

### Focus

- **Focus-visible sempre presente** e ben visibile: ring `0 0 0 1px --accent` + glow misurato, su ogni elemento interattivo (row, button, toggle, slider, hotspot, link).
- Mai `outline: none` senza sostituto. Ordine di focus logico (lista → viewport → dettaglio).

### Tastiera

- Tutto operabile da tastiera: `Tab`/`Shift+Tab` per spostarsi, `Enter`/`Space` per attivare.
- **Lista:** frecce su/giù per navigare le row, `Enter` per selezionare (focus camera).
- **Viewport/hotspot:** `Tab` cicla gli hotspot visibili; frecce ruotano la camera; `+/-` zoom; `R` reset; `Esc` chiude DetailPanel/deseleziona.
- Shortcut documentate nei tooltip. Nessuna trappola di focus tranne nelle modali (con focus-trap corretto e ritorno al trigger alla chiusura).

### ARIA & semantica

- **PatentList:** `role="listbox"`, row `role="option"` con `aria-selected`. Conteggio annunciato.
- **DetailPanel:** `role="dialog"`/`complementary` con `aria-labelledby` (titolo brevetto); se overlay modale, `aria-modal="true"`.
- **Controls:** toggle con `aria-pressed`, segmented con `role="radiogroup"`/`radio`, slider `role="slider"` con `aria-valuenow/min/max/text`.
- **Hotspot:** `role="button"`, `aria-label` descrittivo del componente ("Hotspot: array di propulsione di campo"). Stato selezionato via `aria-pressed`.
- **Tooltip:** `role="tooltip"`, legato all'elemento con `aria-describedby`. Disponibile anche da focus, non solo hover.
- **LoadingScreen:** `role="status"` `aria-live="polite"` per la fase/percentuale; il 3D decorativo `aria-hidden`.
- Il canvas 3D ha alternativa accessibile: la `PatentList` e il `DetailPanel` espongono tutta l'informazione senza richiedere interazione 3D.

---

## 10. Anti-pattern — DA EVITARE

Violazioni che rompono il sistema. Nessuna eccezione.

- ❌ **Gradienti viola/rosa generici** (il classico "AI purple→pink"). I gradienti ammessi sono solo grigi OLED `--bg-0 → --bg-1` e mai sugli accenti.
- ❌ **Neon diffuso / glow ovunque.** Il glow segnala stato ed è misurato (≤16px, ≤0.35 opacità). Niente aloni a tutto schermo, niente bordi che brillano a riposo.
- ❌ **Ombre pesanti / drop-shadow scure e dure.** Profondità = bordi luminosi + 1 sola ombra soft (`e2`) per elementi flottanti.
- ❌ **Emoji come icone.** Solo icone SVG a tratto coerente (stroke ~1.5px). Le emoji in questo documento sono solo per leggibilità editoriale, mai nella UI.
- ❌ **Terzo colore d'accento.** Massimo due (`--accent`, `--accent-2`). Stati semantici riusano gli accenti + opacità; warning/error sono l'unica eccezione di sistema, mai decorativi.
- ❌ **Colori saturi sulla geometria 3D.** Il modello è grigio tecnico; il colore vive negli emissive d'accento e nell'HUD.
- ❌ **Bloom/postprocessing aggressivo** (scena intera che brilla, chromatic aberration, lens flare, DOF drammatico).
- ❌ **Spinner circolari generici.** Il loader è strumentazione HUD coerente (§6.6).
- ❌ **Animazioni lente/elastiche sull'UI** (>300ms, bounce vistosi) o **idle 3D veloce**. UI svelta, 3D lentissimo.
- ❌ **Testo secondario sotto 4.5:1** o stato veicolato dal solo colore.
- ❌ **Angoli vivi su superfici** (fuori da ticks/righelli HUD) o **raggi >16px**.
- ❌ **Densità tipografica caotica:** più di 3 livelli gerarchici nello stesso blocco, numeri di dati non tabular.
- ❌ **Decorazione gratuita:** pattern, texture, illustrazioni "carine". Swiss minimalism: se non comunica, non c'è.

---

*Fine MASTER.md — Patent Explorer Design System.*
