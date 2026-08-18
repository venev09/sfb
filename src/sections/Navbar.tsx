import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import logo from "../assets/logo.png";
import { NAV_LINKS, SITE_CONFIG } from "../config/site";
import { Button } from "../components/Button";
import { InstagramIcon } from "../components/InstagramIcon";

interface NavbarProps {
  theme: "dark" | "light";
  onThemeToggle: () => void;
}

export function Navbar({ theme, onThemeToggle }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3"
      >
        <a href="#home" className="flex items-center gap-3" aria-label={`${SITE_CONFIG.name} home`}>
          <img src={logo} alt={`${SITE_CONFIG.name} logo`} className="h-11 w-11 rounded-full" />
          <span className="font-heading text-xl tracking-wider text-fg hidden sm:inline">
            Street <span className="text-gold">Fade</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-heading text-base tracking-wider uppercase text-fg/80">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg/80 transition-colors hover:border-gold/70 hover:text-gold"
            aria-label="Instagram"
          >
            <InstagramIcon size={18} />
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg hover:text-gold transition-colors cursor-pointer"
            onClick={onThemeToggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <Button href="#booking" variant="primary" className="!px-5 !py-2 text-base">
            Book Now
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden text-fg cursor-pointer mr-2"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onThemeToggle}
        >
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </button>

        <a
          href={SITE_CONFIG.social.instagram}
          target="_blank"
          rel="noreferrer"
          className="md:hidden mr-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg/80 transition-colors hover:border-gold/70 hover:text-gold"
          aria-label="Instagram"
        >
          <InstagramIcon size={18} />
        </a>

        <button
          type="button"
          className="md:hidden text-fg cursor-pointer"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-surface border-t border-border"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-4 font-heading text-lg uppercase tracking-wider text-fg/90 hover:text-gold hover:bg-surface-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="border-t border-border px-6 py-5">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-fg/80 hover:text-gold"
              >
                <InstagramIcon size={18} />
                Instagram
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
      <div className="h-1 w-full barber-stripe" aria-hidden="true" />
    </header>
  );
}
