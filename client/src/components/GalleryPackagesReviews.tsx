import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  Pause,
  Play,
  Quote,
  Star,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, packages, reviews, type Review } from "../data";
import { Eyebrow, Reveal } from "./ui-helpers";

/* ---------------- GALLERY ---------------- */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (d: number) =>
      setOpen((cur) => (cur === null ? cur : (cur + d + gallery.length) % gallery.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <section id="gallery" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <Eyebrow>Gallery</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
                A Glimpse of <span className="italic text-sage-deep">Serenity</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="max-w-sm font-light text-cocoa">
              Interiors, rituals and quiet details from inside Glow Spa. Tap any image to view it up close.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.08} className={g.span.includes("col-span") ? "md:col-span-2" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View larger: ${g.caption}`}
                className={`group relative block w-full overflow-hidden rounded-[1.4rem] focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none ${g.span.includes("aspect") ? g.span : ""} ${g.span.includes("row-span") ? "h-full min-h-[300px] md:min-h-0" : ""}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" aria-hidden />
                <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-left opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block font-display text-xl text-white italic">{g.caption}</span>
                  <span className="mt-1 block text-[0.65rem] tracking-[0.28em] text-champagne uppercase">Tap to enlarge</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery image: ${gallery[open].caption}`}
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close gallery"
              className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-gold sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[open].src}
                alt={gallery[open].alt}
                className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center">
                <span className="font-display text-2xl text-ivory italic">{gallery[open].caption}</span>
                <span className="mt-1 block text-xs tracking-[0.3em] text-ivory/60 uppercase">
                  {open + 1} of {gallery.length} — use ← → keys
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- PACKAGES ---------------- */
export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <span aria-hidden className="pointer-events-none absolute -bottom-10 left-0 font-display text-[10rem] leading-none text-blush/60 italic select-none sm:text-[15rem]">
        ritual
      </span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Special Offers &amp; Packages</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
              Rituals Worth <span className="italic text-sage-deep">Making Time For</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 font-light text-cocoa">
              Curated journeys that layer our most-loved treatments — at a gentler package price.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3 lg:gap-7">
          {packages.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-[2rem] p-8 transition duration-500 hover:-translate-y-2 ${
                p.featured
                  ? "bg-sage-dark text-ivory shadow-[0_35px_80px_rgba(46,59,47,0.4)] ring-1 ring-champagne/40 lg:-my-5 lg:py-12"
                  : "bg-white shadow-[0_18px_50px_rgba(46,43,39,0.08)] ring-1 ring-charcoal/5 hover:shadow-[0_30px_70px_rgba(46,43,39,0.15)]"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-[0.65rem] font-bold tracking-[0.22em] text-white uppercase shadow-lg">
                  <Crown className="h-3.5 w-3.5" /> Most Indulgent
                </span>
              )}
              <p className={`text-[0.68rem] font-semibold tracking-[0.3em] uppercase ${p.featured ? "text-champagne" : "text-gold"}`}>
                {p.duration} experience
              </p>
              <h3 className={`mt-3 font-display text-3xl font-semibold ${p.featured ? "text-ivory" : "text-charcoal"}`}>{p.name}</h3>
              <p className={`mt-3 font-light ${p.featured ? "text-ivory/75" : "text-cocoa"}`}>{p.blurb}</p>
              <p className="mt-7 flex items-baseline gap-2">
                <span className={`font-display text-5xl font-semibold ${p.featured ? "text-champagne" : "text-charcoal"}`}>${p.price}</span>
                <span className={`text-sm ${p.featured ? "text-ivory/60" : "text-cocoa"}`}>per guest</span>
              </p>
              <ul className={`mt-7 flex-1 space-y-3.5 border-t pt-7 ${p.featured ? "border-white/15" : "border-blush"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.featured ? "bg-gold text-white" : "bg-blush text-sage-deep"}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    <span className={`text-[0.95rem] ${p.featured ? "text-ivory/85" : "text-cocoa"}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className={`group mt-9 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold tracking-[0.14em] uppercase transition ${
                  p.featured
                    ? "bg-gold text-white hover:bg-champagne hover:text-charcoal"
                    : "bg-charcoal text-ivory hover:bg-sage-deep"
                }`}
              >
                Book This Package
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS (moving marquee) ---------------- */
function ReviewCard({ r, floatClass }: { r: Review; floatClass: string }) {
  return (
    <article
      className={`group relative w-[19.5rem] shrink-0 rounded-[1.7rem] bg-white p-7 shadow-[0_18px_45px_rgba(46,43,39,0.09)] ring-1 ring-charcoal/5 transition duration-300 hover:scale-[1.035] hover:shadow-[0_28px_60px_rgba(46,43,39,0.16)] sm:w-[23rem] ${floatClass}`}
    >
      <Quote className="absolute top-5 right-6 h-10 w-10 text-blush transition group-hover:text-blush-deep" aria-hidden />
      <div className="flex items-center gap-1 text-gold" aria-label={`${r.stars} out of 5 stars`}>
        {Array.from({ length: r.stars }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="mt-4 min-h-[7.5rem] leading-relaxed font-light text-cocoa">“{r.text}”</p>
      <div className="mt-5 flex items-center gap-3.5 border-t border-blush pt-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sage-deep to-sage-dark font-display text-base font-bold text-ivory italic">
          {r.initials}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-semibold text-charcoal">
            {r.name}
            <BadgeCheck className="h-4 w-4 shrink-0 text-gold" aria-label="Client review" />
          </span>
          <span className="block truncate text-xs tracking-wide text-cocoa">
            {r.role} · {r.treatment}
          </span>
        </span>
      </div>
    </article>
  );
}

export function Testimonials() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1); // 1 normal, -1 reverse manual nudge via key remount trick
  const trackRef = useRef<HTMLDivElement>(null);
  const doubled = [...reviews, ...reviews];

  const nudge = (dir: 1 | -1) => {
    // Manual control: jump the animation clock by shifting animation-delay
    const el = trackRef.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    const cur = parseFloat(cs.animationDelay || "0");
    el.style.animationDelay = `${cur + dir * -2.5}s`;
    setSpeed(dir);
    window.setTimeout(() => setSpeed(1), 50);
  };

  return (
    <section id="reviews" className="overflow-hidden bg-gradient-to-b from-blush/70 via-ivory to-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Client Reviews</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
              Love From <span className="italic text-sage-deep">Our Clients.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 font-light text-cocoa">
              Real words from the treatment room — illustrated client reviews shared with love.
              Hover to pause and read, or use the arrows to glide through.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1} className="relative mt-14">
        <div
          className={`marquee-viewport relative overflow-hidden ${paused ? "marquee-paused" : ""}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-label="Scrolling client reviews. Pause on hover to read."
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ivory to-transparent sm:w-32" aria-hidden />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ivory to-transparent sm:w-32" aria-hidden />

          <div
            ref={trackRef}
            className="marquee-track animate-marquee flex w-max gap-6 px-3 py-4"
            style={reduce ? { animation: "none", flexWrap: "wrap", width: "100%", justifyContent: "center" } : undefined}
          >
            {doubled.map((r, i) => (
              <ReviewCard
                key={`${r.name}-${i}`}
                r={r}
                floatClass={!reduce && i % 3 === 0 ? "animate-float-y" : !reduce && i % 3 === 1 ? "animate-float-y-late" : ""}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 px-5">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous reviews"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/12 bg-white text-charcoal shadow-sm transition hover:bg-gold hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            aria-label={paused ? "Resume automatic scrolling" : "Pause automatic scrolling"}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/12 bg-white text-charcoal shadow-sm transition hover:bg-gold hover:text-white"
          >
            {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next reviews"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/12 bg-white text-charcoal shadow-sm transition hover:bg-gold hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="ml-2 hidden text-xs tracking-[0.2em] text-cocoa uppercase sm:block">
            {paused ? "Paused — enjoy reading" : "Always moving · hover to pause"}
          </span>
          <span className="sr-only" aria-live="polite">
            {speed === 1 ? "" : "Review position changed"}
          </span>
        </div>
        <p className="mt-4 px-5 text-center text-xs font-light text-cocoa/80">
          Illustrative client reviews for demonstration — names and words are fictional demo content.
        </p>
      </Reveal>
    </section>
  );
}
