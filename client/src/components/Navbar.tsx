import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "../data";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/92 shadow-[0_10px_40px_rgba(46,43,39,0.10)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/45 via-black/20 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Logo variant={solid ? "dark" : "light"} compact={scrolled} />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative py-2 text-[0.82rem] font-medium tracking-[0.14em] uppercase transition ${
                solid ? "text-charcoal hover:text-gold" : "text-ivory hover:text-champagne"
              }`}
            >
              {l.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#booking"
            className="group hidden items-center gap-2 rounded-full bg-gold px-6 py-3 text-[0.8rem] font-semibold tracking-[0.16em] text-white uppercase shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 hover:bg-[#a8874a] sm:inline-flex"
          >
            <CalendarHeart className="h-4 w-4 transition-transform group-hover:scale-110" />
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden ${
              solid
                ? "border-charcoal/15 text-charcoal hover:bg-blush"
                : "border-white/35 text-white hover:bg-white/15"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-charcoal/8 lg:hidden"
          >
            <div className="space-y-1 px-6 py-5">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 font-display text-2xl text-charcoal transition hover:bg-blush"
                >
                  {l.label}
                  <span className="text-sm text-gold">→</span>
                </motion.a>
              ))}
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-semibold tracking-[0.16em] text-white uppercase"
              >
                <CalendarHeart className="h-4 w-4" /> Book Your Experience
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
