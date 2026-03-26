'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Dynamically import Spline with SSR disabled for optimal LCP performance
const Spline = dynamic(() => import('@splinetool/react-spline'), { 
  ssr: false,
  loading: () => <div className="spline-placeholder" /> 
});

const Hero: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial entrance animation
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });
    
    tl.from('.heading', { y: 100, opacity: 0 })
      .from('.hero-text', { y: 50, opacity: 0 }, '-=1.2')
      .from('.arrow-border-wrapper', { scale: 0, opacity: 0 }, '-=1');

  }, { scope: container });

  return (
    <section className="hero-section" ref={container}>
      <div className="fingerprint"></div>
      <div className="circle"></div>
      <div className="w-layout-blockcontainer container w-container">
        <div className="hero-wrapper">
          <h3 className="heading">Start Your</h3>
          <h1 className="hero-text">AI Agency</h1>
          <a href="https://start.closerx.ai" target="_blank" className="arrow-border-wrapper w-inline-block">
            <div data-w-id="022bdf7a-1da5-487f-e90a-10a13619b2dd" className="icon-wrapper">
              <Image 
                width={32}
                height={32}
                alt="arrow up"
                src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da2fe9_arrow_outward.svg"
                loading="eager" 
                data-w-id="022bdf7a-1da5-487f-e90a-10a13619b2de" 
                className="arrow" 
              />
            </div>
          </a>
        </div>
        <div className="hero-overlay"></div>
      </div>
      <div className="spline" data-w-id="769eaa28-9e57-8d2b-bd19-a0fd96681ba3" data-animation-type="spline">
        <Spline scene="https://prod.spline.design/fP0LH65i8bXQDQjZ/scene.splinecode" />
      </div>
    </section>
  );
};

export default Hero;
