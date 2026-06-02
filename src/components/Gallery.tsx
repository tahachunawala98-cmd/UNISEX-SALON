import { useScrollAnimation } from "../hooks/useScrollAnimation";

const galleryImages = [
  {
    url: "https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Modern salon interior with round mirrors",
    label: "Studio Vibes",
  },
  {
    url: "https://images.pexels.com/photos/8468125/pexels-photo-8468125.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Hair coloring balayage technique",
    label: "Hair Coloring",
  },
  {
    url: "https://images.pexels.com/photos/1327353/pexels-photo-1327353.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Bridal makeup artist at work",
    label: "Bridal Makeup",
  },
  {
    url: "https://images.pexels.com/photos/7195811/pexels-photo-7195811.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Backwash chairs in beauty salon",
    label: "Hair Wash Station",
  },
  {
    url: "https://images.pexels.com/photos/4981460/pexels-photo-4981460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Hairstylist applying color",
    label: "Expert Coloring",
  },
  {
    url: "https://images.pexels.com/photos/3065096/pexels-photo-3065096.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Elegant bridal updo hairstyle",
    label: "Bridal Styling",
  },
  {
    url: "https://images.pexels.com/photos/9743995/pexels-photo-9743995.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Professional makeup application",
    label: "Pro Makeup",
  },
  {
    url: "https://images.pexels.com/photos/35844833/pexels-photo-35844833.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Elegant hair salon lighting",
    label: "Salon Atmosphere",
  },
];

export default function Gallery() {
  const { ref, inView } = useScrollAnimation(0.05);

  return (
    <section id="gallery" className="py-24 bg-[#f8fffe]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              Our Work
            </span>
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
          </div>
          <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E]">
            Fresh Looks. Real Results.
          </h2>
          <p className="text-gray-400 mt-3 text-sm max-w-sm mx-auto">
            Every style tells a story. Here's a glimpse of the magic we create.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "scale(1)" : "scale(0.95)",
                transition: `opacity 0.5s ease ${(i % 4) * 0.08}s, transform 0.5s ease ${(i % 4) * 0.08}s`,
              }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2ECC9A]/80 via-[#1A1A2E]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold text-sm">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8 tracking-widest uppercase">
          Book your transformation today →{" "}
          <a
            href="https://wa.me/917048362707"
            className="text-[#2ECC9A] font-medium hover:underline"
          >
            WhatsApp Us
          </a>
        </p>
      </div>
    </section>
  );
}
