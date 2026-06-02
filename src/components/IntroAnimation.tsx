import { useEffect, useState } from "react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"stroke" | "text" | "fade">("stroke");

  useEffect(() => {
    // Phase 1: brush stroke animates (0 → 800ms)
    const t1 = setTimeout(() => setPhase("text"), 800);
    // Phase 2: text fades in, then fade out starts
    const t2 = setTimeout(() => setPhase("fade"), 2800);
    // Phase 3: full fade out + trigger complete
    const t3 = setTimeout(() => onComplete(), 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
      style={{
        opacity: phase === "fade" ? 0 : 1,
        transition: phase === "fade" ? "opacity 0.6s ease" : "none",
      }}
    >
      {/* Brush Stroke SVG */}
      <div className="relative w-full max-w-2xl px-8 flex flex-col items-center">
        <svg
          viewBox="0 0 700 60"
          className="w-full"
          style={{ overflow: "visible" }}
        >
          <path
            d="M 20 35 Q 175 10 350 32 Q 525 54 680 28"
            fill="none"
            stroke="#2ECC9A"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 800,
              strokeDashoffset: phase === "stroke" ? 800 : 0,
              transition:
                phase === "stroke"
                  ? "stroke-dashoffset 0.75s cubic-bezier(0.4,0,0.2,1)"
                  : "stroke-dashoffset 0.75s cubic-bezier(0.4,0,0.2,1)",
              opacity: 0.85,
            }}
          />
        </svg>

        {/* Brand Text */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{
            opacity: phase === "stroke" ? 0 : 1,
            filter: phase === "text" ? "blur(0px)" : "blur(0px)",
            transform: phase === "stroke" ? "scale(0.96)" : "scale(1)",
            transition:
              "opacity 0.7s ease, filter 0.7s ease, transform 0.7s ease",
          }}
        >
          <h1
            className="text-[clamp(1.6rem,5vw,2.8rem)] font-playfair font-black tracking-[0.18em] text-[#1A1A2E] uppercase text-center"
            style={{ letterSpacing: "0.2em" }}
          >
            STYLE UP
          </h1>
          <p
            className="text-[clamp(0.55rem,1.8vw,0.85rem)] tracking-[0.45em] text-[#2ECC9A] font-semibold uppercase mt-1"
          >
            HAIR STUDIO UNISEX
          </p>
        </div>
      </div>

      {/* Tagline */}
      <p
        className="mt-20 text-xs tracking-[0.3em] text-gray-400 uppercase"
        style={{
          opacity: phase === "text" || phase === "fade" ? 0.7 : 0,
          transition: "opacity 0.8s ease 0.3s",
        }}
      >
        Ahmedabad · Gujarat
      </p>
    </div>
  );
}
