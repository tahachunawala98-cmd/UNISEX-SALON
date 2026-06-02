import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Users, Star, Sparkles, Clock } from "lucide-react";

const stats = [
  { icon: Users, number: "1000+", label: "Happy Clients" },
  { icon: Star, number: "5 / 5", label: "Star Rating" },
  { icon: Sparkles, number: "30+", label: "Services Offered" },
  { icon: Clock, number: "Daily", label: "Open 7 Days" },
];

export default function StatsBar() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="stats" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="group bg-white border border-[#2ECC9A]/30 rounded-2xl p-6 flex flex-col items-center text-center hover:border-[#2ECC9A] hover:shadow-lg hover:shadow-[#2ECC9A]/10 transition-all duration-300"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
                }}
              >
                <div className="w-12 h-12 rounded-full bg-[#2ECC9A]/10 flex items-center justify-center mb-4 group-hover:bg-[#2ECC9A]/20 transition-colors">
                  <Icon size={22} className="text-[#2ECC9A]" />
                </div>
                <p className="font-playfair font-bold text-2xl md:text-3xl text-[#1A1A2E] mb-1">
                  {s.number}
                </p>
                <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
