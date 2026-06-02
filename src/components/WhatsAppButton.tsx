import { useState } from "react";
import { X } from "lucide-react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Tooltip bubble */}
      {showTooltip && !dismissed && (
        <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 max-w-[220px] text-right">
          <button
            onClick={() => setDismissed(true)}
            className="absolute top-2 left-2 text-gray-300 hover:text-gray-500"
            aria-label="Close"
          >
            <X size={12} />
          </button>
          <p className="text-xs font-semibold text-[#1A1A2E] mb-0.5">
            💬 Chat with Us!
          </p>
          <p className="text-[10px] text-gray-400 leading-tight">
            Book appointments instantly on WhatsApp
          </p>
          {/* Arrow */}
          <div
            className="absolute bottom-[-6px] right-5 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-100"
          />
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917048362707"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          className="w-7 h-7 group-hover:scale-110 transition-transform"
        >
          <path d="M16 0C7.164 0 0 7.164 0 16c0 2.82.736 5.462 2.02 7.752L0 32l8.52-2.232A15.93 15.93 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.334a13.28 13.28 0 01-6.773-1.852l-.484-.288-5.052 1.323 1.347-4.918-.316-.508A13.265 13.265 0 012.666 16C2.666 8.636 8.636 2.666 16 2.666c7.364 0 13.334 5.97 13.334 13.334C29.334 23.364 23.364 29.334 16 29.334zm7.304-10.008c-.4-.2-2.368-1.168-2.736-1.304-.368-.132-.636-.2-.904.2-.268.4-1.04 1.304-1.276 1.572-.232.268-.468.3-.868.1-.4-.2-1.688-.624-3.216-1.988-1.188-1.06-1.99-2.368-2.224-2.768-.232-.4-.024-.616.176-.816.18-.18.4-.468.6-.704.2-.232.268-.4.4-.668.132-.268.068-.504-.032-.704-.1-.2-.904-2.176-1.236-2.98-.328-.784-.66-.676-.904-.688-.232-.012-.5-.016-.768-.016-.268 0-.704.1-1.072.5-.368.4-1.404 1.372-1.404 3.34s1.436 3.876 1.636 4.144c.2.268 2.824 4.308 6.836 6.04.956.412 1.7.66 2.284.844.96.304 1.836.26 2.524.156.768-.116 2.368-.968 2.704-1.904.336-.936.336-1.74.236-1.904-.1-.164-.368-.264-.768-.464z"/>
        </svg>
      </a>

      {/* Pulse ring */}
      <div className="absolute bottom-0 right-0 w-14 h-14 rounded-full animate-ping opacity-20" style={{ backgroundColor: "#25D366" }} />
    </div>
  );
}
