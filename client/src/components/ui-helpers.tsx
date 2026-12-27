import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.38em] uppercase ${
        light ? "text-champagne" : "text-gold"
      }`}
    >
      <span className={`h-px w-10 ${light ? "bg-champagne/70" : "bg-gold/70"}`} aria-hidden />
      {children}
      <span className={`h-px w-10 ${light ? "bg-champagne/70" : "bg-gold/70"}`} aria-hidden />
    </span>
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
