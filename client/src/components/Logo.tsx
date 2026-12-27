export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Glow Spa lotus logo">
      <path d="M32 9 C37.5 17.5 37.5 27 32 35 C26.5 27 26.5 17.5 32 9 Z" fill="#C6A15B" />
      <path d="M11 24 C21.5 25 29 30.5 32 38.5 C22.5 38.5 13.5 33 11 24 Z" fill="currentColor" opacity="0.92" />
      <path d="M53 24 C42.5 25 35 30.5 32 38.5 C41.5 38.5 50.5 33 53 24 Z" fill="currentColor" opacity="0.92" />
      <path d="M9 41.5 C19.5 54 44.5 54 55 41.5 C45.5 47.5 18.5 47.5 9 41.5 Z" fill="currentColor" />
      <path d="M51 3 l1.5 3.7 L56.5 8.5 l-4 1.8 L51 14.5 l-1.5-4.2 -4-1.8 4-1.8 Z" fill="#C6A15B" />
      <circle cx="14" cy="10" r="1.6" fill="#C6A15B" opacity="0.8" />
    </svg>
  );
}

export default function Logo({
  variant = "dark",
  compact = false,
}: {
  variant?: "light" | "dark";
  compact?: boolean;
}) {
  const main = variant === "light" ? "text-ivory" : "text-charcoal";
  const sub = variant === "light" ? "text-champagne" : "text-sage-deep";
  return (
    <a href="#home" className="group inline-flex items-center gap-3" aria-label="Glow Spa — home">
      <span className={variant === "light" ? "text-ivory transition group-hover:text-champagne" : "text-sage-deep transition group-hover:text-gold"}>
        <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      </span>
      <span className="leading-none">
        <span className={`font-display text-[1.65rem] font-semibold tracking-wide ${main}`}>
          Glow <span className="text-gold text-[1.05rem] font-medium tracking-[0.32em] align-middle">SPA</span>
        </span>
        {!compact && (
          <span className={`mt-1 block text-[0.58rem] font-medium tracking-[0.34em] uppercase ${sub}`}>
            Beauty · Wellness · Florida
          </span>
        )}
      </span>
    </a>
  );
}
