import { useScrollAnimation } from "../hooks/useScrollAnimation";

const services = [
  { emoji: "✂️", title: "Haircut & Hairstyling", desc: "Precision cuts & expert styling for all hair types" },
  { emoji: "🎨", title: "Balayage & Hair Extensions", desc: "Natural-looking color & volume transformations" },
  { emoji: "💆", title: "Blow Dry & Shampoo Conditioning", desc: "Deep conditioning & professional blowout finish" },
  { emoji: "✨", title: "Facials & Skin Care", desc: "Rejuvenating treatments for glowing, healthy skin" },
  { emoji: "🌿", title: "Acne Treatments", desc: "Targeted therapies for clearer, smoother skin" },
  { emoji: "💅", title: "Manicure & Pedicure", desc: "Relaxing hand & foot care with a perfect finish" },
  { emoji: "🎀", title: "Nail Art & Acrylic Nails", desc: "Creative designs & long-lasting acrylic extensions" },
  { emoji: "🪷", title: "Body Waxing & Brazilian Waxing", desc: "Smooth, lasting results with gentle wax formulas" },
  { emoji: "🌸", title: "Eyebrow Threading & Shaping", desc: "Defined, sculpted brows for your perfect arch" },
  { emoji: "🎵", title: "Braids & Hair Threading", desc: "Intricate braiding styles & protective threading" },
  { emoji: "💄", title: "Make-up & Bridal Services", desc: "Flawless looks for special occasions & weddings" },
  { emoji: "🧖", title: "Massage & Spa Services", desc: "Full-body relaxation & stress-relief therapies" },
  { emoji: "🌞", title: "Tanning", desc: "Sun-kissed glow with safe, professional tanning" },
  { emoji: "💍", title: "Wedding & Event Preparation", desc: "Complete beauty prep for your biggest moments" },
  { emoji: "📱", title: "Online Beauty Salon Booking", desc: "Easy appointment booking anytime, anywhere" },
];

export default function Services() {
  const { ref, inView } = useScrollAnimation(0.05);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              What We Offer
            </span>
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
          </div>
          <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E]">
            Our Services
          </h2>
          <p className="text-gray-400 mt-3 max-w-md mx-auto text-sm">
            30+ premium beauty & wellness services — crafted to make you look
            and feel extraordinary.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group bg-white border border-gray-100 rounded-2xl p-6 cursor-default hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#2ECC9A]/10 hover:border-[#2ECC9A]/30 transition-all duration-300 relative overflow-hidden"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `opacity 0.5s ease ${(i % 8) * 0.06}s, transform 0.5s ease ${(i % 8) * 0.06}s, box-shadow 0.3s ease, border-color 0.3s ease, translate 0.3s ease`,
              }}
            >
              {/* Mint top border */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2ECC9A] to-[#1ab87e] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl" />

              <div className="text-3xl mb-4">{s.emoji}</div>
              <h3 className="font-semibold text-[#1A1A2E] text-sm mb-2 leading-tight group-hover:text-[#2ECC9A] transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() =>
              document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-[#2ECC9A] text-white font-semibold px-10 py-4 rounded-full hover:bg-[#25b589] transition-colors shadow-lg shadow-[#2ECC9A]/25 text-sm"
          >
            Book Any Service
          </button>
        </div>
      </div>
    </section>
  );
}
