import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Use Inter as in inspo.html
import "./globals.css";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CloserX.AI | Whitelabel AI Caller For Agency",
  description: "Launch Your Own AI Calling Agency In 8 mins | Whitelabel AI Calling For Agency - Sell Unlimited",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <head>
        {/* Webflow & Widget Styles */}
        <link 
          href="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/css/cxai-9fb5ba.webflow.shared.957ecca34.css" 
          rel="stylesheet" 
          type="text/css" 
        />
        <link 
          rel="stylesheet" 
          href="https://widgetcloserxstaticwebsite.vercel.app/react-widget-uv.css" 
        />
        
        {/* Custom Webflow JS Mode script */}
        <Script id="webflow-mod-js" strategy="beforeInteractive">
          {`!function (o, c) { var n = c.documentElement, t = " w-mod-"; n.className += t + "js", ("ontouchstart" in o || o.DocumentTouch && c instanceof DocumentTouch) && (n.className += t + "touch") }(window, document);`}
        </Script>
      </head>
      <body className="body">
        {children}

        {/* External Scripts */}
        <Script 
          src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=66fed918f849aa33d2da2f58" 
          strategy="afterInteractive" 
          integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=" 
          crossOrigin="anonymous" 
        />
        <Script 
          src="https://cdn.prod.website-files.com/66fed918f849aa33d2da2f58/js/webflow.754b0a75.42b8b82f86acc0cd.js" 
          strategy="afterInteractive" 
        />
        <Script 
          src="https://widgetcloserxstaticwebsite.vercel.app/react-widget-uv.iife.js" 
          strategy="lazyOnload" 
        />
      </body>
    </html>
  );
}
