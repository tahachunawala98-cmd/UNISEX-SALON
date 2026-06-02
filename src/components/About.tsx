import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { CheckCircle2 } from "lucide-react";

const usps = [
  "Expert certified stylists with 5+ years experience",
  "Premium international hair & beauty products",
  "Hygienic, sanitized tools after every client",
  "Unisex services for men, women & children",
  "Bridal & event makeup specialists on-site",
  "Affordable luxury — quality you can feel",
  "Warm, welcoming ambience in Sabarmati",
  "Open 7 days — morning to evening",
];

export default function About() {
  const { ref: leftRef, inView: leftIn } = useScrollAnimation();
  const { ref: rightRef, inView: rightIn } = useScrollAnimation();

  return (
    <section id="about" className="py-24 bg-[#f8fffe]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-16">
          <div className="h-[2px] w-10 bg-[#2ECC9A]" />
          <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
            Who We Are
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <div
            ref={leftRef}
            style={{
              opacity: leftIn ? 1 : 0,
              transform: leftIn ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E] leading-tight mb-6">
              Welcome to{" "}
              <span className="text-[#2ECC9A]">Style Up</span>{" "}
              Hair Studio
            </h2>
            <p className="text-gray-500 leading-relaxed text-base mb-6">
              Nestled in the heart of{" "}
              <strong className="text-[#1A1A2E]">Sabarmati, Ahmedabad</strong>,
              Style Up Hair Studio is your go-to destination for premium
              unisex beauty services. We blend artistry, care, and passion to
              create looks that make you feel your absolute best.
            </p>
            <p className="text-gray-500 leading-relaxed text-base mb-8">
              Our skilled stylists are trained in the latest techniques — from
              balayage and hair extensions to bridal makeup and spa treatments.
              Every visit is tailored, every experience unforgettable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() =>
                  document
                    .querySelector("#booking")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-[#2ECC9A] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#25b589] transition-colors text-sm"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/917048362707"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#2ECC9A] text-[#2ECC9A] font-semibold px-8 py-3 rounded-full hover:bg-[#2ECC9A]/5 transition-colors text-sm text-center"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Salon image */}
            <div className="mt-10 rounded-2xl overflow-hidden aspect-video shadow-lg">
              <img
                src="https://images.pexels.com/photos/7195812/pexels-photo-7195812.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Style Up Hair Studio — interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right — USPs */}
          <div
            ref={rightRef}
            style={{
              opacity: rightIn ? 1 : 0,
              transform: rightIn ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s",
            }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="font-playfair font-bold text-xl text-[#1A1A2E] mb-8">
                Why Clients Love Us
              </h3>
              <ul className="flex flex-col gap-4">
                {usps.map((usp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3"
                    style={{
                      opacity: rightIn ? 1 : 0,
                      transform: rightIn ? "translateX(0)" : "translateX(20px)",
                      transition: `opacity 0.5s ease ${0.15 + i * 0.07}s, transform 0.5s ease ${0.15 + i * 0.07}s`,
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[#2ECC9A] mt-0.5 shrink-0"
                    />
                    <span className="text-gray-600 text-sm leading-relaxed">
                      {usp}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Mini highlight box */}
              <div className="mt-8 bg-[#2ECC9A]/8 rounded-2xl p-5 border border-[#2ECC9A]/20">
                <p className="text-[#1A1A2E] font-semibold text-sm mb-1">
                  📍 Visit Us in Sabarmati
                </p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Ground Floor, Shop, Punya Bhoomi Society, Riseonic Namoh,
                  Block A, 05, Sabarmati, Ahmedabad — 380005
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
