import { useState, useEffect, useRef } from "react";
import IntroAnimation from "./components/IntroAnimation";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (introComplete && mainRef.current) {
      mainRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [introComplete]);

  return (
    <div className="font-inter bg-white text-[#1A1A2E] overflow-x-hidden">
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}
      <div
        ref={mainRef}
        style={{
          opacity: introComplete ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: introComplete ? "auto" : "none",
        }}
      >
        <Navbar />
        <Hero />
        <StatsBar />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
        <WhatsAppButton />
      </div>
    </div>
  );
}

export default App;
