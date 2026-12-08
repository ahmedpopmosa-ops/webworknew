// GSAP setup. Import gsap / ScrollTrigger / useGSAP from here so plugins are registered once.
// Registration only runs in the browser (the site is server-rendered).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };
