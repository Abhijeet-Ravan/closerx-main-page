import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Approach from "./components/Approach";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Metrics from "./components/Metrics";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="main-wrapper">
      {/* AI Widget Custom Element */}
      <react-widget-uv 
        agent_id="1d892f78-5ff9-4fc7-a8bf-5ba16af344ad" 
        schema="c923987c-cd5f-4297-8dd7-791aad4f7511" 
        type="autostart"
      ></react-widget-uv>

      <Navbar />
      <Hero />
      <Services />
      <Approach />
      <Features />
      <CTA />
      <Metrics />
      <Reviews />
      <CTA /> {/* Final CTA */}
      <Footer />
    </main>
  );
}
