export const IMG = {
  heroFallback:
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1920&auto=format&fit=crop",
  aboutMain:
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1400&auto=format&fit=crop",
  aboutSecond:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop",
  experience:
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1920&auto=format&fit=crop",
  facial:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
  massage:
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1200&auto=format&fit=crop",
  body:
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
  skin:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
  nails:
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop",
  beauty:
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop",
};

export const VIDEO_URL =
  "https://videos.pexels.com/video-files/6180834/6180834-hd_1920_1080_25fps.mp4";

export type Service = {
  id: string;
  no: string;
  title: string;
  desc: string;
  price: number;
  duration: string;
  img: string;
  tag: string;
};

export const services: Service[] = [
  {
    id: "luxury-facials",
    no: "01",
    title: "Luxury Facials",
    desc: "Deep cleansing, hydration and rejuvenation — tailored to your skin type for an instant, lit-from-within glow.",
    price: 145,
    duration: "75 min",
    img: IMG.facial,
    tag: "Signature",
  },
  {
    id: "relaxing-massage",
    no: "02",
    title: "Relaxing Massage",
    desc: "Slow, therapeutic pressure melts tension from shoulders to soles. Choose Swedish calm or deep-tissue relief.",
    price: 120,
    duration: "60 min",
    img: IMG.massage,
    tag: "Most loved",
  },
  {
    id: "body-treatments",
    no: "03",
    title: "Body Treatments",
    desc: "Exfoliation, hydration and nourishing body rituals that leave skin silk-soft and deeply restored.",
    price: 160,
    duration: "90 min",
    img: IMG.body,
    tag: "Ritual",
  },
  {
    id: "skin-rejuvenation",
    no: "04",
    title: "Skin Rejuvenation",
    desc: "Professional, results-focused skincare for healthy-looking, radiant skin — with a plan made just for you.",
    price: 180,
    duration: "60 min",
    img: IMG.skin,
    tag: "Results",
  },
  {
    id: "manicure-pedicure",
    no: "05",
    title: "Manicure & Pedicure",
    desc: "Premium nail care with a relaxing hand and foot treatment, finished to a flawless, polished shine.",
    price: 85,
    duration: "75 min",
    img: IMG.nails,
    tag: "Essential",
  },
  {
    id: "beauty-enhancements",
    no: "06",
    title: "Beauty Enhancements",
    desc: "Personalized finishing touches — brows, glow prep and detail work that help you feel effortlessly confident.",
    price: 95,
    duration: "45 min",
    img: IMG.beauty,
    tag: "Finishing touch",
  },
];

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1400&auto=format&fit=crop",
    alt: "Serene spa treatment room with candles and soft light",
    caption: "The Treatment Suite",
    span: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop",
    alt: "Therapist performing a relaxing facial treatment",
    caption: "Signature Facial Ritual",
    span: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
    alt: "Woman relaxing during a body treatment with towels and orchids",
    caption: "Body Rituals",
    span: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1200&auto=format&fit=crop",
    alt: "Relaxing massage therapy in a calm spa setting",
    caption: "Massage Therapy",
    span: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop",
    alt: "Premium skincare products arranged on a spa vanity",
    caption: "Premium Skincare",
    span: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1200&auto=format&fit=crop",
    alt: "Elegant manicure with polished nails and soft styling",
    caption: "Nail Atelier",
    span: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop",
    alt: "Peaceful spa interior with warm towels and botanical details",
    caption: "The Glow Atmosphere",
    span: "md:col-span-2 aspect-[16/9]",
  },
  {
    src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop",
    alt: "Beauty professional styling hair in a bright salon suite",
    caption: "Beauty Enhancements",
    span: "aspect-[4/3]",
  },
];

export const packages = [
  {
    id: "glow-ritual",
    name: "The Glow Ritual",
    price: 229,
    duration: "2 hrs",
    blurb: "Our beloved signature reset — glow, hydration and deep calm in one sitting.",
    features: ["Signature Luxury Facial (75 min)", "Skin hydration treatment", "Relaxation scalp & shoulder massage", "Herbal tea & lounge time"],
    featured: false,
  },
  {
    id: "ultimate-escape",
    name: "The Ultimate Escape",
    price: 349,
    duration: "3.5 hrs",
    blurb: "The full Glow Spa journey. Arrive stressed, leave completely renewed.",
    features: [
      "Relaxing therapeutic massage (60 min)",
      "Luxury Facial with glow finish",
      "Premium body treatment & wrap",
      "Manicure polish finish",
      "Private relaxation suite access",
    ],
    featured: true,
  },
  {
    id: "self-care",
    name: "The Self-Care Package",
    price: 179,
    duration: "2 hrs",
    blurb: "Hands, feet and face — a polished, feel-good refresh made for busy weeks.",
    features: ["Premium manicure", "Spa pedicure", "Personalized beauty treatment", "Brow shaping finish"],
    featured: false,
  },
];

export type Review = { name: string; initials: string; role: string; stars: number; text: string; treatment: string };

export const reviews: Review[] = [
  {
    name: "Emily Carter",
    initials: "EC",
    role: "Client Review",
    stars: 5,
    treatment: "Luxury Facial",
    text: "I booked the signature facial after a long work trip and honestly felt like a new person walking out. My skin was hydrated and glowing for days, and the therapist explained every step without ever rushing me. The whole room smelled incredible.",
  },
  {
    name: "Sophia Bennett",
    initials: "SB",
    role: "Client Review",
    stars: 5,
    treatment: "Relaxing Massage",
    text: "The massage was exactly what my shoulders needed — firm where I carry stress, gentle everywhere else. Check-in was warm, the tea was lovely, and I never felt hurried. This is my new monthly reset.",
  },
  {
    name: "Olivia Martinez",
    initials: "OM",
    role: "Client Review",
    stars: 5,
    treatment: "Skin Rejuvenation",
    text: "After two rejuvenation sessions my skin looks calmer and much more even. They took photos at the start so we could actually track progress, which I appreciated. Very professional, very kind team.",
  },
  {
    name: "Jessica Wilson",
    initials: "JW",
    role: "Client Review",
    stars: 5,
    treatment: "The Ultimate Escape",
    text: "I treated myself to the Ultimate Escape for my birthday and it was worth every penny. Massage, facial, body wrap — three hours of pure calm. The private suite with candles is such a thoughtful touch.",
  },
  {
    name: "Ava Thompson",
    initials: "AT",
    role: "Client Review",
    stars: 5,
    treatment: "Manicure & Pedicure",
    text: "Best pedicure I've had in Florida, hands down. Immaculate, relaxing, and my polish lasted beautifully. You can tell they genuinely care about the details — everything from the towels to the foot soak.",
  },
  {
    name: "Madison Brooks",
    initials: "MB",
    role: "Client Review",
    stars: 5,
    treatment: "Body Treatment",
    text: "The body ritual left my skin unbelievably soft. Booking was easy, they confirmed within the hour, and the atmosphere is like walking into a boutique hotel spa. I've already gifted a package to my sister.",
  },
  {
    name: "Grace Liu",
    initials: "GL",
    role: "Client Review",
    stars: 5,
    treatment: "Luxury Facial",
    text: "Sensitive skin usually makes facials tricky for me, but they tailored everything and checked in throughout. No redness, just glow. The follow-up skincare advice was genuinely useful, not a sales pitch.",
  },
  {
    name: "Harper Quinn",
    initials: "HQ",
    role: "Client Review",
    stars: 5,
    treatment: "Relaxing Massage",
    text: "From the warm welcome to the quiet lounge at the end, everything felt considered. My massage therapist found knots I didn't know I had. I slept like a baby that night — booking again already.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
