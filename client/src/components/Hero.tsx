import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarHeart, ChevronDown, Sparkles } from "lucide-react";
import { useRef } from "react";
import { IMG, VIDEO_URL } from "../data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-sage-dark">
      {/* Video / fallback */}
      <motion.div style={{ y: yBg, opacity }} className="absolute inset-0">
        <img
          src={IMG.heroFallback}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        {!reduce && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={IMG.heroFallback}
            aria-label="Luxury spa treatment video"
          >
            <source src={VIDEO_URL} type="video/mp4" />
          </video>
        )}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#2E3B2F]/35 to-[#1c241d]/80" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(20,26,20,0.45)_100%)]" aria-hidden />

      {/* floating petals */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        {[
          "left-[12%] top-[24%]",
          "left-[82%] top-[30%]",
          "left-[70%] top-[68%]",
          "left-[18%] top-[72%]",
        ].map((pos, i) => (
          <span
            key={i}
            className={`absolute ${pos} ${i % 2 ? "animate-float-y-late" : "animate-float-y"}`}
          >
            <Sparkles className="h-5 w-5 text-champagne/50" />
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 pt-32 pb-36 text-center sm:px-8 sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[0.68rem] font-semibold tracking-[0.38em] text-champagne uppercase backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
          Your Sanctuary of Beauty &amp; Wellness
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.3, ease }}
          className="mt-8 font-display text-[3.4rem] leading-[0.95] font-medium text-ivory sm:text-7xl lg:text-[6.2rem]"
        >
          Where Beauty
          <span className="block italic">
            Meets <span className="text-gold-grad animate-shimmer">Serenity.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed font-light text-ivory/85 sm:text-lg"
        >
          Discover a world of relaxation, rejuvenation, and personalized beauty treatments
          designed to help you look and feel your absolute best.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.68, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#services"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-9 py-4 text-sm font-semibold tracking-[0.14em] text-white uppercase shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#a8874a] sm:w-auto"
          >
            Explore Our Treatments
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#booking"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-9 py-4 text-sm font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white hover:text-charcoal sm:w-auto"
          >
            <CalendarHeart className="h-4 w-4" />
            Book Your Experience
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="mx-auto mt-14 grid max-w-lg grid-cols-3 divide-x divide-white/20"
        >
          {[
            ["12+", "Years of care"],
            ["4.9★", "Client rating"],
            ["40+", "Signature rituals"],
          ].map(([v, l]) => (
            <div key={l} className="px-3">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-2xl text-ivory sm:text-3xl">{v}</dd>
              <dd className="mt-1 text-[0.62rem] tracking-[0.22em] text-ivory/65 uppercase">{l}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-ivory/80 transition hover:text-champagne sm:bottom-7"
      >
        <span className="flex flex-col items-center gap-2">
          <span className="text-[0.6rem] tracking-[0.4em] uppercase">Scroll</span>
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/40 pt-2">
            <span className="animate-scroll-dot h-2 w-1 rounded-full bg-champagne" />
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </span>
      </a>
    </section>
  );
}
