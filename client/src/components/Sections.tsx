import { motion } from "framer-motion";
import { ArrowRight, Award, Clock, Leaf, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { IMG, services } from "../data";
import { Eyebrow, Reveal } from "./ui-helpers";

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <span aria-hidden className="pointer-events-none absolute -top-6 right-0 font-display text-[11rem] leading-none text-blush/50 italic select-none sm:text-[16rem]">
        glow
      </span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-charcoal/15">
              <img
                src={IMG.aboutMain}
                alt="Glow Spa serene treatment room with candles and soft towels"
                className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105 sm:aspect-[5/5]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden />
            </div>
          </Reveal>
          <Reveal delay={0.18} className="absolute -right-3 -bottom-10 w-[58%] sm:-right-8 sm:w-[52%]">
            <div className="overflow-hidden rounded-[1.6rem] border-[6px] border-ivory shadow-2xl shadow-charcoal/25">
              <img
                src={IMG.aboutSecond}
                alt="Therapist gently applying a hydrating facial mask"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.3} className="absolute -top-5 -left-2 sm:-left-6">
            <div className="animate-float-y flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-xl shadow-charcoal/10 backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-deep text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-charcoal">Your Florida</span>
                <span className="block text-xs tracking-wide text-cocoa">Wellness Destination</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="pt-10 lg:pt-0">
          <Reveal>
            <Eyebrow>Our Story</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium text-charcoal sm:text-5xl lg:text-[3.4rem]">
              A Little Escape,
              <span className="block italic text-sage-deep">A Lot of Self-Love.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 leading-relaxed font-light text-cocoa">
              Glow Spa began with a simple belief: beauty care should feel like a deep breath.
              Tucked into a sunlit corner of Florida, our sanctuary pairs boutique-hotel calm with
              truly personalized skincare — every treatment begins with listening, never with a menu.
            </p>
            <p className="mt-4 leading-relaxed font-light text-cocoa">
              From our signature facials to slow, restorative massage rituals, we use premium,
              skin-loving products and therapists who treat your hour with unhurried attention.
              This is self-care, elevated to ceremony.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Personalized consultations", "Your skin, your goals — your plan."],
                ["Premium, gentle products", "Clean formulas chosen by estheticians."],
                ["Unhurried appointments", "No back-to-back rushing, ever."],
                ["A calm, beautiful space", "Designed to slow your heartbeat."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <span className="block text-sm font-semibold text-charcoal">{t}</span>
                    <span className="block text-sm font-light text-cocoa">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#experience"
                className="group inline-flex items-center gap-2.5 rounded-full bg-charcoal px-8 py-4 text-sm font-semibold tracking-[0.14em] text-ivory uppercase transition hover:-translate-y-0.5 hover:bg-sage-deep"
              >
                Discover Our Philosophy
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <div>
                <div className="flex gap-0.5 text-gold" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs tracking-wide text-cocoa">Loved by Florida clients since 2012</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
export function Services() {
  return (
    <section id="services" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Signature Services</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
              Treatments Crafted <span className="italic text-sage-deep">Just for You</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 font-light text-cocoa">
              Six signature rituals, each beginning with a consultation and ending with you —
              glowing, grounded, and completely renewed.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-[0_18px_50px_rgba(46,43,39,0.08)] ring-1 ring-charcoal/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_32px_70px_rgba(46,43,39,0.16)] ${
                i === 1 ? "lg:translate-y-8" : i === 2 ? "lg:translate-y-4" : ""
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.img}
                  alt={`${s.title} at Glow Spa`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" aria-hidden />
                <span className="absolute top-4 left-4 rounded-full bg-ivory/95 px-3.5 py-1.5 text-[0.65rem] font-semibold tracking-[0.18em] text-sage-deep uppercase">
                  {s.tag}
                </span>
                <span className="absolute right-5 bottom-3 font-display text-4xl text-white/85 italic">{s.no}</span>
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-[1.7rem] leading-tight font-semibold text-charcoal">{s.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed font-light text-cocoa">{s.desc}</p>
                <div className="mt-6 flex items-end justify-between border-t border-blush pt-5">
                  <p>
                    <span className="block text-[0.65rem] tracking-[0.22em] text-cocoa uppercase">From</span>
                    <span className="font-display text-3xl font-semibold text-charcoal">${s.price}</span>
                  </p>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-blush/70 px-3.5 py-1.5 text-sm font-medium text-sage-deep">
                    <Clock className="h-3.5 w-3.5" /> {s.duration}
                  </p>
                </div>
                <a
                  href="#booking"
                  aria-label={`Explore ${s.title} — book a request`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-gold uppercase transition hover:text-sage-deep"
                >
                  Explore Treatment
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- EXPERIENCE ---------------- */
export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-sage-dark text-ivory">
      <div className="absolute inset-0">
        <img
          src={IMG.experience}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sage-dark via-sage-dark/80 to-sage-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-sage-dark via-transparent to-sage-dark/60" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow light>The Glow Spa Experience</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium sm:text-6xl">
              More Than a Treatment.
              <span className="block italic text-champagne">It&apos;s Your Moment.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl leading-relaxed font-light text-ivory/80">
              Warm towels, quiet music, the scent of neroli in the air — from the moment you step
              inside, every detail is arranged around one person: you.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Personalized Care",
              text: "A consultation before every ritual. Pressure, products and pace — all tuned to you, on the day.",
            },
            {
              icon: Sparkles,
              title: "Premium Products",
              text: "Clean, esthetician-chosen skincare and oils. Gentle on skin, serious about results.",
            },
            {
              icon: Leaf,
              title: "Relaxing Atmosphere",
              text: "Soft light, botanical touches and unhurried time. Your nervous system will notice before you do.",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 0.12}>
              <div className="group h-full rounded-[1.6rem] border border-white/15 bg-white/8 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:bg-white/12">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white transition group-hover:scale-110">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{f.title}</h3>
                <p className="mt-3 leading-relaxed font-light text-ivory/75">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <a
            href="#booking"
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-ivory px-9 py-4 text-sm font-semibold tracking-[0.14em] text-charcoal uppercase transition hover:-translate-y-0.5 hover:bg-champagne"
          >
            Discover Your Experience
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- WHY CHOOSE ---------------- */
export function WhyChoose() {
  const items = [
    {
      icon: Award,
      title: "Expert Beauty Professionals",
      text: "Licensed estheticians and therapists with years of hands-on ritual experience.",
    },
    {
      icon: Sparkles,
      title: "Personalized Treatments",
      text: "No two appointments alike. We adapt products, pressure and pace to you.",
    },
    {
      icon: ShieldCheck,
      title: "Premium Skincare Products",
      text: "Clean, high-performance formulas selected for real, visible radiance.",
    },
    {
      icon: Leaf,
      title: "Relaxing Luxury Environment",
      text: "A boutique sanctuary of light, scent and stillness — right here in Florida.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-blush/60 py-24 sm:py-32" aria-label="Why choose Glow Spa">
      <span aria-hidden className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 font-display text-[9rem] whitespace-nowrap text-white/50 italic select-none sm:text-[13rem]">
        serenity
      </span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Why Glow Spa</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
              Why Clients <span className="italic text-sage-deep">Choose Glow</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.12}>
              <div className="group text-center">
                <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-gold/40 transition duration-500 group-hover:rotate-45 group-hover:border-gold" aria-hidden />
                  <span className="absolute inset-3 rounded-full border border-dashed border-sage/60 transition duration-700 group-hover:-rotate-45" aria-hidden />
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-sage-deep shadow-lg shadow-charcoal/8 transition duration-500 group-hover:scale-110 group-hover:bg-sage-deep group-hover:text-white">
                    <it.icon className="h-7 w-7" />
                  </span>
                  <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-white italic">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.45rem] leading-snug font-semibold text-charcoal">{it.title}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] leading-relaxed font-light text-cocoa">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
