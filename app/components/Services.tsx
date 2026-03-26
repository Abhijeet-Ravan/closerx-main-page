import React from 'react';
import Link from 'next/link';

const Services: React.FC = () => {
  return (
    <>
      <section id="brands" className="section">
        <div className="w-layout-blockcontainer container padding-4-5rem w-container">
          <div className="space-7rem"></div>
        </div>
      </section>

      <section className="section">
        <div className="w-layout-blockcontainer container padding-4-5rem w-container">
          <div className="services-flex">
            <div className="services-wrapper slide-from-left-animation">
              <div className="w-dyn-list">
                <div role="list" className="services-wrapper w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <Link href="/services" className="services-card-8 w-inline-block">
                      <div className="services-title-flex-copy">
                        <h4 className="caps">Ai Calling</h4>
                      </div>
                      <div className="services-text-block">
                        <p className="self-align-left">The #1 SaaS Product Of 2024 Every Agency Is Looking For!</p>
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <Link href="/services" className="services-card-8 w-inline-block">
                      <div className="services-title-flex-copy">
                        <h4 className="caps">Plug-and-Play Templates and Community Support</h4>
                      </div>
                      <div className="services-text-block">
                        <p className="self-align-left">Maximize your client&apos;s appointment bookings with our Al-powered, ultra-realistic voicecalling service. working 24/7 to keep their calendars fully booked.</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="services-wrapper slide-from-right-animation">
              <h5></h5>
              <h2 className="services-title">SERVICES</h2>
              <div className="w-dyn-list">
                <div role="list" className="services-wrapper w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <Link href="/services" className="services-card w-inline-block">
                      <div className="services-title-flex">
                        <h4 className="caps">Appointment Booking</h4>
                      </div>
                      <div className="services-text-block">
                        <p className="self-align-left">Our Al-powered calling books appointments directly into Google and CRM calendars 24/7,keeping your client&apos;s schedule full and your business growing.</p>
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="w-dyn-item">
                    <Link href="/services" className="services-card w-inline-block">
                      <div className="services-title-flex">
                        <h4 className="caps">Whitelable and launch</h4>
                      </div>
                      <div className="services-text-block">
                        <p className="self-align-left">Launch Your Own AI Calling Agency In 8 minsGet Your First Client Using Our Plug-and-Play Templates in the Next 24 Hours...</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
