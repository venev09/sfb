import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col gap-3 ${alignClasses}`}
    >
      {eyebrow && (
        <span className="font-heading text-sm tracking-[0.3em] text-gold uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl sm:text-5xl text-fg">{title}</h2>
      {subtitle && (
        <p className="max-w-2xl font-body normal-case text-base text-fg/60">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
