import { MapPin } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { SITE_CONFIG } from "../config/site";

export function Location() {
  return (
    <section id="location" className="bg-bg px-4 sm:px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Find us"
          title="Локация"
          subtitle="Намери ни лесно на картата и отвори директно в Google Maps, ако искаш навигация до адреса."
        />

        <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-surface/70 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm text-gold">
                <MapPin size={16} aria-hidden="true" />
                {SITE_CONFIG.address.full}
              </p>
              <p className="mt-5 max-w-md text-base leading-7 text-fg/65">
                Ако идваш с кола, просто отвори картата и следвай маршрута до салона. Линкът води директно към Google Maps.
              </p>
            </div>

            <a
              href={SITE_CONFIG.mapLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-full border border-gold/40 bg-gold/10 px-5 py-3 font-heading text-sm tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-bg"
            >
              Отвори в Google Maps
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-bg">
            <iframe
              title="Street Fade location map"
              src={SITE_CONFIG.mapEmbedUrl}
              className="h-[320px] w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}