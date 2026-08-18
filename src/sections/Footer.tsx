import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/logo.png";
import { SITE_CONFIG, BUSINESS_HOURS } from "../config/site";
import { InstagramIcon } from "../components/InstagramIcon";

export function Footer() {
  const saturdayHours = BUSINESS_HOURS.find((day) => day.day === "Saturday");
  const sundayHours = BUSINESS_HOURS.find((day) => day.day === "Sunday");

  return (
    <footer className="border-t border-border bg-bg px-4 sm:px-6 pt-14 pb-8 text-fg/70">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr_1fr] lg:gap-14">
          <div className="max-w-md">
            <a href="#home" className="inline-flex items-center gap-3 text-fg" aria-label={SITE_CONFIG.name}>
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-gold/30 bg-surface">
                <img src={logo} alt={`${SITE_CONFIG.name} logo`} className="h-full w-full object-cover" />
              </span>
              <div>
                <p className="font-heading text-3xl tracking-[0.18em] text-fg">{SITE_CONFIG.shortName}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-gold/80">{SITE_CONFIG.tagline}</p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-base leading-7 text-fg/65">{SITE_CONFIG.description}</p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg/80 transition-colors hover:border-gold/70 hover:text-gold"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg/80 transition-colors hover:border-gold/70 hover:text-gold"
                aria-label="Facebook"
              >
                <span className="text-sm font-bold uppercase">f</span>
              </a>
              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg/80 transition-colors hover:border-gold/70 hover:text-gold"
                aria-label="TikTok"
              >
                <span className="text-sm font-bold uppercase">t</span>
              </a>
            </div>
          </div>

          {/* <div className="mt-10 rounded-2xl border border-border bg-surface/70 p-5 lg:max-w-sm">
            <h3 className="font-heading text-2xl tracking-[0.18em] text-fg">Бързи връзки</h3>
            <ul className="mt-4 space-y-3 text-base text-fg/70">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          <div>
            <h2 className="font-heading text-3xl tracking-[0.18em] text-fg">Услуги</h2>
            <div className="mt-4 h-px w-full bg-border" />
            <ul className="mt-5 space-y-4 text-base text-fg/70">
              <li>Интериор</li>
              <li>Екстериор</li>
              <li>Full Car</li>
              <li>Фолио</li>
              <li>Полиране на фарове</li>
              <li>
                <a href="#booking" className="text-gold transition-colors hover:text-gold-light">
                  Запази час
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-3xl tracking-[0.18em] text-fg">Контакти</h2>
            <div className="mt-4 h-px w-full bg-border" />

            <ul className="mt-5 space-y-5 text-base text-fg/75">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.phoneTel}`} className="transition-colors hover:text-gold">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p>Пон - Пет: {BUSINESS_HOURS[0].hours}</p>
                  {saturdayHours && <p>Съб: {saturdayHours.hours}</p>}
                  {sundayHours && <p>Нед: {sundayHours.hours}</p>}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  {SITE_CONFIG.address.line2}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="transition-colors hover:text-gold">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-fg/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Всички права запазени.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-gold">
              <InstagramIcon size={14} />
            </span>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-fg/65 transition-colors hover:text-gold"
            >
              Последвай ни в Instagram
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}