'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Metrics: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Staggered entrance for metric blocks
    const items = gsap.utils.toArray<HTMLElement>('.metrics-block');
    
    gsap.from(items, {
      scrollTrigger: {
        trigger: '.metrics-wrapper',
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power2.out'
    });

    // Count-up animation for each specific number
    items.forEach((item) => {
      const targetElement = item.querySelector('.metrics-text') as HTMLElement;
      if (!targetElement) return;
      
      const targetVal = parseInt(targetElement.innerText.replace(/\D/g, ''));
      const obj = { val: 0 };

      gsap.to(obj, {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        },
        val: targetVal,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => {
          targetElement.innerText = Math.round(obj.val).toLocaleString() + '+';
        }
      });
    });

  }, { scope: container });

  return (
    <section className="section" ref={container}>
      <div className="w-layout-blockcontainer container padding-9rem w-container">
        <div className="space-7rem"></div>
        <div className="metrics-wrapper">
          <div className="metrics-block">
            <h2 className="metrics-text">150+</h2>
            <p>Active Clients</p>
          </div>
          <div className="metrics-block">
            <h2 className="metrics-text">1000+</h2>
            <p>AI Agents Created</p>
          </div>
          <div className="metrics-block">
            <h2 className="metrics-text">15000+</h2>
            <p>Appointments Booked</p>
          </div>
        </div>
        <div className="space-7rem"></div>
      </div>
    </section>
  );
};

export default Metrics;
