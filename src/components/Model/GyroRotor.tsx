import type { Patent } from '../../data/patents';
import type { Slot } from './GenericCraft';
import { SelectablePart } from './SelectablePart';
import { partProps } from '../../lib/model';
import { METAL } from '../../lib/theme';

/**
 * GB1479450A — "Thrust producing devices" (gyro a dischi inclinati, famiglia
 * Sandy Kidd / Laithwaite). Silhouette gyro-rotor "a girandola": albero
 * verticale centrale su base, dal quale sporge lateralmente un braccio radiale
 * che porta un sub-asse INCLINATO a V con un volano piatto in punta; il motore
 * tozzo siede alla base dell'albero. Aspetto meccanico-industriale, simmetria
 * assiale attorno all'asse verticale. Niente sci-fi.
 *
 * Ogni mesh = una parte cliccabile (contratto SelectablePart). I componenti
 * "in coppia" del brevetto (due dischi/bracci/sub-assi opposti a 180°) sono
 * resi da una singola istanza evocativa, secondo il pattern del progetto.
 *
 * Ordine dataset: flywheel · gimbal · arm · motor · frame.
 */

const TILT = 0.5; // inclinazione a V del sub-asse e del disco (rad)

const SLOTS_BY_PATENT: Record<string, Slot[]> = {
  GB1479450A: [
    // 1) flywheel — volano PIATTO e pieno: cilindro molto schiacciato, in punta
    //    al sub-asse inclinato, sporgente lateralmente (componenti 4/7).
    //    In azione: l'intero gruppo braccio+perno+disco rivoluziona attorno
    //    all'albero verticale (la "girandola" del brevetto).
    {
      geometry: <cylinderGeometry args={[0.62, 0.62, 0.16, 48]} />,
      position: [1.18, 0.45, 0],
      rotation: [0, 0, Math.PI / 2 - TILT], // faccia del disco inclinata a V
      explodeDir: [1.3, 0.5, 0],
      color: METAL.light,
      metalness: 0.9,
      roughness: 0.22,
      motion: { orbit: 0.9 },
    },
    // 2) gimbal — sub-asse/perno corto INCLINATO che regge il disco e ne
    //    consente lo spin proprio (componenti 3/6): cilindretto sottile a V.
    {
      geometry: <cylinderGeometry args={[0.07, 0.07, 0.75, 20]} />,
      position: [0.78, 0.3, 0],
      rotation: [0, 0, Math.PI / 2 - TILT],
      explodeDir: [0.9, 0.4, 0],
      color: METAL.mid,
      metalness: 0.85,
      roughness: 0.3,
      motion: { orbit: 0.9 },
    },
    // 3) arm — braccio radiale che dall'albero centrale si protende verso il
    //    disco (componente 2): prisma orizzontale allungato.
    {
      geometry: <boxGeometry args={[1.0, 0.12, 0.18]} />,
      position: [0.5, 0.18, 0],
      explodeDir: [0.6, 0, 0],
      color: METAL.base,
      metalness: 0.78,
      roughness: 0.34,
      motion: { orbit: 0.9 },
    },
    // 4) motor — mezzo di azionamento: cassa cilindrica tozza coassiale alla
    //    base dell'albero (inferito, non dettagliato nelle figure).
    {
      geometry: <cylinderGeometry args={[0.34, 0.4, 0.42, 28]} />,
      position: [0, -0.58, 0],
      explodeDir: [0, -1, 0],
      color: METAL.dark,
      metalness: 0.7,
      roughness: 0.42,
    },
    // 5) frame — albero portante verticale (componente 1, asse rotante
    //    principale): asta sottile come elemento strutturale primario.
    {
      geometry: <cylinderGeometry args={[0.1, 0.1, 1.5, 24]} />,
      position: [0, 0.1, 0],
      explodeDir: [0, 1.2, 0],
      color: METAL.mid,
      metalness: 0.8,
      roughness: 0.3,
    },
  ],
};

export function GyroRotor({ patent }: { patent: Patent }) {
  const slots = SLOTS_BY_PATENT[patent.id] ?? SLOTS_BY_PATENT['GB1479450A'];
  return (
    <group>
      {patent.parts.map((part, i) => {
        const slot = slots[Math.min(i, slots.length - 1)];
        return (
          <SelectablePart
            key={part.id}
            {...partProps(patent, part.id)}
            index={i + 1}
            position={slot.position}
            rotation={slot.rotation}
            scale={slot.scale}
            explodeDir={slot.explodeDir}
            color={slot.color}
            emissive={slot.emissive}
            metalness={slot.metalness}
            roughness={slot.roughness}
            flatShading={slot.flatShading}
            ghost={slot.ghost}
            motion={slot.motion}
          >
            {slot.geometry}
          </SelectablePart>
        );
      })}
    </group>
  );
}
