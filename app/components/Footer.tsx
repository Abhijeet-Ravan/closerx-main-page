import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer: React.FC = () => {
  return (
    <footer className="section background-black">
      <div className="w-layout-blockcontainer container padding-9rem w-container">
        <div className="space-2rem"></div>
        <div data-w-id="fa36639f-bc34-8f1a-4024-d088998077f8" className="footer-top">
          <div className="footer-block">
            <Link href="/" aria-current="page" className="footer-logo-link-wrapper w-nav-brand w--current">
              <Image 
                width={110} 
                height={40} 
                alt="CloserX AI logo" 
                src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fee3b664377699d295ec52_Logo%20name.png" 
                loading="eager"
                sizes="110px" 
                className="footer-logo" 
              />
            </Link>
            <div className="socials-wrapper">
              {/* YouTube */}
              <a href="https://www.youtube.com/@CloserXAI" target="_blank" className="w-inline-block">
                <Image 
                  width={24} 
                  height={24} 
                  alt="youtube link" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da3070_youtubeicon.png" 
                  loading="eager"
                  className="social-icon smaller" 
                />
              </a>
              {/* Instagram */}
              <a href="https://www.instagram.com/closerx.ai/?_vd=O3hiiDGUWsmk9rAh%2C2B4R5PhG2q" target="_blank" className="w-inline-block">
                <Image 
                  width={24} 
                  height={24} 
                  alt="instagram link" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fed918f849aa33d2da3003_instagram.png" 
                  loading="eager"
                  className="social-icon smaller" 
                />
              </a>
              {/* X/Twitter */}
              <a href="https://x.com/closerxai" target="_blank" className="w-inline-block">
                <Image 
                  width={24} 
                  height={24} 
                  alt="x link" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/670561a564fbb23aaf51a6f1_image_2024-10-08_221523468.png" 
                  loading="eager"
                  className="social-icon smaller" 
                />
              </a>
              {/* Facebook */}
              <a href="https://www.facebook.com/CloserXAI" target="_blank" className="w-inline-block">
                <Image 
                  width={24} 
                  height={24} 
                  alt="facebook link" 
                  src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/6705627084960ac97bc4f859_image_2024-10-08_221845230.png" 
                  loading="eager"
                  className="social-icon smaller" 
                />
              </a>
            </div>
          </div>
          <div className="margin-30px-copy">
            <Link href="/contact" data-w-id="fa675ee1-1864-e91b-782f-75c4f80334b8" className="button-arrow-link-copy white-copy w-inline-block">
              <div className="button-label-copy invert-copy">
                <div className="label-button-copy">Contact Us</div>
              </div>
            </Link>
          </div>
          <div className="footer-right-flex">
            {/* Footer Nav 1 */}
            <div className="footer-wrapper">
              <h5 className="font-white">Main</h5>
              <div className="footer-link-wrapper">
                <Link href="/" aria-current="page" className="footer-link w--current">Home</Link>
              </div>
              <div className="footer-link-wrapper">
                <Link href="/about" className="footer-link">About</Link>
              </div>
              <div className="footer-link-wrapper">
                <Link href="/services" className="footer-link">Services</Link>
              </div>
              <div className="footer-link-wrapper">
                <a href="https://affiliate.closerx.ai/signup983603-5001-8557" className="footer-link">Become An Affiliate</a>
              </div>
            </div>
            {/* Footer Nav 2 */}
            <div className="footer-wrapper">
              <h5 className="font-white">Pages</h5>
              <div className="footer-link-wrapper">
                <Link href="/contact" className="footer-link">Contact</Link>
              </div>
              <div className="footer-link-wrapper">
                <Link href="/terms-conditions" className="footer-link">Terms &amp; Conditions</Link>
              </div>
              <div className="footer-link-wrapper">
                <Link href="/privacy-policy" className="footer-link">Privacy Policy</Link>
              </div>
              <div>
                <a href="https://start.closerx.ai/refund-policy-page" target="_blank" className="font-white"><strong>Cancellation &amp; Refund Policy</strong></a>
              </div>
            </div>
          </div>
        </div>
        <div data-w-id="fa36639f-bc34-8f1a-4024-d0889980784b" className="footer-line"></div>
        <div data-w-id="fa36639f-bc34-8f1a-4024-d0889980784c" className="footer-bottom">
          <p className="font-white">© 2024 CloserX.ai All Rights Reserved. </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
