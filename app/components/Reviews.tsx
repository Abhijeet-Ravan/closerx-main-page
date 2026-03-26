import React from 'react';
import Image from 'next/image';

const Reviews: React.FC = () => {
  return (
    <section className="section">
      <div className="w-layout-blockcontainer container padding-9rem w-container">
        <div 
          data-delay="4000" 
          data-animation="slide" 
          className="reviews-slider slide-up-animation w-slider"
          data-autoplay="false" 
          data-easing="ease" 
          data-hide-arrows="false" 
          data-disable-swipe="false"
          data-autoplay-limit="0" 
          data-nav-spacing="3" 
          data-duration="500" 
          data-infinite="true"
        >
          <div className="space-4rem"></div>
          <div className="mask w-slider-mask">
            <div className="slide w-slide">
              <div className="reviews-slide">
                <Image 
                  width={40} 
                  height={40} 
                  alt="quote icon" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da30cb_Quote.svg" 
                  loading="lazy" 
                />
                <h4>Closerx completely transformed our agency. We went from struggling to differentiate ourselves to landing $20k/month clients with ease.</h4>
                <div className="review-name-block">
                  <h5>dominick</h5>
                  <h5 className="font-primary">Agency owner</h5>
                </div>
              </div>
            </div>
            <div className="slide w-slide">
              <div className="reviews-slide">
                <Image 
                  width={40} 
                  height={40} 
                  alt="quote icon" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da30cb_Quote.svg" 
                  loading="lazy" 
                />
                <h4>CloserX booked 47 qualified real estate viewings in its first week - more than our entire team used to do in a month. Our conversion rates have never been higher.</h4>
                <div className="review-name-block">
                  <h5>Nick Brown</h5>
                  <h5 className="font-primary">Marketing Consultant</h5>
                </div>
              </div>
            </div>
            <div className="slide w-slide">
              <div className="reviews-slide">
                <Image 
                  width={40} 
                  height={40} 
                  alt="quote icon" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da30cb_Quote.svg" 
                  loading="lazy" 
                />
                <h4>We booked 47 qualified real estate viewings in its first week - more than our entire team used to do in a month. This is actually crazy</h4>
                <div className="review-name-block">
                  <h5>Isaac Anthony</h5>
                  <h5 className="font-primary">SMMA Agency Owner</h5>
                </div>
              </div>
            </div>
          </div>
          <div className="reviews-arrow left w-slider-arrow-left">
            <div className="reviews-icon w-icon-slider-left"></div>
          </div>
          <div className="reviews-arrow right w-slider-arrow-right">
            <div className="reviews-icon w-icon-slider-right"></div>
          </div>
          <div className="slide-nav w-slider-nav w-round"></div>
        </div>
        <div className="space-4rem"></div>
      </div>
    </section>
  );
};

export default Reviews;
