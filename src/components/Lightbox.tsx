import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "../types";

interface LightboxProps {
  images: GalleryImage[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const image = images[activeIndex];

  useEffect(() => {
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((activeIndex + 1) % images.length);
      if (event.key === "ArrowLeft") onNavigate((activeIndex - 1 + images.length) % images.length);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={image.alt}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute top-5 right-5 rounded-full p-2 text-white/80 hover:text-gold cursor-pointer"
        >
          <X size={32} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((activeIndex - 1 + images.length) % images.length);
          }}
          aria-label="Previous image"
          className="absolute left-2 sm:left-6 rounded-full p-2 text-white/80 hover:text-gold cursor-pointer"
        >
          <ChevronLeft size={36} aria-hidden="true" />
        </button>

        <motion.img
          key={image.id}
          src={image.src}
          alt={image.alt}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => event.stopPropagation()}
          className="max-h-[85vh] max-w-[90vw] rounded-md object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((activeIndex + 1) % images.length);
          }}
          aria-label="Next image"
          className="absolute right-2 sm:right-6 rounded-full p-2 text-white/80 hover:text-gold cursor-pointer"
        >
          <ChevronRight size={36} aria-hidden="true" />
        </button>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
