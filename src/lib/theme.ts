// Shared design tokens for use inside Three.js materials and inline styles.
// Mirrors the CSS variables in src/index.css (APPENDICE A). Max 2 accents.

export const ACCENT = '#5eead4'; // verde-ciano: hover, selezione, hotspot
export const ACCENT_2 = '#7c8cff'; // viola-blu: glow secondario

export const COLORS = {
  bg0: '#0a0a0b',
  bg1: '#101014',
  surface: '#15151a',
  border: '#26262e',
  text1: '#f4f4f5',
  text2: '#9a9aa5',
  accent: ACCENT,
  accent2: ACCENT_2,
} as const;

// Neutral metals used by the procedural models so the accent stays meaningful.
export const METAL = {
  light: '#b7bcc7',
  base: '#8d93a0',
  mid: '#6c7280',
  dark: '#3b3f49',
  darker: '#24262d',
  glass: '#cfe9e4',
} as const;

/** How far parts travel in exploded view (multiplies a per-part unit direction). */
export const EXPLODE_DISTANCE = 1.1;

/** Damping lambdas for the smooth-focus / exploded animations. */
export const DAMP = {
  position: 6,
  material: 9,
  camera: 4,
} as const;
