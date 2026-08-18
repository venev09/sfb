import { motion } from "framer-motion";
import { SectionHeading } from "../components/SectionHeading";
import { SERVICES } from "../data/services";

export function Services() {
  return (
    <section id="services" className="bg-bg px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="What we offer"
          title="Services"
          subtitle="Every cut is finished with the same precision, whether it's a quick lineup or the full treatment."
        />

        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-gold/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-bg">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="text-2xl text-fg normal-case">{service.name}</h3>
                <p className="text-fg/60 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-auto flex items-center justify-between border-t border-border pt-4 font-heading text-lg tracking-wide">
                  <span className="text-fg/50 text-sm uppercase">{service.duration}</span>
                  <span className="text-gold">{service.price}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
