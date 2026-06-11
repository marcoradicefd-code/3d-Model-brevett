# Patent Explorer

Esploratore 3D interattivo di brevetti su propulsione e antigravità. Si sceglie
un brevetto dall'elenco, si ispeziona un modello 3D procedurale fedele alle
figure del documento, si cliccano le singole parti (hotspot numerati, focus
camera, vista esplosa, wireframe) e si legge la descrizione nel pannello.

Le descrizioni hanno un tono volutamente neutro ("il brevetto descrive,
rivendica..."): molte di queste tecnologie sono speculative e non vanno
presentate come fisica dimostrata.

## Avvio rapido

Prerequisito: Node.js 20 o superiore.

```bash
npm install
npm run dev      # http://localhost:5173
```

## Comandi

| Comando            | Cosa fa                                   |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Dev server Vite con HMR                   |
| `npm run build`    | Type-check (`tsc -b`) + build di produzione |
| `npm run preview`  | Serve la build di produzione in locale    |
| `npm run lint`     | ESLint su tutto il progetto               |
| `npx tsc --noEmit` | Solo type-check                           |

## Stack

Vite 8 · React 19 · TypeScript 6 · react-three-fiber 9 · drei 10 ·
@react-three/postprocessing 3 · three 0.184 · zustand 5 · GSAP 3 (entrance
choreography) · framer-motion 12 (pannelli/sheet) · Tailwind CSS 4 · Lucide.

## Struttura

```
src/
  components/
    Scene/     Canvas full-bleed: luci, Environment, Grid HUD, Outline selezione,
               CameraRig (smooth focus), frameloop "demand"
    Model/     SelectablePart.tsx (CONTRATTO) + un componente per silhouette
               (TriangleCraft, EmCoils, GyroRotor, PlasmaCraft, LiftVehicle,
               MonopoleBeam, StealthVehicle, GenericCraft)
    Hotspot/   Marker numerati ancorati alle parti
    UI/        Header, HeroTitle, PatentList (ricerca), DetailPanel (abstract +
               componenti), Controls, PartTooltip, LoadingScreen
  store/useAppStore.ts   # zustand, unica fonte di stato
  data/patents.ts        # UNICA FONTE DATI: 11 brevetti con abstract e parti
  lib/                   # theme.ts (token), model.ts (partProps), gsap.ts
design-system/
  MASTER.md                 # fonte di verità del design (palette chiusa, motion)
  EXTERNAL-RULES.md         # regole distillate da fonti esterne (subordinata)
  patent-figure-specs.json  # ricerca sulle figure dei brevetti, guida i modelli
```

## Contratto dei modelli 3D

Ogni parte cliccabile di un modello è un singolo mesh avvolto in
`SelectablePart` (`src/components/Model/SelectablePart.tsx`): gestisce hover,
selezione, dim delle altre parti, vista esplosa, wireframe, outline e hotspot.
I componenti modello passano solo geometria, posizione, `explodeDir` e
materiali neutri (`lib/theme.ts`). Le parti di campo/plasma usano la prop
`ghost` (translucide, niente raycast, selezionabili da hotspot o dal pannello);
la prop `motion` descrive l'animazione "prototipo in azione" della parte
(`spin`, `orbit`, `pulse`, `stretch`), attivabile o disattivabile dall'utente
con il pulsante Play/Pausa nella toolbar (persistito) e sempre spenta con
`prefers-reduced-motion`. La fedeltà alle figure dei brevetti è documentata in
`design-system/patent-figure-specs.json`.

## Tastiera e accessibilità

- Frecce: brevetto precedente / successivo · `Esc`: deseleziona la parte ·
  `R`: reset camera · `A`: animazioni on/off · `Tab`: naviga i controlli
  (focus ring sempre visibile).
- `prefers-reduced-motion` ferma idle spin, pulsazioni e choreography GSAP.
- Il canvas ha un'alternativa accessibile completa: elenco brevetti e pannello
  dettagli (abstract + elenco componenti cliccabile) espongono tutte le
  informazioni senza richiedere interazione 3D.

## Verifica

```bash
npm run lint && npx tsc --noEmit && npm run build
```
