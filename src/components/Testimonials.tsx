import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    service: "Balayage & Hair Color",
    review:
      "Absolutely loved my experience at Style Up! The stylists are so skilled and the salon is so clean and modern. My balayage turned out exactly as I wanted. Will definitely be coming back!",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Rahul Mehta",
    service: "Haircut & Styling",
    review:
      "Best salon in Sabarmati, hands down. I've been going here for 6 months now and every haircut is perfect. The staff is friendly and the prices are very reasonable for the quality.",
    rating: 5,
    avatar: "RM",
  },
  {
    name: "Sneha Patel",
    service: "Bridal Makeup",
    review:
      "They did my bridal makeup and it was a dream! I felt like a queen on my wedding day. The makeup lasted all day and my photos came out stunning. Thank you Style Up team!",
    rating: 5,
    avatar: "SP",
  },
  {
    name: "Anjali Verma",
    service: "Facial & Skin Care",
    review:
      "My skin has never looked better. The facial treatment was so relaxing and the results were amazing. The skin care products they use are top quality. Highly recommend!",
    rating: 5,
    avatar: "AV",
  },
  {
    name: "Kiran Joshi",
    service: "Manicure & Nail Art",
    review:
      "Gorgeous nail art! The nail technician is incredibly talented. I get so many compliments on my nails. The hygiene standards here are excellent — clean tools every time.",
    rating: 5,
    avatar: "KJ",
  },
  {
    name: "Deepak Shah",
    service: "Massage & Spa",
    review:
      "The spa massage at Style Up is the best stress relief I've found in Ahmedabad. Professional therapists, calm ambience, and I walked out feeling completely refreshed.",
    rating: 5,
    avatar: "DS",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-3.5 h-3.5 text-[#2ECC9A]"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  delay,
  inView,
}: {
  testimonial: (typeof testimonials)[0];
  delay: number;
  inView: boolean;
}) {
  return (
    <div
      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-[#2ECC9A]/8 transition-all duration-300 flex flex-col"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      <Quote size={20} className="text-[#2ECC9A]/40 mb-4" />
      <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">
        "{testimonial.review}"
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#2ECC9A] flex items-center justify-center text-white font-bold text-xs">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-semibold text-[#1A1A2E] text-sm">{testimonial.name}</p>
            <p className="text-[10px] text-gray-400">{testimonial.service}</p>
          </div>
        </div>
        <Stars count={testimonial.rating} />
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useScrollAnimation();

  const totalPages = Math.ceil(testimonials.length / 3);

  const prev = () => setCurrent((c) => (c === 0 ? totalPages - 1 : c - 1));
  const next = () => setCurrent((c) => (c === totalPages - 1 ? 0 : c + 1));

  const startIdx = current * 3;
  const desktopVisible = testimonials.slice(startIdx, startIdx + 3);
  const mobileIdx = current % testimonials.length;

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              Client Love
            </span>
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
          </div>
          <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E]">
            What Our Clients Say
          </h2>
        </div>

        {/* Google Rating Badge */}
        <div className="flex justify-center mb-14">
          <div className="bg-[#f8fffe] border border-[#2ECC9A]/30 rounded-full px-6 py-3 flex items-center gap-4">
            <div className="flex flex-col items-center">
              <span className="font-playfair font-black text-2xl text-[#1A1A2E]">5.0</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Rating</span>
            </div>
            <div className="h-10 w-[1px] bg-gray-200" />
            <div>
              <Stars count={5} />
              <p className="text-xs text-gray-500 mt-1">Google Reviews · 100+ Reviews</p>
            </div>
            <div className="h-10 w-[1px] bg-gray-200" />
            <div className="flex items-center gap-1.5">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-xs font-semibold text-[#1A1A2E]">Google</span>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div ref={ref}>
          {/* Desktop: 3 per page */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            {desktopVisible.map((t, i) => (
              <TestimonialCard
                key={`${t.name}-${current}`}
                testimonial={t}
                delay={i * 0.1}
                inView={inView}
              />
            ))}
          </div>

          {/* Mobile: 1 at a time */}
          <div className="md:hidden">
            <TestimonialCard
              testimonial={testimonials[mobileIdx]}
              delay={0}
              inView={inView}
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#2ECC9A]/40 flex items-center justify-center hover:bg-[#2ECC9A] hover:text-white hover:border-[#2ECC9A] transition-all text-[#2ECC9A]"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: current === i ? "24px" : "8px",
                    height: "8px",
                    background: current === i ? "#2ECC9A" : "#d1d5db",
                  }}
                  aria-label={`Page ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#2ECC9A]/40 flex items-center justify-center hover:bg-[#2ECC9A] hover:text-white hover:border-[#2ECC9A] transition-all text-[#2ECC9A]"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
