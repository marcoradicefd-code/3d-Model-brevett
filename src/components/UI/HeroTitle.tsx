import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import { getPatent } from '../../data/patents';
import { useAppStore } from '../../store/useAppStore';

/**
 * Big display title floating over the 3D viewport (KINETIC hero adaptation):
 * category overline + patent id (mono) + title in Space Grotesk. Lines slide
 * up via GSAP on every patent change; reduced motion renders them static.
 * Pure caption: pointer events stay on the canvas underneath.
 */
export function HeroTitle() {
  const selectedPatentId = useAppStore((s) => s.selectedPatentId);
  const patent = getPatent(selectedPatentId);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        '[data-hero-line]',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.07,
        },
      );
    },
    { dependencies: [patent.id, reduce], scope: rootRef },
  );

  return (
    <div ref={rootRef} className="max-w-[34rem] select-none">
      <div className="overflow-hidden short:hidden">
        <p data-hero-line className="flex items-center gap-1.5">
          <span className="overline text-text-2">{patent.category}</span>
          <ChevronRight size={12} className="shrink-0 text-text-3" aria-hidden />
          <span className="font-mono text-xs tabular-nums text-accent">{patent.id}</span>
        </p>
      </div>
      <div className="mt-1.5 overflow-hidden short:mt-0">
        <h2
          data-hero-line
          className="font-display text-2xl font-semibold leading-[1.08] tracking-tight text-text-1 short:text-lg xl:text-3xl 2xl:text-[2.25rem] [text-shadow:0_1px_12px_rgba(10,10,11,0.6)]"
        >
          {patent.title}
        </h2>
      </div>
    </div>
  );
}
