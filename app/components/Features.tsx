'use client';

import React from 'react';
import Image from 'next/image';
import { siteContent } from '@/config/content';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Features: React.FC = () => {
  const container = useScrollAnimation('.home-two-features-two', { stagger: 0.15 });
  const stepsContainer = useScrollAnimation('.process-wrapper', { y: 40, stagger: 0.1 });

  return (
    <>
      <section className="section-2" ref={container}>
        <div className="container-4">
          <div className="flex-split">
            <h2 className="display-2">10x The Number of <strong>Clients</strong></h2>
          </div>
          <div className="infromation-main-block">
            {siteContent.mainFeatures.map((feature) => (
              <div key={feature.id} className="home-two-features-two flex">
                <div className="features-image-block-two info-margin">
                  <Image 
                    width={48}
                    height={48}
                    loading="lazy" 
                    src={feature.icon} 
                    alt={feature.title} 
                    className="features-icon" 
                  />
                </div>
                <div className="home-two-features-heading bold-text tech-headings info">{feature.title}</div>
                <p className="home-two-feature-paragraph-two">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-2" ref={stepsContainer}>
        <div className="container-5">
          <div className="margin-150px-2">
            <div>
              <p className="subhead half">
                24/7 Appointment setting <span className="gray-color">Automated With the smoothest conversational AI</span>
              </p>
            </div>
            <div className="margin-60px">
              <div className="step-grid-2">
                {siteContent.steps.map((step) => (
                  <React.Fragment key={step.id}>
                    <div className="process-wrapper">
                      <div className="margin-60px">
                        <h3 className="step-title-2">{step.title}</h3>
                      </div>
                      <div className="margin-15px">
                        <p>{step.desc}</p>
                      </div>
                    </div>
                    {step.id % 3 !== 0 && <div className="line-vertical-2"></div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
