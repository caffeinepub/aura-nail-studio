import {
  ChevronDown,
  Gift,
  Heart,
  Instagram,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── WhatsApp SVG Icon ────────────────────────────────────────────────────────
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="WhatsApp"
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// ─── Scroll Reveal Wrapper ───────────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = "",
}: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-xs border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          data-ocid="nav.link"
          className="flex flex-col leading-tight"
        >
          <span className="font-serif text-xl text-gold tracking-[0.18em] uppercase">
            Aura
          </span>
          <span className="font-sans text-[9px] tracking-[0.32em] text-warm-gray uppercase">
            Nail Studio
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-ocid="nav.link"
              className="font-sans text-sm text-warm-gray hover:text-gold transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="https://wa.me/919042107488"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.primary_button"
            className="font-sans text-sm px-5 py-2 rounded-full bg-gold-btn text-white hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-gold"
          >
            Reserve Your Slot
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          <span
            className={`block h-0.5 w-5 bg-foreground transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-foreground transition-all ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-foreground transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 pb-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-ocid="nav.link"
              className="font-sans text-sm text-warm-gray py-1"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/919042107488"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.primary_button"
            className="font-sans text-sm px-5 py-2.5 rounded-full bg-gold-btn text-white text-center"
            onClick={() => setMenuOpen(false)}
          >
            Reserve Your Slot
          </a>
        </div>
      )}
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-blush flex items-center pt-16"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left */}
        <div className="flex flex-col gap-6">
          <FadeUp delay={0.1}>
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-gold font-sans font-medium">
              <Sparkles size={12} />
              Premium Nail Artistry
            </span>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-charcoal">
              Luxury Nail
              <br />
              <em className="not-italic text-gold">Experience</em>
            </h1>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="font-sans text-base text-warm-gray leading-relaxed max-w-md">
              Expert nail artistry in Coimbatore. Premium products, flawless
              results — crafted just for you.
            </p>
          </FadeUp>

          <FadeUp delay={0.4}>
            <a
              href="https://wa.me/919042107488"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.primary_button"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gold-btn text-white font-sans text-sm font-medium hover:opacity-90 hover:-translate-y-1 transition-all duration-200 shadow-gold w-fit"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Reserve Your Slot
            </a>
          </FadeUp>

          <FadeUp delay={0.5}>
            <div className="flex items-center gap-2 mt-2">
              {STAR_KEYS.map((k) => (
                <Star key={k} size={13} className="fill-gold text-gold" />
              ))}
              <span className="font-sans text-xs text-warm-gray ml-1">
                Loved by 200+ clients in Coimbatore
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Right - Image */}
        <FadeUp delay={0.15} className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/assets/generated/hero-nails.dim_900x600.jpg"
              alt="Luxury nail art by Aura Nail Studio"
              className="w-full h-[480px] lg:h-[540px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-4 py-3 shadow-gold flex items-center gap-2">
            <Heart size={14} className="text-gold fill-gold" />
            <span className="font-sans text-xs text-charcoal font-medium">
              By Appointment Only
            </span>
          </div>
        </FadeUp>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={20} className="text-gold" />
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
const SERVICE_CATEGORIES = [
  {
    id: "extensions",
    title: "Extensions",
    note: "All include nail prep, extension application, and basic color",
    items: [
      { name: "Hand Spa Session", price: "₹599" },
      { name: "Acrylic Extensions", price: "Starting from ₹1699" },
      { name: "SoftGel Extensions", price: "Starting from ₹1199" },
      { name: "Hardgel Extensions", price: "Starting from ₹1499" },
      { name: "Polygel Extensions", price: "Starting from ₹1299" },
    ],
  },
  {
    id: "nail-art",
    title: "Nail Art Add-ons",
    note: "",
    items: [
      { name: "Minimal Art", price: "Starting from ₹199" },
      { name: "French Tips", price: "Starting from ₹149" },
      { name: "Chrome / Cat Eye", price: "Starting from ₹399" },
      { name: "3D Art", price: "Starting from ₹499" },
    ],
  },
  {
    id: "gel-polish",
    title: "Gel Polish",
    note: "",
    items: [
      { name: "Hands", price: "Starting from ₹599" },
      { name: "Feet", price: "Starting from ₹499" },
    ],
  },
  {
    id: "removal",
    title: "Removal Services",
    note: "",
    items: [
      { name: "Extension Removal", price: "₹799" },
      { name: "Gel Removal", price: "₹499" },
    ],
  },
];

function Services() {
  return (
    <section id="services" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold mb-3">
              What We Offer
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
              Our Services
            </h2>
            <p className="font-sans text-warm-gray text-base">
              Curated treatments for the modern woman
            </p>
            <div className="mt-4 w-12 h-0.5 bg-gold mx-auto" />
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {SERVICE_CATEGORIES.map((cat, ci) => (
            <FadeUp key={cat.id} delay={0.07 * ci}>
              <div
                data-ocid={`services.item.${ci + 1}`}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-gold transition-all duration-300"
              >
                {/* Category Header */}
                <div className="bg-blush px-6 py-4 border-b border-border">
                  <h3 className="font-serif text-xl text-charcoal">
                    {cat.title}
                  </h3>
                  {cat.note && (
                    <p className="font-sans text-xs text-warm-gray mt-1 italic">
                      {cat.note}
                    </p>
                  )}
                </div>
                {/* Items */}
                <div className="px-6 py-4 flex flex-col gap-3">
                  {cat.items.map((item, ii) => (
                    <div
                      key={`${cat.id}-${ii}`}
                      className="flex items-center justify-between gap-4 py-2 border-b border-border/50 last:border-0"
                    >
                      <span className="font-sans text-sm text-charcoal">
                        {item.name}
                      </span>
                      <span className="font-sans text-sm text-gold font-medium whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <div className="mt-8 flex flex-col items-center gap-1.5">
            <p className="font-sans text-xs text-warm-gray text-center italic">
              * Final pricing may vary based on design and customisation
            </p>
            <p className="font-sans text-xs text-warm-gray text-center italic">
              * Travel charges applicable based on location
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Signature Services ───────────────────────────────────────────────────────
const SIGNATURE = [
  {
    id: "bridal",
    icon: <Heart size={22} className="text-gold" />,
    title: "Bridal & Event Nails",
    desc: "Look flawless on your most important day. Customised nail art for weddings, engagements, and celebrations.",
  },
  {
    id: "seasonal",
    icon: <Leaf size={22} className="text-gold" />,
    title: "Seasonal / Trend Nail Designs",
    desc: "Embrace every season with curated nail art that captures the mood of the moment.",
  },
  {
    id: "bestie",
    icon: <Users size={22} className="text-gold" />,
    title: "Bestie Nail Sessions",
    desc: "Treat yourself and your bestie to a luxe nail day. Matching sets, shared moments, unforgettable memories.",
  },
  {
    id: "custom",
    icon: <Gift size={22} className="text-gold" />,
    title: "Custom Press-On Nails",
    desc: "Handcrafted, bespoke press-ons crafted to your exact specifications — with worldwide shipping.",
  },
];

function SignatureServices() {
  return (
    <section className="bg-blush-band py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold mb-3">
              Exclusively Crafted
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
              Signature Experiences
            </h2>
            <p className="font-sans text-warm-gray text-base">
              Exclusively crafted for your special moments
            </p>
            <div className="mt-4 w-12 h-0.5 bg-gold mx-auto" />
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SIGNATURE.map((s, i) => (
            <FadeUp key={s.id} delay={0.08 * i}>
              <div
                data-ocid={`signature.item.${i + 1}`}
                className="bg-card rounded-xl p-6 flex flex-col gap-4 hover:-translate-y-1 hover:shadow-gold transition-all duration-300 border border-border"
              >
                <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center">
                  {s.icon}
                </div>
                <div className="w-8 h-0.5 bg-gold" />
                <h3 className="font-serif text-base text-charcoal leading-snug">
                  {s.title}
                </h3>
                <p className="font-sans text-sm text-warm-gray leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
const GALLERY_IMAGES = [
  {
    id: "g1",
    src: "/assets/generated/gallery-1.dim_600x400.jpg",
    alt: "Pastel pink ombre nails",
  },
  {
    id: "g2",
    src: "/assets/generated/gallery-2.dim_600x400.jpg",
    alt: "French tip nails",
  },
  {
    id: "g3",
    src: "/assets/generated/gallery-3.dim_600x400.jpg",
    alt: "Chrome mirror nails",
  },
  {
    id: "g4",
    src: "/assets/generated/gallery-4.dim_600x400.jpg",
    alt: "Bridal nail art",
  },
  {
    id: "g5",
    src: "/assets/generated/gallery-5.dim_600x400.jpg",
    alt: "Cat eye gel nails",
  },
  {
    id: "g6",
    src: "/assets/generated/gallery-6.dim_600x400.jpg",
    alt: "Autumn nail art",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold mb-3">
              Our Work
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
              The Aura Gallery
            </h2>
            <p className="font-sans text-warm-gray text-base">
              Every set tells a story
            </p>
            <div className="mt-4 w-12 h-0.5 bg-gold mx-auto" />
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <FadeUp key={img.id} delay={0.06 * i}>
              <div
                data-ocid={`gallery.item.${i + 1}`}
                className="relative overflow-hidden rounded-xl group cursor-pointer aspect-[3/2]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/15 transition-all duration-500" />
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="bg-blush py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <FadeUp>
          <div className="flex flex-col gap-6">
            <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold">
              Our Story
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              About Aura
              <br />
              Nail Studio
            </h2>
            <div className="w-12 h-0.5 bg-gold" />
            <p className="font-sans text-warm-gray text-base leading-relaxed">
              Aura Nail Studio is founded by{" "}
              <span className="text-charcoal font-medium">M. Shri Sowmiya</span>
              , a passionate 20-year-old nail artist who loves creating elegant
              and customised nail designs. The brand focuses on delivering a
              premium and personalised nail experience with attention to detail
              and quality products.
            </p>
            <p className="font-sans text-warm-gray text-base leading-relaxed">
              Every appointment is a curated experience designed around you —
              your style, your schedule, your comfort.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="font-sans text-xs px-4 py-2 rounded-full border border-gold text-gold tracking-wider uppercase">
                By Appointment Only
              </span>
              <span className="font-sans text-xs px-4 py-2 rounded-full border border-gold text-gold tracking-wider uppercase">
                Limited Slots Available
              </span>
              <span className="font-sans text-xs px-4 py-2 rounded-full border border-gold/60 bg-gold/10 text-gold tracking-wider uppercase">
                Studio Opening Soon — Within 6 Months
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <MapPin size={14} className="text-gold" />
              <span className="font-sans text-sm text-warm-gray">
                Serving Coimbatore &amp; Nearby Areas
              </span>
            </div>
          </div>
        </FadeUp>

        {/* Right - Decorative */}
        <FadeUp delay={0.15}>
          <div className="relative flex items-center justify-center">
            <div className="w-72 h-72 rounded-full bg-white/60 flex items-center justify-center border border-gold/20">
              <div className="w-52 h-52 rounded-full bg-white flex items-center justify-center border border-gold/30 shadow-gold">
                <div className="text-center px-4">
                  <p className="font-serif text-2xl text-gold font-bold">
                    M. Shri Sowmiya
                  </p>
                  <p className="font-sans text-xs text-warm-gray tracking-wider uppercase mt-2">
                    Founder & Nail Artist
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-8 w-2 h-2 rounded-full bg-gold/40" />
            <div className="absolute bottom-10 left-6 w-3 h-3 rounded-full bg-gold/20" />
            <div className="absolute top-16 left-4 w-1.5 h-1.5 rounded-full bg-gold/30" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Booking Section ──────────────────────────────────────────────────────────
function Booking() {
  return (
    <section id="booking" className="bg-white py-24 px-6">
      <div className="max-w-xl mx-auto text-center">
        <FadeUp>
          <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold mb-4">
            Reserve Your Slot
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
            Book Your
            <br />
            Appointment
          </h2>
          <p className="font-sans text-warm-gray text-base mb-8">
            Limited slots available. Reserve yours now.
          </p>

          <a
            href="https://wa.me/919042107488"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="booking.primary_button"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gold-btn text-white font-sans text-base font-medium hover:opacity-90 hover:-translate-y-1 transition-all duration-200 shadow-gold"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Reserve Your Slot
          </a>

          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-gold" />
              <span className="font-sans text-sm text-charcoal">
                +91 90421 07488
              </span>
            </div>
            <p className="font-sans text-xs text-warm-gray">
              We&apos;ll get back to you within a few hours
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="bg-blush py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <FadeUp>
          <div className="text-center mb-12">
            <p className="font-sans text-xs tracking-[0.22em] uppercase text-gold mb-3">
              Say Hello
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
              Get In Touch
            </h2>
            <div className="mt-4 w-12 h-0.5 bg-gold mx-auto" />
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FadeUp delay={0.1}>
            <a
              href="https://www.instagram.com/aura_.nails__"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.link"
              className="group flex items-center gap-5 bg-white rounded-2xl px-6 py-5 border border-border hover:border-gold hover:shadow-gold transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                <Instagram size={20} className="text-gold" />
              </div>
              <div>
                <p className="font-sans text-xs text-warm-gray tracking-wider uppercase mb-0.5">
                  Instagram
                </p>
                <p className="font-serif text-base text-charcoal group-hover:text-gold transition-colors">
                  @aura_.nails__
                </p>
              </div>
            </a>
          </FadeUp>

          <FadeUp delay={0.15}>
            <a
              href="https://wa.me/919042107488"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.primary_button"
              className="group flex items-center gap-5 bg-white rounded-2xl px-6 py-5 border border-border hover:border-gold hover:shadow-gold transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors">
                <WhatsAppIcon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="font-sans text-xs text-warm-gray tracking-wider uppercase mb-0.5">
                  WhatsApp
                </p>
                <p className="font-serif text-base text-charcoal group-hover:text-gold transition-colors">
                  +91 90421 07488
                </p>
              </div>
            </a>
          </FadeUp>
        </div>

        <FadeUp delay={0.2}>
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-2">
              <MapPin size={14} className="text-gold" />
              <span className="font-sans text-sm text-warm-gray">
                Coimbatore &amp; Nearby Areas
              </span>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-charcoal px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div>
              <p className="font-serif text-2xl text-gold tracking-[0.18em] uppercase">
                Aura
              </p>
              <p className="font-sans text-[9px] tracking-[0.32em] text-white/40 uppercase">
                Nail Studio
              </p>
            </div>
            <p className="font-sans text-xs text-white/50 leading-relaxed mt-1">
              Luxury Nail Artistry, In Coimbatore
            </p>
            <div className="flex items-center gap-2 mt-2">
              <MapPin size={12} className="text-gold/70" />
              <span className="font-sans text-xs text-white/50">
                Coimbatore &amp; Nearby Areas
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold/80 mb-1">
              Quick Links
            </p>
            {["Home", "Services", "Gallery", "About", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                data-ocid="footer.link"
                className="font-sans text-sm text-white/50 hover:text-gold transition-colors"
              >
                {l}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold/80 mb-1">
              Connect
            </p>
            <a
              href="https://www.instagram.com/aura_.nails__"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.link"
              className="inline-flex items-center gap-2 font-sans text-sm text-white/50 hover:text-gold transition-colors"
            >
              <Instagram size={14} />
              @aura_.nails__
            </a>
            <a
              href="https://wa.me/919042107488"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.primary_button"
              className="inline-flex items-center gap-2 font-sans text-sm text-white/50 hover:text-gold transition-colors"
            >
              <Phone size={14} />
              +91 90421 07488
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/30">
            &copy; {year} Aura Nail Studio. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/30">
            Built with <Heart size={10} className="inline text-gold/60" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <SignatureServices />
        <Gallery />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
