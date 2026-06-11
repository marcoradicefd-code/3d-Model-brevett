# Patent Explorer — memoria di progetto (CLAUDE.md)

Esploratore 3D interattivo di brevetti su propulsione/antigravità. SPA single-page:
si sceglie un brevetto, si ispeziona un **modello 3D procedurale**, si **cliccano le
parti** (hover + focus camera + hotspot) e si legge la descrizione nel pannello.

## Stack effettivo (version-aware)
Vite 8 · React **19** · TypeScript 6 · react-three-fiber **v9** · @react-three/drei v10 ·
@react-three/postprocessing v3 · three 0.184 · zustand 5 · framer-motion 12 ·
tailwindcss **v4** (`@tailwindcss/vite`) · lucide-react · r3f-perf (dev).

> **Nota di deviazione dal brief:** il brief chiedeva React 18 + Tailwind v3-init.
> Lo scaffold `npm create vite` installa l'ecosistema corrente: R3F v9 / drei v10
> richiedono **React 19**, quindi si è mantenuto React 19 (install pulito, 0 vuln).
> Tailwind è **v4** col plugin Vite (niente `tailwind.config.js`, niente
> `@tailwind base/...`): i token vivono nel blocco `@theme` di `src/index.css`.
> Il codice delle appendici è agnostico rispetto a queste versioni.

## Vincoli TypeScript (tsconfig.app.json — IMPORTANTE per ogni file)
- `verbatimModuleSyntax: true` → usa **`import type`** per import di soli tipi.
- `noUnusedLocals` / `noUnusedParameters: true` → niente variabili/parametri inutilizzati.
- `erasableSyntaxOnly: true` → niente enum/namespace runtime; usa union types.

## Comandi
- `npm run dev` — dev server (Vite)
- `npm run build` — `tsc -b && vite build`
- `npm run preview` — anteprima build
- `npx tsc --noEmit` — type-check

## Struttura
```
src/
  components/
    Scene/   Scene.tsx, CameraRig, Lights, Postprocessing, frameloop controller
    Model/   SelectablePart.tsx (CONTRATTO), ModelFactory.tsx, <Shape>.tsx (uno per shape)
    Hotspot/ Hotspots.tsx (marker numerati ancorati alle parti)
    UI/      Header, PatentList, DetailPanel, PartTooltip, Controls, LoadingScreen
  store/useAppStore.ts        # zustand (unica fonte di stato)
  data/patents.ts             # UNICA FONTE DATI (+ helpers)
  lib/theme.ts, lib/model.ts  # token JS + helper partProps()
  App.tsx  main.tsx  index.css
design-system/MASTER.md       # fonte di verità del design
```

## CONTRATTO (rispettarlo in tutti i modelli 3D)
Ogni sotto-mesh di un modello si avvolge in **`<SelectablePart>`** (`components/Model/SelectablePart.tsx`):
gestisce `userData={{partId,name,description}}`, hover (cursor pointer + tooltip),
click→`selectPart`, outline accent della selezione (via `<Select>` + Outline in Scene),
dim delle altre parti, exploded (`explodeDir`), wireframe e animazione
in `frameloop="demand"` (chiama `invalidate()`). I componenti modello **non** reimplementano
nulla di questo: passano solo geometria, `position`, `explodeDir`, colori (`lib/theme` → `METAL`, `ACCENT`)
e, opzionali: **`ghost`** (parti campo/plasma translucide: niente raycast/ombre, selezionabili
da hotspot o dal pannello) e **`motion`** (spec dichiarativa "prototipo in azione":
`spin` rotazione propria · `orbit` rivoluzione attorno a Y · `pulse` respiro emissive ·
`stretch` telescopico lungo Y locale; orbit/stretch rientrano a riposo quando una parte
è selezionata). Le animazioni dipendono dal setting `animating` dello store (persistito,
toggle Play/Pausa in Controls / tasto A) e si fermano sempre con `prefers-reduced-motion`.
Nome/descrizione si ottengono con `partProps(patent, id)` (`lib/model.ts`).
Firma modello: `function XCraft({ patent }: { patent: Patent })`.
`ModelFactory` mappa `patent.shape` → componente; se `patent.modelUrl` è presente, carica il `.glb` con `useGLTF`.

## DESIGN SYSTEM (APPENDICE A — il brief ha priorità sui colori)
Mood: dark-first, Swiss/Minimal + Dark OLED + HUD/Sci-Fi + 3D product preview. Max **2 accenti**.
Token (in `@theme` di index.css + `lib/theme.ts`):
- bg `#0A0A0B`→`#101014`, surface `#15151A`, border `#26262E`
- text-1 `#F4F4F5`, text-2 `#9A9AA5`
- accent `#5EEAD4` (hover/selezione/hotspot), accent-2 `#7C8CFF` (glow)
- radius 12–16px, scala spazi 8px, ombre quasi assenti → bordi sottili + glow misurato
- font: Space Grotesk (display), Inter (body), IBM Plex Mono (codici, `tabular-nums`)
- movimento: UI 150–300ms `var(--ease)`; pannelli spring; camera smooth focus; idle 3D lentissimo

## RICETTE GEOMETRIA (APPENDICE F → partId per shape)
- **triangle-craft**: prisma triangolare basso (`cylinderGeometry` 3 segmenti, schiacciato) → `hull`;
  3 sfere/coni ai vertici → `vertex-emitters`/`corner-electrodes`; cilindro/anello centrale →
  `core-cavity`/`central-ring`; semisfera → `dome`/`top-dome`; (+`generator`/`hv-supply` box sotto).
- **em-coils**: tori concentrici → `coils`/`sc-coils`; cilindro/sfera centrale → `cavity`/`field-cavity`;
  box piccoli → `piezo`; box laterale → `hv`/`control`/`cryo`; anello grande esterno → `thrust-ring`; gas sfera → `gas`.
- **gyro-rotor**: disco spesso → `flywheel`; due tori incrociati → `gimbal`; barra box → `arm`;
  cilindretto → `motor`; base box → `frame`.
- **plasma-craft**: lente (2 sfere schiacciate) → `plasma-chamber`; cilindretti sul bordo →
  `electrodes`/`injectors`; toro luminoso → `field-shield`; cono posteriore → `nozzle`.
- **lift-vehicle**: capsula/sfera scalata → `body`/`lift-structure`; sfera ritagliata sopra →
  `upper-surface`; piani sottili → `control-surfaces`/`leading-edge`/`trailing-edge`;
  box → `intakes`/`flow-system`/`frame`; cilindri → `propulsion`.
- **monopole-beam**: cilindro → `emitter`; tori lungo asse → `coil-array`; cono → `focuser`;
  toro estremità con glow → `aperture`; box → `power`.
- **stealth-vehicle**: corpo low-poly (`octahedron`/`cone` scalati, flatShading) → `faceted-body`;
  piani inclinati → `aligned-edges`; box scuri → `shielded-intakes`/`ram-coating`; coni posteriori → `low-sig-nozzles`.
- **generic-craft**: lente (2 sfere schiacciate) → `hull-cavity`; emettitori sul bordo → `em-emitters`;
  toro sottile → `gas-layer`; box → `power`; cilindretto centrale → `control`.

Materiali: `meshStandardMaterial` (metalness ~0.6–0.9, roughness ~0.2–0.4); emissive accent su hover/select (lo fa SelectablePart).

## CHECKLIST PRE-DELIVERY (APPENDICE D — gate)
- [ ] Nessuna emoji come icona (solo SVG Lucide).
- [ ] `cursor-pointer` su tutto il cliccabile (incluse mesh in hover).
- [ ] Hover/transizioni 150–300ms coerenti.
- [ ] Contrasto testo ≥4.5:1 anche per il secondario in dark.
- [ ] Focus visibile da tastiera; `aria-label` sui controlli icona.
- [ ] `prefers-reduced-motion` rispettato (stop autoRotate/parallax).
- [ ] Responsive 375 / 768 / 1024 / 1440.
- [ ] Niente "AI slop" (gradienti viola/rosa generici, neon diffuso, ombre pesanti).
- [ ] 3D: dispose al cambio brevetto, no memory leak, DPR limitato, 60fps (r3f-perf).
- [ ] Ogni parte 3D collegata alla descrizione nel pannello; hotspot funzionanti.
- [ ] `npm run build` e `tsc --noEmit` puliti.

## Tastiera
↑/↓ scorrono i brevetti · Esc deseleziona la parte · R reset camera · A animazioni on/off.

## Correttezza (tono)
Tecnologie speculative/controverse: tutte le descrizioni in tono neutro
("il brevetto descrive/rivendica…"), mai presentate come fisica dimostrata.
