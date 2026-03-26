import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar: React.FC = () => {
  return (
    <div 
      data-animation="default" 
      className="navbar w-nav" 
      data-easing2="ease" 
      data-easing="ease" 
      data-collapse="medium"
      data-w-id="06ab6c64-468c-b44e-1b8c-856deb96ba7f" 
      role="banner" 
      data-no-scroll="1" 
      data-duration="400"
      data-doc-height="1"
    >
      <Link href="/" aria-current="page" className="logo-link-wrapper w-nav-brand w--current">
        <Image 
          width={200} 
          height={60} 
          alt="CloserX AI Logo"
          src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/66fee3b664377699d295ec52_Logo%20name.png"
          loading="eager"
          sizes="200px" 
          className="logo" 
        />
      </Link>
      <div className="nav-container w-container">
        <nav role="navigation" className="nav-menu w-nav-menu">
          <div className="nav-link-wrapper">
            <Link href="/" aria-current="page" className="nav-link w-nav-link w--current">Home</Link>
            <Link href="/" aria-current="page" className="nav-link move-down hide-on-tab w-nav-link w--current">Home</Link>
          </div>
          <div className="nav-link-wrapper">
            <Link href="/about" className="nav-link w-nav-link">About</Link>
            <Link href="/about" className="nav-link move-down hide-on-tab w-nav-link">About</Link>
          </div>
          <div className="nav-link-wrapper">
            <Link href="/works" className="nav-link w-nav-link">Works</Link>
            <Link href="/works" className="nav-link move-down hide-on-tab w-nav-link">Works</Link>
          </div>
          <div className="nav-link-wrapper">
            <Link href="/services" className="nav-link w-nav-link">Services</Link>
            <Link href="/services" className="nav-link move-down hide-on-tab w-nav-link">Services</Link>
          </div>
          <div className="nav-link-wrapper">
            <Link href="/blog" className="nav-link w-nav-link">Blog</Link>
            <Link href="/blog" className="nav-link move-down hide-on-tab w-nav-link">Blog</Link>
          </div>
          <div className="nav-link-wrapper">
            <Link href="/contact" className="nav-link w-nav-link">Contact</Link>
            <Link href="/contact" className="nav-link move-down hide-on-tab w-nav-link">Contact</Link>
          </div>
        </nav>
        <div className="menu-button w-nav-button">
          <div className="burger-icon w-icon-nav-menu"></div>
        </div>
        <a href="https://offer.closerx.ai/?utm_source=mainwebsite&amp;utm_medium=redirect&amp;utm_campaign=lead_capture"
          className="nav-link w-nav-link">offer</a>
        <a href="https://offer.closerx.ai/?utm_source=mainwebsite&amp;utm_medium=redirect&amp;utm_campaign=lead_capture"
          target="_blank" className="background-white font-black w-button">START NOW</a>
      </div>
    </div>
  );
};

export default Navbar;
