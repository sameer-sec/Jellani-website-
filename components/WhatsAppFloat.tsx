"use client";

import { profile } from "@/lib/data";

export default function WhatsAppFloat() {
  const href = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    "Hello Mr. Jellani, I'd like to discuss a town planning / architecture project."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="hidden sm:block translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 rounded-full bg-elevated border border-line px-4 py-2 text-sm font-medium text-ink whitespace-nowrap">
        Discuss Your Project
      </span>
      <span className="glow-pulse relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/40 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-black/85"
          aria-hidden="true"
        >
          <path d="M16.02 3C9.4 3 4 8.36 4 14.94c0 2.4.7 4.63 1.9 6.5L4 29l7.74-1.84a13.2 13.2 0 0 0 4.28.71h.01c6.62 0 12.02-5.36 12.02-11.93C28.05 8.36 22.64 3 16.02 3Zm0 21.7h-.01a10.9 10.9 0 0 1-5.57-1.53l-.4-.24-4.6 1.1 1.23-4.43-.26-.45a9.66 9.66 0 0 1-1.49-5.21c0-5.37 4.4-9.74 9.81-9.74 2.62 0 5.08 1.02 6.93 2.86a9.65 9.65 0 0 1 2.87 6.88c0 5.37-4.4 9.76-9.81 9.76Zm5.38-7.3c-.3-.15-1.74-.85-2-.95-.27-.1-.47-.15-.66.15-.2.3-.76.95-.93 1.14-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.74-1.65-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.91-2.18-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.3-1.02 1-1.02 2.44s1.05 2.83 1.2 3.03c.15.2 2.07 3.17 5.02 4.44.7.3 1.25.48 1.68.62.7.22 1.34.19 1.84.12.56-.08 1.74-.71 1.99-1.4.24-.68.24-1.27.17-1.4-.07-.13-.27-.2-.56-.35Z" />
        </svg>
      </span>
    </a>
  );
}
