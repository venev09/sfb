import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbox } from "../components/Lightbox";
import { SectionHeading } from "../components/SectionHeading";
import { GALLERY_IMAGES } from "../data/gallery";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-surface-light px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-6xl flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Our work"
          title="Gallery"
          subtitle="Real cuts from the chair. Tap any photo to view it full size."
        />

        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              onClick={() => setActiveIndex(index)}
              className="group relative overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer"
              aria-label={`Open image: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-52"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <p className="text-xs font-medium text-white/90 line-clamp-2">{image.alt}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={GALLERY_IMAGES}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}
