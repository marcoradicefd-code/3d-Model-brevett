// Single GSAP entry point: registers the React hook once and re-exports.
// Usage: import { gsap, useGSAP } from '../../lib/gsap'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
