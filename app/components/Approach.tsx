'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Approach: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Staggered entrance for items on scroll
    gsap.from('.approch-item', {
      scrollTrigger: {
        trigger: '.approch-grid',
        start: 'top 80%', // Trigger when the top of the grid hits 80% scroll
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });

    // Horizontal text scroll effect for the "AI Agency" section
    gsap.to('.works-title-wrapper', {
      scrollTrigger: {
        trigger: '.works-title-wrapper',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      x: -200, // Move left on scroll
      ease: 'none',
    });

  }, { scope: container });

  return (
    <div ref={container}>
      <section className="approch-section">
        <div className="w-layout-blockcontainer container-2 w-container">
          <div className="approch-section-title">
            <div className="section-title-wrapper">
              <div className="section-title-box fade-effect">
                <h2 className="section-title">Our approach</h2>
                <div className="space-7rem"></div>
              </div>
            </div>
          </div>
          <div className="approch-section-wrapper">
            <div className="approch-section-content">
              <div className="w-layout-grid approch-grid">
                {/* Approach Item 1 */}
                <div className="approch-item item-1 fade-effect">
                  <div className="approch-item-inner">
                    <div className="approch-item-top">
                      <div className="approch-item-overlay" style={{ position: 'relative' }}>
                        <Image 
                          fill
                          sizes="(max-width: 526px) 100vw, 526px"
                          src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fedd5e8d6d6ac097f6f6bc_ellipse.png"
                          alt="approch item"
                          loading="lazy" 
                          className="approch-image" 
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className="approch-letter-box">
                        <div className="approch-letter">A</div>
                      </div>
                      <div className="approch-title-box">
                        <h3 className="approch-title">Whitelabel</h3>
                      </div>
                    </div>
                    <div className="approch-item-bottom">
                      <div className="approch-line-box">
                        <div className="approch-dot"></div>
                        <div className="approch-line"></div>
                      </div>
                      <div className="approch-desc-box">
                        <p className="approch-desc">In a sea of similar pitches, be the agency with a twist. Offer prospects something they haven’t seen or heard – an AI sales experience that feels so real; they’ll have to pinch themselves!</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Approach Item 2 */}
                <div className="approch-item item-2 fade-effect">
                  <div className="approch-item-inner">
                    <div className="approch-item-top">
                      <div className="approch-item-overlay" style={{ position: 'relative' }}>
                        <Image 
                          fill
                          sizes="(max-width: 526px) 100vw, 526px"
                          src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fedd5e8d6d6ac097f6f6bc_ellipse.png"
                          alt="approch item"
                          loading="lazy" 
                          className="approch-image" 
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className="approch-letter-box">
                        <div className="approch-letter">B</div>
                      </div>
                      <div className="approch-title-box">
                        <h3 className="approch-title">Sell</h3>
                      </div>
                    </div>
                    <div className="approch-item-bottom">
                      <div className="approch-line-box">
                        <div className="approch-dot"></div>
                        <div className="approch-line"></div>
                      </div>
                      <div className="approch-desc-box">
                        <p className="approch-desc">Sell It Like A Cup Of Coffee On Monday Morning. Offer What Others Can&apos;t The Difference That Gets The Deal</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Approach Item 3 */}
                <div className="approch-item item-3 fade-effect">
                  <div className="approch-item-inner">
                    <div className="approch-item-top">
                      <div className="approch-item-overlay" style={{ position: 'relative' }}>
                        <Image 
                          fill
                          sizes="(max-width: 526px) 100vw, 526px"
                          src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fedd5e8d6d6ac097f6f6bc_ellipse.png"
                          alt="approch item"
                          loading="lazy" 
                          className="approch-image" 
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className="approch-letter-box">
                        <div className="approch-letter">C</div>
                      </div>
                      <div className="approch-title-box">
                        <h3 className="approch-title">Profit</h3>
                      </div>
                    </div>
                    <div className="approch-item-bottom">
                      <div className="approch-line-box">
                        <div className="approch-dot"></div>
                        <div className="approch-line"></div>
                      </div>
                      <div className="approch-desc-box">
                        <p className="approch-desc">No staff to manage, no complex infrastructure to maintain. Just pure, scalable profit potential. Watch your bottom line soar while your operational costs stay grounded.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="w-layout-blockcontainer container w-container">
          <div className="space-7rem"></div>
          <div className="works-title-wrapper">
            <h2 className="works-title">AI Agency</h2>
            <h2 className="works-title outline-white">AI Agency</h2>
            <h2 className="works-title">AI Agency</h2>
            <h2 className="works-title outline-white">AI Agency</h2>
          </div>
        </div>
      </section>
      <div className="space-7rem"></div>
    </div>
  );
};

export default Approach;
