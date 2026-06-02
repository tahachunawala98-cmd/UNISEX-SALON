import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Send, MessageCircle, CheckCircle } from "lucide-react";

const services = [
  "Haircut & Hairstyling",
  "Balayage & Hair Extensions",
  "Blow Dry & Shampoo Conditioning",
  "Facials & Skin Care",
  "Acne Treatments",
  "Manicure & Pedicure",
  "Nail Art & Acrylic Nails",
  "Body Waxing & Brazilian Waxing",
  "Eyebrow Threading & Shaping",
  "Braids & Hair Threading",
  "Make-up & Bridal Services",
  "Massage & Spa Services",
  "Tanning",
  "Wedding & Event Preparation",
];

export default function Booking() {
  const { ref, inView } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Hi! I'd like to book an appointment at Style Up Hair Studio.\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nDate: ${form.date}\nTime: ${form.time}\nMessage: ${form.message || "None"}`
    );
    window.open(`https://wa.me/917048362707?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 bg-[#f8fffe]">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
            <span className="text-xs tracking-[0.3em] text-[#2ECC9A] font-semibold uppercase">
              Reserve Your Spot
            </span>
            <div className="h-[2px] w-8 bg-[#2ECC9A]" />
          </div>
          <h2 className="font-playfair font-black text-[clamp(2rem,4vw,3rem)] text-[#1A1A2E]">
            Book an Appointment
          </h2>
          <p className="text-gray-400 mt-3 text-sm max-w-sm mx-auto">
            Fill in your details and we'll confirm your booking via WhatsApp.
          </p>
        </div>

        <div
          ref={ref}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[#2ECC9A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-[#2ECC9A]" size={40} />
              </div>
              <h3 className="font-playfair font-bold text-2xl text-[#1A1A2E] mb-3">
                Request Sent!
              </h3>
              <p className="text-gray-500 text-sm mb-8">
                Your booking has been sent to our WhatsApp. We'll confirm your
                appointment shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-[#2ECC9A] text-sm font-medium hover:underline"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] placeholder-gray-300 focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="Your phone number"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] placeholder-gray-300 focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all"
                />
              </div>

              {/* Service */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Service *
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all bg-white appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Preferred Time
                </label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all bg-white"
                >
                  <option value="">Select a time slot</option>
                  {["10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Additional Notes
                </label>
                <input
                  type="text"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any special requests..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1A1A2E] placeholder-gray-300 focus:outline-none focus:border-[#2ECC9A] focus:ring-2 focus:ring-[#2ECC9A]/20 transition-all"
                />
              </div>

              {/* Submit */}
              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#2ECC9A] text-white font-semibold py-4 rounded-xl hover:bg-[#25b589] transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#2ECC9A]/25 hover:shadow-xl hover:shadow-[#2ECC9A]/30 text-sm tracking-wide"
                >
                  <Send size={16} />
                  Book Appointment
                </button>
              </div>

              {/* WhatsApp Direct */}
              <div className="md:col-span-2 text-center">
                <div className="flex items-center gap-3 justify-center">
                  <div className="h-[1px] flex-1 bg-gray-100" />
                  <span className="text-xs text-gray-400">or</span>
                  <div className="h-[1px] flex-1 bg-gray-100" />
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  Book directly on WhatsApp —{" "}
                  <a
                    href="https://wa.me/917048362707"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#2ECC9A] font-semibold hover:underline"
                  >
                    <MessageCircle size={14} />
                    70483 62707
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
