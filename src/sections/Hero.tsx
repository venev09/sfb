import { motion } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { Button } from "../components/Button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1920&q=80";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        role="img"
        aria-label="Barber giving a client a precision fade haircut in the shop"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/70 to-bg" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-sm tracking-[0.4em] text-gold uppercase"
        >
          Pernik, Bulgaria
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl leading-[0.95] text-fg"
        >
          {SITE_CONFIG.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl text-lg text-fg/70"
        >
          {SITE_CONFIG.tagline} Modern fades, precision beard work and a personal touch,
          every visit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-4 flex flex-col sm:flex-row items-center gap-4"
        >
          <Button href="#booking" variant="primary">
            <CalendarCheck size={20} aria-hidden="true" />
            Book Appointment
          </Button>
          <Button href={`tel:${SITE_CONFIG.phoneTel}`} variant="secondary">
            <Phone size={20} aria-hidden="true" />
            Call Us
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
