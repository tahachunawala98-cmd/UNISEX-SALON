import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleBook = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col md:flex-row overflow-hidden"
    >
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-20 pt-28 pb-16 md:py-0 relative z-10">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-10 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              Sabarmati, Ahmedabad
            </span>
          </div>

          <h1 className="font-playfair font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.08] text-[#1A1A2E] mb-6">
            LOOK GOOD.
            <br />
            <span className="text-[#2ECC9A]">FEEL GREAT.</span>
          </h1>

          <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed mb-10 max-w-sm">
            Ahmedabad's Most Loved Unisex Salon. Premium services, expert
            stylists, and an unforgettable experience await you.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleBook}
              className="group flex items-center gap-3 bg-[#2ECC9A] text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-[#25b589] transition-all duration-300 shadow-lg shadow-[#2ECC9A]/30 hover:shadow-xl hover:shadow-[#2ECC9A]/40 hover:-translate-y-0.5"
            >
              Book Now
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <a
              href="https://wa.me/917048362707"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-[#2ECC9A] text-[#2ECC9A] font-semibold text-sm px-8 py-4 rounded-full hover:bg-[#2ECC9A]/5 transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 mt-12">
            {[
              { num: "1000+", label: "Happy Clients" },
              { num: "5/5", label: "Star Rating" },
              { num: "30+", label: "Services" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col">
                <span className="font-playfair font-bold text-2xl text-[#1A1A2E]">
                  {b.num}
                </span>
                <span className="text-xs text-gray-400 tracking-wider">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div
        className="flex-1 relative min-h-[50vw] md:min-h-screen"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 1s ease 0.5s",
        }}
      >
        {/* Decorative mint bg shape */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f0fdf8] to-white md:rounded-l-[60px] overflow-hidden">
          <img
            src="https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Style Up Hair Studio — Elegant salon interior"
            className="w-full h-full object-cover md:rounded-l-[60px] opacity-90"
          />
          {/* Mint tint overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2ECC9A]/15 via-transparent to-transparent md:rounded-l-[60px]" />
        </div>

        {/* Floating card */}
        <div className="absolute bottom-8 left-[-20px] md:left-[-30px] bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[200px]">
          <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/10 flex items-center justify-center shrink-0">
            <span className="text-lg">⭐</span>
          </div>
          <div>
            <p className="font-bold text-[#1A1A2E] text-sm">5.0 Rating</p>
            <p className="text-xs text-gray-400">Google Reviews</p>
          </div>
        </div>

        {/* Open badge */}
        <div className="absolute top-8 right-8 bg-white rounded-2xl shadow-lg px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#2ECC9A] animate-pulse" />
            <span className="text-xs font-semibold text-[#1A1A2E]">
              Open Daily
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() =>
          document.querySelector("#stats")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-300 animate-bounce hidden md:block"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
