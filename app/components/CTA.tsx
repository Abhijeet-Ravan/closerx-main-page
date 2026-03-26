import React from 'react';
import Image from 'next/image';

const CTA: React.FC = () => {
  return (
    <section>
      <div className="w-layout-blockcontainer container padding-9rem w-container">
        <div data-w-id="6e9750ff-a872-9aa1-2869-bd0dc16b00f1" className="cta-block">
          <div className="cta-text-block">
            <div className="flex">
              <h2 data-w-id="6e9750ff-a872-9aa1-2869-bd0dc16b00f6" className="cta-large">START AT</h2>
            </div>
            <h2 data-w-id="6e9750ff-a872-9aa1-2869-bd0dc16b00f9" className="cta-large outline-white">$29</h2>
          </div>
          <div className="margin-30px">
            <a 
              href="https://offer.closerx.ai/?utm_source=mainwebsite&amp;utm_medium=redirect&amp;utm_campaign=lead_capture"
              data-w-id="848d2c48-587b-27fc-f025-f3172730c0f5" 
              className="button-arrow-link white w-inline-block"
            >
              <div className="button-label invert">
                <div className="label-button">START NOW</div>
                <div className="arrow-wrapper">
                  <Image 
                    width={20}
                    height={20}
                    src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/670810816ef507dc8814154b_arrow.svg" 
                    alt="arrow icon" 
                    className="icon-arrow" 
                  />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
