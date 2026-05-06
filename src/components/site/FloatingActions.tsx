import { Phone, MessageCircle } from "lucide-react";

export const FloatingActions = () => (
  <>
    <a
      href="tel:+96897260309"
      aria-label="Call"
      className="fixed bottom-5 left-5 z-40 h-14 w-14 rounded-full gradient-gold text-ink flex items-center justify-center shadow-gold animate-pulse-gold md:hidden"
    >
      <Phone />
    </a>
    <a
      href="https://wa.me/96897260309"
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle />
    </a>
  </>
);
