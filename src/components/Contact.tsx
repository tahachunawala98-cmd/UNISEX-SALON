import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

export default function Contact() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              Find Us
            </span>
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
          </div>
          <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E]">
            Visit Us in Sabarmati
          </h2>
          <p className="text-gray-400 mt-3 text-sm max-w-sm mx-auto">
            We'd love to see you! Walk in or book ahead for the best experience.
          </p>
        </div>

        <div
          ref={ref}
          className="grid md:grid-cols-2 gap-10 items-start"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Left — Contact Info */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="bg-[#f8fffe] rounded-2xl p-6 border border-[#2ECC9A]/15">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[#2ECC9A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                    Our Location
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Ground Floor, Shop, Punya Bhoomi Society,
                    <br />
                    Riseonic Namoh, Block A, 05, Sabarmati,
                    <br />
                    Ahmedabad, Gujarat 380005
                  </p>
                  <a
                    href="https://maps.google.com/?q=Punya+Bhoomi+Society+Riseonic+Namoh+Sabarmati+Ahmedabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2ECC9A] text-xs font-medium mt-2 hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#f8fffe] rounded-2xl p-6 border border-[#2ECC9A]/15">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/15 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#2ECC9A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                    Call Us
                  </p>
                  <a
                    href="tel:+917048362707"
                    className="text-gray-500 text-sm hover:text-[#2ECC9A] transition-colors font-medium"
                  >
                    +91 70483 62707
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#f8fffe] rounded-2xl p-6 border border-[#2ECC9A]/15">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/15 flex items-center justify-center shrink-0">
                  <MessageCircle size={18} className="text-[#2ECC9A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/917048362707"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 text-sm hover:text-[#2ECC9A] transition-colors font-medium"
                  >
                    +91 70483 62707
                  </a>
                  <p className="text-xs text-gray-400 mt-1">
                    Click to chat directly
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#f8fffe] rounded-2xl p-6 border border-[#2ECC9A]/15">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2ECC9A]/15 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#2ECC9A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A2E] text-sm mb-2">
                    Working Hours
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { day: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
                      { day: "Sunday", time: "10:00 AM – 7:00 PM" },
                    ].map((h) => (
                      <div key={h.day} className="flex justify-between gap-6">
                        <span className="text-gray-500 text-xs">{h.day}</span>
                        <span className="text-[#1A1A2E] text-xs font-medium">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2ECC9A] animate-pulse" />
                    <span className="text-xs text-[#2ECC9A] font-medium">
                      Open Now
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://wa.me/917048362707"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href="tel:+917048362707"
                className="flex-1 flex items-center justify-center gap-2 bg-[#2ECC9A] text-white font-semibold py-3 rounded-xl text-sm hover:bg-[#25b589] transition-colors"
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </div>

          {/* Right — Google Maps */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 h-full min-h-[400px]">
            <iframe
              title="Style Up Hair Studio Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.4123456789!2d72.5650!3d23.0732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b5e75555555%3A0x1111111111111111!2sPunya%20Bhoomi%20Society%2C%20Sabarmati%2C%20Ahmedabad%2C%20Gujarat%20380005!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 mt-20 pt-10 border-t border-gray-100">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#2ECC9A] flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <div>
              <p className="font-playfair font-black text-[#1A1A2E] text-sm tracking-widest uppercase">
                Style Up Hair Studio
              </p>
              <p className="text-[10px] text-[#2ECC9A] tracking-wider">
                Sabarmati, Ahmedabad
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Style Up Hair Studio Unisex. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://wa.me/917048362707"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#2ECC9A] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#2ECC9A] transition-colors text-sm font-medium"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              href="tel:+917048362707"
              className="text-gray-400 hover:text-[#2ECC9A] transition-colors"
              aria-label="Call"
            >
              <Phone size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
