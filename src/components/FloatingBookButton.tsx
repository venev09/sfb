import { CalendarCheck } from "lucide-react";

export function FloatingBookButton() {
  return (
    <a
      href="#booking"
      aria-label="Jump to booking form"
      className="md:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c62828] to-[#2b6ed6] px-5 py-3 font-heading text-lg uppercase tracking-wider text-white shadow-xl shadow-[#2b6ed6]/30"
    >
      <CalendarCheck size={20} aria-hidden="true" />
      Book Now
    </a>
  );
}
