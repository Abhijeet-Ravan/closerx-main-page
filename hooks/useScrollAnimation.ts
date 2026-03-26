import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollAnimationOptions {
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

export const useScrollAnimation = (selector: string, options: ScrollAnimationOptions = {}) => {
  const container = useRef<HTMLDivElement>(null);

  const {
    y = 50,
    x = 0,
    opacity = 0,
    scale = 1,
    duration = 1,
    stagger = 0.2,
    start = 'top 85%'
  } = options;

  useGSAP(() => {
    gsap.from(selector, {
      scrollTrigger: {
        trigger: selector,
        start,
      },
      y,
      x,
      opacity,
      scale,
      duration,
      stagger,
      ease: 'power3.out'
    });
  }, { scope: container });

  return container;
};
