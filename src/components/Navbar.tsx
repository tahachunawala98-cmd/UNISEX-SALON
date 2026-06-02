import { useState, useEffect } from "react";
import { Menu, X, Scissors } from "lucide-react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.07)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => handleNav("#hero")}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-full bg-[#2ECC9A] flex items-center justify-center">
            <Scissors size={15} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-playfair font-black text-[#1A1A2E] text-sm tracking-widest uppercase">
              Style Up
            </span>
            <span className="text-[9px] tracking-[0.22em] text-[#2ECC9A] font-semibold uppercase">
              Hair Studio
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.label}>
              <button
                onClick={() => handleNav(l.href)}
                className="text-sm font-medium text-[#1A1A2E] hover:text-[#2ECC9A] transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav("#booking")}
              className="bg-[#2ECC9A] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#25b589] transition-colors duration-200"
            >
              Book Now
            </button>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-[#1A1A2E]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: open ? "400px" : "0",
          background: "rgba(255,255,255,0.98)",
          backdropFilter: "blur(12px)",
        }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {links.map((l) => (
            <li key={l.label}>
              <button
                onClick={() => handleNav(l.href)}
                className="w-full text-left text-base font-medium text-[#1A1A2E] hover:text-[#2ECC9A] transition-colors"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav("#booking")}
              className="w-full bg-[#2ECC9A] text-white font-semibold py-3 rounded-full text-base mt-2"
            >
              Book Appointment
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
