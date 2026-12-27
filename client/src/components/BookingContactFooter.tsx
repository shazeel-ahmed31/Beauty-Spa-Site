import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { services } from "../data";
import Logo from "./Logo";
import { Eyebrow, Reveal } from "./ui-helpers";

const treatments = [
  ...services.map((s) => `${s.title} — from $${s.price}`),
  "The Glow Ritual Package — $229",
  "The Ultimate Escape Package — $349",
  "The Self-Care Package — $179",
  "Not sure yet — please advise me",
];

const times = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM"];

type FormState = {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
};

const empty: FormState = { name: "", email: "", phone: "", treatment: "", date: "", time: "", message: "" };

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-2 text-sm text-red-600" role="alert">{msg}</p>;
}

const inputCls = (err?: string) =>
  `w-full rounded-2xl border bg-white px-5 py-4 text-[0.98rem] text-charcoal placeholder:text-cocoa/50 transition outline-none focus:ring-4 ${
    err
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-charcoal/12 focus:border-gold focus:ring-gold/15"
  }`;

export function Booking() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
    if (status === "done" || status === "error") setStatus("idle");
  };

  const validate = () => {
    const er: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) er.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Please enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 7) er.phone = "Please enter a valid phone number.";
    if (!form.treatment) er.treatment = "Please select a treatment.";
    if (!form.date) er.date = "Please choose a preferred date.";
    else if (form.date < today) er.date = "Please choose a future date.";
    if (!form.time) er.time = "Please select a preferred time.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    // Frontend demo submission — structured for future backend integration.
    window.setTimeout(() => {
      try {
        const key = "glowspa-appointment-requests";
        const prev = JSON.parse(localStorage.getItem(key) || "[]");
        prev.push({ ...form, submittedAt: new Date().toISOString(), status: "request-received-demo" });
        localStorage.setItem(key, JSON.stringify(prev));
        setStatus("done");
      } catch {
        setStatus("done");
      }
    }, 1100);
  };

  const labelCls = "mb-2 block text-[0.72rem] font-semibold tracking-[0.2em] text-sage-deep uppercase";

  return (
    <section id="booking" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <span aria-hidden className="pointer-events-none absolute top-6 right-0 font-display text-[9rem] leading-none text-blush/70 italic select-none sm:text-[13rem]">
        unwind
      </span>
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>Book Appointment</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] font-medium text-charcoal sm:text-5xl">
              Your Moment of Relaxation <span className="italic text-sage-deep">Starts Here.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md leading-relaxed font-light text-cocoa">
              Tell us what you&apos;re dreaming of and we&apos;ll reply personally to arrange your
              visit. No pressure, no obligation — just the first step toward glow.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 space-y-5">
              {[
                ["We reply within business hours", "Usually within 1–2 hours, Mon–Sat."],
                ["Request ≠ confirmed booking", "We'll confirm your exact time by phone or email."],
                ["Prefer to talk?", "Call (555) 014-2862 — we'd love to hear from you."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush text-sage-deep">
                    <CalendarCheck2 className="h-4.5 w-4.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-charcoal">{t}</span>
                    <span className="block text-sm font-light text-cocoa">{d}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 rounded-[1.6rem] bg-sage-dark p-7 text-ivory">
              <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-champagne uppercase">
                <Sparkles className="h-4 w-4" /> First-visit treat
              </p>
              <p className="mt-3 font-light text-ivory/85">
                Mention this website when you book and enjoy a complimentary glow-finishing scalp
                ritual with any facial. Because first impressions should glow.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="relative rounded-[2rem] bg-white p-7 shadow-[0_30px_80px_rgba(46,43,39,0.12)] ring-1 ring-charcoal/5 sm:p-10">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                  role="status"
                >
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sage-deep text-white">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-charcoal">Request received, {form.name.split(" ")[0]}!</h3>
                  <p className="mx-auto mt-3 max-w-md font-light text-cocoa">
                    Thank you — we&apos;ve noted your request for <strong className="font-medium text-charcoal">{form.treatment}</strong> on{" "}
                    <strong className="font-medium text-charcoal">{form.date}</strong> at{" "}
                    <strong className="font-medium text-charcoal">{form.time}</strong>. We&apos;ll be in touch shortly to confirm.
                  </p>
                  <p className="mt-4 rounded-xl bg-blush/60 px-5 py-3 text-sm text-sage-deep">
                    Please note: this demo form sends an appointment <em>request</em> — it does not confirm a booking.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(empty);
                      setStatus("idle");
                    }}
                    className="mt-7 rounded-full bg-charcoal px-8 py-3.5 text-sm font-semibold tracking-[0.14em] text-ivory uppercase transition hover:bg-sage-deep"
                  >
                    Make Another Request
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate aria-describedby="booking-note">
                  <h3 className="font-display text-[1.9rem] font-semibold text-charcoal">Request Your Appointment</h3>
                  <p id="booking-note" className="mt-2 text-sm font-light text-cocoa">
                    This form submits an appointment <strong className="font-medium">request</strong> — it does not confirm a booking. We&apos;ll reply to confirm.
                  </p>

                  {status === "error" && Object.keys(errors).length > 0 && (
                    <p className="mt-5 rounded-xl bg-red-50 px-5 py-3.5 text-sm text-red-700" role="alert">
                      Please fix the highlighted fields and try again.
                    </p>
                  )}

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className={labelCls}>Full Name *</label>
                      <input id="bk-name" name="name" autoComplete="name" placeholder="e.g. Emily Carter" value={form.name} onChange={set("name")} className={inputCls(errors.name)} aria-invalid={!!errors.name} />
                      <FieldError msg={errors.name} />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className={labelCls}>Phone Number *</label>
                      <input id="bk-phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" value={form.phone} onChange={set("phone")} className={inputCls(errors.phone)} aria-invalid={!!errors.phone} />
                      <FieldError msg={errors.phone} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-email" className={labelCls}>Email Address *</label>
                      <input id="bk-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} className={inputCls(errors.email)} aria-invalid={!!errors.email} />
                      <FieldError msg={errors.email} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-treatment" className={labelCls}>Select Treatment *</label>
                      <select id="bk-treatment" name="treatment" value={form.treatment} onChange={set("treatment")} className={inputCls(errors.treatment)} aria-invalid={!!errors.treatment}>
                        <option value="">Choose your ritual…</option>
                        {treatments.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <FieldError msg={errors.treatment} />
                    </div>
                    <div>
                      <label htmlFor="bk-date" className={labelCls}>Preferred Date *</label>
                      <input id="bk-date" name="date" type="date" min={today} value={form.date} onChange={set("date")} className={inputCls(errors.date)} aria-invalid={!!errors.date} />
                      <FieldError msg={errors.date} />
                    </div>
                    <div>
                      <label htmlFor="bk-time" className={labelCls}>Preferred Time *</label>
                      <select id="bk-time" name="time" value={form.time} onChange={set("time")} className={inputCls(errors.time)} aria-invalid={!!errors.time}>
                        <option value="">Select a time…</option>
                        {times.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <FieldError msg={errors.time} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-message" className={labelCls}>Additional Message</label>
                      <textarea id="bk-message" name="message" rows={4} placeholder="Anything we should know? Skin concerns, occasion, gift… (optional)" value={form.message} onChange={set("message")} className={`${inputCls()} resize-none`} />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4.5 text-sm font-semibold tracking-[0.16em] text-white uppercase shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-[#a8874a] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Sending your request…</>
                    ) : (
                      <><Send className="h-4 w-4 transition-transform group-hover:translate-x-1" /> Request Appointment</>
                    )}
                  </button>
                  <p className="mt-4 text-center text-xs font-light text-cocoa">
                    Demo form — no data leaves your browser. Structured for future booking-service integration.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const hours = [
    ["Monday — Friday", "10:00 AM – 8:00 PM"],
    ["Saturday", "10:00 AM – 7:00 PM"],
    ["Sunday", "11:00 AM – 6:00 PM"],
  ];
  return (
    <section id="contact" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Visit Us</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-medium text-charcoal sm:text-5xl">
              Find Your <span className="italic text-sage-deep">Way to Glow</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  { icon: MapPin, label: "Our Florida Home", lines: ["1248 Palm Serenity Avenue", "Suite 12, Coral Bay, FL 33140"], badge: "Demo address" },
                  { icon: Phone, label: "Call or Text", lines: ["(555) 014-2862", "Mon–Sat from 10 AM"], badge: "Demo number" },
                  { icon: Mail, label: "Write to Us", lines: ["hello@glowspa.demo", "We reply within a day"], badge: "Demo email" },
                  { icon: Clock, label: "Opening Hours", lines: hours.map(([d, h]) => `${d}: ${h}`), badge: null },
                ].map((c) => (
                  <div key={c.label} className="rounded-[1.5rem] bg-white p-6 shadow-[0_14px_40px_rgba(46,43,39,0.07)] ring-1 ring-charcoal/5 transition hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(46,43,39,0.12)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-sage-deep">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">{c.label}</h3>
                    {c.lines.map((l) => (
                      <p key={l} className="mt-1 text-sm font-light text-cocoa">{l}</p>
                    ))}
                    {c.badge && (
                      <span className="mt-3 inline-block rounded-full bg-blush/70 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-sage-deep uppercase">{c.badge}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 rounded-[1.5rem] bg-sage-dark p-7 text-ivory">
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-semibold">Follow the glow</h3>
                  <p className="mt-1 font-light text-ivory/75">Spa moments, offers and quiet inspiration — @glowspa.florida</p>
                </div>
                <div className="flex gap-3">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Glow Spa on Instagram (demo link)" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:scale-110 hover:bg-gold">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Glow Spa on Facebook (demo link)" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:scale-110 hover:bg-gold">
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[1.8rem] shadow-[0_24px_60px_rgba(46,43,39,0.14)] ring-1 ring-charcoal/5">
              <iframe
                title="Map placeholder — Coral Bay, Florida (demo location)"
                src="https://www.google.com/maps?q=Coral+Gables,+FL&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-6 pt-16">
                <p className="font-display text-xl text-white italic">Glow Spa — Coral Bay, Florida</p>
                <p className="text-xs tracking-[0.2em] text-white/70 uppercase">Demo map · replace with your studio address</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [newsError, setNewsError] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsError("Please enter a valid email.");
      return;
    }
    setNewsError("");
    setSubscribed(true);
  };

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs leading-relaxed font-light text-ivory/70">
            A Florida sanctuary where beauty meets serenity. Personalized facials, massage and
            rituals — crafted slowly, just for you.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram (demo link)" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-gold hover:bg-gold">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook (demo link)" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-gold hover:bg-gold">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold tracking-[0.24em] text-champagne uppercase">Explore</h3>
          <ul className="mt-5 space-y-3 font-light text-ivory/75">
            {[
              ["Home", "#home"], ["About Us", "#about"], ["Services", "#services"],
              ["Experience", "#experience"], ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Book Appointment", "#booking"],
            ].map(([l, h]) => (
              <li key={h}><a href={h} className="transition hover:text-champagne">{l}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services footer">
          <h3 className="text-sm font-semibold tracking-[0.24em] text-champagne uppercase">Services</h3>
          <ul className="mt-5 space-y-3 font-light text-ivory/75">
            {services.map((s) => (
              <li key={s.id}><a href="#services" className="transition hover:text-champagne">{s.title}</a></li>
            ))}
            <li><a href="#packages" className="transition hover:text-champagne">Special Packages</a></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.24em] text-champagne uppercase">The Glow Letter</h3>
          <p className="mt-5 font-light text-ivory/70">
            Occasional notes on skincare, seasonal rituals and members-only offers. No noise — just glow.
          </p>
          {subscribed ? (
            <p className="mt-5 flex items-center gap-2 rounded-2xl bg-white/8 px-5 py-4 text-champagne" role="status">
              <CheckCircle2 className="h-5 w-5 shrink-0" /> You&apos;re on the list — welcome to Glow.
            </p>
          ) : (
            <form onSubmit={subscribe} noValidate className="mt-5">
              <div className="flex overflow-hidden rounded-full border border-white/20 bg-white/5 focus-within:border-gold">
                <label htmlFor="newsletter-email" className="sr-only">Email for newsletter</label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setNewsError(""); }}
                  className="w-full bg-transparent px-5 py-3.5 font-light text-ivory outline-none placeholder:text-ivory/40"
                />
                <button type="submit" aria-label="Subscribe" className="flex shrink-0 items-center gap-2 bg-gold px-5 text-sm font-semibold tracking-wide text-white uppercase transition hover:bg-champagne hover:text-charcoal">
                  Join
                </button>
              </div>
              {newsError && <p className="mt-2 text-sm text-red-300" role="alert">{newsError}</p>}
            </form>
          )}
          <p className="mt-6 flex items-start gap-2 text-sm font-light text-ivory/60">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
            1248 Palm Serenity Ave, Coral Bay, FL <span className="text-ivory/40">(demo address)</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-light text-ivory/60">
            <Phone className="h-4 w-4 text-champagne" /> (555) 014-2862 <span className="text-ivory/40">(demo)</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm font-light text-ivory/55 sm:px-8">
          <p>© {new Date().getFullYear()} Glow Spa. All rights reserved. Demo website — contact details are fictional.</p>
          <p className="font-display italic">Where Beauty Meets Serenity.</p>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#home"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-gold p-3.5 text-white shadow-xl shadow-black/30 transition hover:-translate-y-1 hover:bg-[#a8874a]"
          >
            <ArrowUp className="h-6 w-6" />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}
