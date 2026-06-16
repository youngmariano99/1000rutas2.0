import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Heart,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Send,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import heroVideo from "@/assets/video/hero-clouds.mp4.asset.json";
import cancun from "@/assets/destinations/cancun.jpg";
import santorini from "@/assets/destinations/santorini.jpg";
import paris from "@/assets/destinations/paris.jpg";
import kyoto from "@/assets/destinations/kyoto.jpg";
import machu from "@/assets/destinations/machu.jpg";
import rome from "@/assets/destinations/rome.jpg";
import nyc from "@/assets/destinations/nyc.jpg";
import bali from "@/assets/destinations/bali.jpg";
import disney from "@/assets/destinations/disney.jpg";
import m1 from "@/assets/memories/m1.jpg";
import m2 from "@/assets/memories/m2.jpg";
import m3 from "@/assets/memories/m3.jpg";
import m4 from "@/assets/memories/m4.jpg";
import m5 from "@/assets/memories/m5.jpg";
import m6 from "@/assets/memories/m6.jpg";
import m7 from "@/assets/memories/m7.jpg";
import m8 from "@/assets/memories/m8.jpg";
import s1 from "@/assets/stories/s1.jpg";
import s2 from "@/assets/stories/s2.jpg";
import s3 from "@/assets/stories/s3.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "1000 Rutas Viajes — Tu próximo viaje empieza hoy" },
      {
        name: "description",
        content:
          "Diseñamos experiencias de viaje únicas: viajes grupales, escapadas, playas, Europa y más. Atención personalizada, financiación flexible y +10 años creando recuerdos.",
      },
      { property: "og:title", content: "1000 Rutas Viajes — Tu próximo viaje empieza hoy" },
      {
        property: "og:description",
        content:
          "Experiencias de viaje diseñadas a medida. Inspirate, descubrí destinos y empezá tu próxima aventura.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Home,
});

/* ---------------- DATA ---------------- */

const destinations = [
  { img: cancun, name: "Cancún", country: "México", days: "7 noches", from: "USD 1.290", tag: "Caribe" },
  { img: santorini, name: "Santorini", country: "Grecia", days: "8 noches", from: "USD 2.190", tag: "Islas" },
  { img: paris, name: "París", country: "Francia", days: "6 noches", from: "USD 1.890", tag: "Europa" },
  { img: rome, name: "Roma", country: "Italia", days: "7 noches", from: "USD 1.790", tag: "Europa" },
  { img: kyoto, name: "Kioto", country: "Japón", days: "10 noches", from: "USD 3.450", tag: "Asia" },
  { img: machu, name: "Machu Picchu", country: "Perú", days: "5 noches", from: "USD 1.120", tag: "Cultural" },
  { img: nyc, name: "Nueva York", country: "Estados Unidos", days: "6 noches", from: "USD 1.690", tag: "Ciudad" },
  { img: bali, name: "Bali", country: "Indonesia", days: "9 noches", from: "USD 2.480", tag: "Tropical" },
  { img: disney, name: "Disney Orlando", country: "Estados Unidos", days: "7 noches", from: "USD 1.990", tag: "Familia" },
];

const groupTrips = [
  {
    img: santorini,
    name: "Grecia & Islas Cícladas",
    date: "12 — 22 Septiembre",
    spots: "4 lugares disponibles",
    from: "USD 2.450",
  },
  {
    img: kyoto,
    name: "Japón Esencial",
    date: "05 — 18 Octubre",
    spots: "2 lugares disponibles",
    from: "USD 3.890",
  },
  {
    img: machu,
    name: "Perú Místico",
    date: "20 — 27 Noviembre",
    spots: "6 lugares disponibles",
    from: "USD 1.490",
  },
];

const memoriesRow1 = [m1, m2, m3, m4, m5, m6, m7, m8];
const memoriesRow2 = [m6, m3, m8, m5, m2, m7, m1, m4];

const categories = [
  { label: "Playas", img: cancun },
  { label: "Europa", img: paris },
  { label: "Escapadas", img: rome },
  { label: "Disney", img: disney },
  { label: "Grupales", img: machu },
  { label: "Asia", img: kyoto },
];

const stories = [
  {
    img: s2,
    name: "Lucía & Martín",
    trip: "Luna de miel en París",
    quote:
      "Pensábamos que organizar una luna de miel iba a ser estresante. 1000 Rutas se ocupó de cada detalle. Volvimos enamorados — del viaje y del servicio.",
  },
  {
    img: s3,
    name: "Familia Rodríguez",
    trip: "Caribe en familia",
    quote:
      "Viajar con los chicos no fue una preocupación. Nos diseñaron un itinerario perfecto y sintieron que estábamos acompañados todo el tiempo.",
  },
  {
    img: s1,
    name: "Carolina",
    trip: "Viaje grupal a Perú",
    quote:
      "Me sumé sola a un viaje grupal y conocí a personas increíbles. Hoy somos amigas. Esa es la magia que genera 1000 Rutas.",
  },
];

const faqs = [
  {
    q: "¿Cómo es el proceso para reservar un viaje?",
    a: "Nos contás tu viaje ideal por WhatsApp, formulario o teléfono. Diseñamos una propuesta a medida en 24-48hs, ajustamos detalles juntos y nos ocupamos de toda la operatoria.",
  },
  {
    q: "¿Trabajan con planes de financiación?",
    a: "Sí. Ofrecemos financiación en pesos, dólares y con la mayoría de tarjetas de crédito, incluyendo cuotas sin interés en destinos seleccionados.",
  },
  {
    q: "¿Qué incluyen los viajes grupales?",
    a: "Vuelos, alojamiento, traslados, excursiones principales, coordinador acompañando todo el viaje y un grupo curado de viajeros con intereses afines.",
  },
  {
    q: "¿Puedo viajar solo/a en un grupo?",
    a: "¡Por supuesto! Muchos de nuestros viajeros se suman individualmente. Coordinamos habitaciones compartidas o single según prefieras.",
  },
  {
    q: "¿Qué pasa si tengo un imprevisto durante el viaje?",
    a: "Tenés acompañamiento 24/7 desde el momento que despegás hasta que volvés. Resolvemos cualquier eventualidad en tiempo real.",
  },
];

/* ---------------- HOOKS ---------------- */

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ---------------- PAGE ---------------- */

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <MemoriesMarquee />
      <FeaturedDestinations />
      
      <GroupTrips />
      <TrustMetrics />
      <WhyUs />
      <Stories />
      <Gallery />
      <Categories />
      <HowItWorks />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-wide flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <span
            className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${
              scrolled ? "bg-primary" : "bg-white/15 backdrop-blur"
            }`}
          >
            <Plane className="h-5 w-5 text-white -rotate-45" strokeWidth={2.4} />
          </span>
          <span
            className={`text-base font-bold tracking-tight ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            1000 Rutas
            <span className="ml-1 font-medium opacity-70">Viajes</span>
          </span>
        </a>

        <nav
          className={`hidden items-center gap-8 text-sm font-medium md:flex ${
            scrolled ? "text-ink" : "text-white/90"
          }`}
        >
          <a href="#destinos" className="hover:text-accent transition-colors">Destinos</a>
          <a href="#grupales" className="hover:text-accent transition-colors">Viajes grupales</a>
          <a href="#categorias" className="hover:text-accent transition-colors">Categorías</a>
          <a href="#nosotros" className="hover:text-accent transition-colors">Nosotros</a>
          <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
        </nav>

        <a href="#contacto" className="btn-primary-sm">
          Consultar viaje <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    const onVisible = () => document.visibilityState === "visible" && tryPlay();
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#070b14]">
      {/* Cinematic looping video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={hero}
        aria-hidden="true"
      >
        <source src={heroVideo.url} type="video/mp4" />
      </video>

      {/* Cinematic overlays — ~55% darkening + side vignette for legibility */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />
      {/* Subtle grain / depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-wide flex min-h-[100svh] flex-col justify-end pb-28 pt-40 md:pb-36">
        <div className="max-w-3xl">
          {/* Trust element — above H1 */}
          <div
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-sm text-white/90 backdrop-blur-md animate-reveal-up"
            style={{ animationDelay: "60ms" }}
          >
            <span className="flex items-center gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span className="font-semibold text-white">4.8 en Google</span>
            <span className="h-3 w-px bg-white/25" />
            <span className="text-white/75">+1.200 viajeros felices</span>
          </div>

          <h1
            className="headline-xl mt-7 text-white animate-reveal-up"
            style={{ animationDelay: "180ms" }}
          >
            Tu próximo viaje
            <br />
            <span className="italic font-normal text-white/90">empieza</span> hoy.
          </h1>

          <p
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl animate-reveal-up"
            style={{ animationDelay: "320ms" }}
          >
            Descubrí destinos que te van a marcar, momentos que vas a recordar
            para siempre y rincones del mundo que solo se viven una vez.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-reveal-up"
            style={{ animationDelay: "460ms" }}
          >
            <a href="#contacto" className="btn-primary">
              Consultar viaje <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#destinos"
              className="inline-flex h-14 items-center gap-2 rounded-[14px] border border-white/30 bg-white/5 px-7 text-base font-semibold text-white backdrop-blur transition hover:border-white/60 hover:bg-white/10"
            >
              Ver destinos
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom rail */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-wide flex flex-wrap items-end justify-between gap-6 pb-8 text-white/85">
          <div className="hidden items-center gap-3 text-sm md:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            12 viajeros despegaron esta semana
          </div>
          <div className="hidden flex-col items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70 md:flex">
            <span>Scroll</span>
            <div className="relative h-10 w-px overflow-hidden bg-white/20">
              <span className="absolute inset-x-0 top-0 h-3 animate-scroll-cue bg-accent" />
            </div>
          </div>
          <div className="text-sm text-white/70">
            Vuelos · Hoteles · Experiencias · Asistencia 24/7
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- MEMORIES MARQUEE ---------------- */

function MemoriesMarquee() {
  return (
    <section className="overflow-hidden border-y border-border bg-surface-alt py-14">
      <div className="container-wide mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Recuerdos reales</span>
          <h2 className="headline-md mt-3 max-w-xl">
            Cada día, alguien empieza el viaje que estuvo esperando.
          </h2>
        </div>
        <p className="max-w-xs text-sm text-ink-soft">
          Momentos auténticos compartidos por viajeros que confiaron en nosotros.
        </p>
      </div>

      <Marquee images={memoriesRow1} direction="left" />
      <div className="h-4" />
      <Marquee images={memoriesRow2} direction="right" />
    </section>
  );
}

function Marquee({ images, direction }: { images: string[]; direction: "left" | "right" }) {
  const loop = [...images, ...images];
  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`flex w-max gap-4 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {loop.map((src, i) => (
          <div
            key={i}
            className="relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl md:h-56 md:w-96"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- FEATURED DESTINATIONS ---------------- */

function FeaturedDestinations() {
  return (
    <section id="destinos" className="py-24 md:py-32">
      <div className="container-app">
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div>
            <span className="eyebrow">Destinos destacados</span>
            <h2 className="headline-lg mt-4 max-w-2xl">
              Elegí dónde empieza tu próxima historia.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-ink-soft">
            Una selección curada de los destinos que más enamoraron a nuestros viajeros
            en los últimos meses.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.name} {...d} delay={i * 60} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#contacto" className="btn-secondary">
            Ver todos los destinos <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function DestinationCard({
  img, name, country, days, from, tag, delay,
}: { img: string; name: string; country: string; days: string; from: string; tag: string; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`group relative overflow-hidden rounded-[20px] border border-border bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] ${
        inView ? "animate-reveal-up" : "opacity-0"
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={img}
          alt={`${name}, ${country}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {tag}
        </span>
        <button
          aria-label="Guardar"
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-ink backdrop-blur transition hover:bg-white"
        >
          <Heart className="h-4 w-4" />
        </button>
        <div className="absolute inset-x-5 bottom-5 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/80">
                {country}
              </div>
              <h3 className="mt-1 text-2xl font-bold tracking-tight">{name}</h3>
            </div>
            <div className="text-right">
              <div className="text-[11px] uppercase tracking-wider text-white/75">Desde</div>
              <div className="text-lg font-bold">{from}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-2 text-sm text-ink-soft">
          <Clock className="h-4 w-4" /> {days}
        </div>
        <a
          href="#contacto"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:text-accent"
        >
          Consultar <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}



/* ---------------- GROUP TRIPS ---------------- */

function GroupTrips() {
  return (
    <section
      id="grupales"
      className="relative overflow-hidden bg-[#0b1220] py-24 text-white md:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />

      <div className="container-app relative">
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <span className="eyebrow text-accent">Viajes grupales</span>
            <h2 className="headline-lg mt-4 max-w-2xl text-white">
              Viajá acompañado. Volvé con amigos.
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/70">
            Salidas con grupos pequeños, coordinador a bordo e itinerarios cuidados al detalle.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {groupTrips.map((g) => (
            <article
              key={g.name}
              className="group overflow-hidden rounded-[20px] bg-white/[0.04] ring-1 ring-white/10 transition hover:bg-white/[0.07] hover:ring-white/25"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={g.img}
                  alt={g.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  {g.spots}
                </div>
              </div>
              <div className="p-6">
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                  {g.date}
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{g.name}</h3>
                <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-5">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/60">Desde</div>
                    <div className="text-xl font-bold">{g.from}</div>
                  </div>
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-accent hover:text-white"
                  >
                    Reservar lugar <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRUST METRICS ---------------- */

function TrustMetrics() {
  const items = [
    { value: "+1.200", label: "Viajeros felices" },
    { value: "+80", label: "Destinos en el mundo" },
    { value: "+10", label: "Años creando experiencias" },
    { value: "4.8★", label: "De satisfacción promedio" },
  ];
  return (
    <section className="border-y border-border bg-white py-20">
      <div className="container-app grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-6">
        {items.map((it) => (
          <Metric key={it.label} {...it} />
        ))}
      </div>
    </section>
  );
}
function Metric({ value, label }: { value: string; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="text-center md:text-left">
      <div
        className={`text-5xl font-bold tracking-tight text-ink md:text-6xl ${
          inView ? "animate-reveal-up" : "opacity-0"
        }`}
      >
        {value}
      </div>
      <div className="mt-3 text-sm font-medium text-ink-soft">{label}</div>
    </div>
  );
}

/* ---------------- WHY US ---------------- */

function WhyUs() {
  const items = [
    {
      title: "Atención personalizada",
      desc: "Un asesor real te acompaña en cada paso, antes, durante y después del viaje.",
    },
    {
      title: "Viajes grupales organizados",
      desc: "Salidas con grupos pequeños y coordinador especializado a bordo.",
    },
    {
      title: "Financiación flexible",
      desc: "Planes en pesos, dólares y cuotas sin interés en destinos seleccionados.",
    },
    {
      title: "Acompañamiento integral",
      desc: "Soporte 24/7 desde que despegás hasta que volvés a casa.",
    },
  ];
  return (
    <section id="nosotros" className="py-24 md:py-32">
      <div className="container-app">
        <div className="max-w-2xl">
          <span className="eyebrow">Por qué elegirnos</span>
          <h2 className="headline-lg mt-4">
            Una agencia que se siente como un amigo viajero.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="group rounded-[20px] border border-border p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_48px_-20px_rgba(15,98,254,0.25)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                <span className="text-sm font-bold">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- STORIES ---------------- */

function Stories() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % stories.length), 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-surface-alt py-24 md:py-32">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Historias reales</span>
          <h2 className="headline-lg mt-4">Lo que vivieron, lo cuentan ellos.</h2>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)]">
          {stories.map((s, i) => (
            <div
              key={s.name}
              className={`grid transition-opacity duration-700 md:grid-cols-2 ${
                i === idx ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"
              }`}
            >
              <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[520px]">
                <img src={s.img} alt={s.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:hidden" />
              </div>
              <div className="flex flex-col justify-between p-8 md:p-14">
                <div>
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-accent" />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-2xl font-medium leading-snug tracking-tight text-ink md:text-3xl">
                    "{s.quote}"
                  </blockquote>
                </div>
                <div className="mt-10 flex items-end justify-between">
                  <div>
                    <div className="font-semibold text-ink">{s.name}</div>
                    <div className="text-sm text-ink-soft">{s.trip}</div>
                  </div>
                  <div className="flex gap-1.5">
                    {stories.map((_, k) => (
                      <button
                        key={k}
                        onClick={() => setIdx(k)}
                        aria-label={`Historia ${k + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          k === idx ? "w-8 bg-ink" : "w-2.5 bg-ink/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */

function Gallery() {
  // balanced 4x2 grid w/ varied heights; no gaps
  const items = [
    { src: m2, h: "row-span-2", alt: "Atardecer en la playa" },
    { src: santorini, h: "", alt: "Santorini" },
    { src: m5, h: "", alt: "Pareja viajando" },
    { src: bali, h: "row-span-2", alt: "Bali" },
    { src: m6, h: "", alt: "Globos en Capadocia" },
    { src: paris, h: "", alt: "París" },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Inspiración visual</span>
          <h2 className="headline-lg mt-4">
            Mirá el mundo a través de quienes ya lo recorrieron.
          </h2>
        </div>
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {items.map((it, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl ${it.h}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CATEGORIES ---------------- */

function Categories() {
  const [active, setActive] = useState(0);
  return (
    <section id="categorias" className="relative overflow-hidden bg-[#0b1220] py-24 text-white md:py-32">
      {categories.map((c, i) => (
        <img
          key={c.label}
          src={c.img}
          alt=""
          aria-hidden
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === active ? "opacity-30" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/85 to-transparent" />

      <div className="container-app relative">
        <div className="max-w-2xl">
          <span className="eyebrow text-accent">Categorías</span>
          <h2 className="headline-lg mt-4 text-white">
            Decinos cómo querés viajar.
          </h2>
          <p className="mt-5 max-w-md text-base text-white/70">
            Pasá el mouse y explorá cada estilo de viaje. Cada categoría tiene su propio universo.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {categories.map((c, i) => (
            <li key={c.label}>
              <a
                href="#contacto"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center justify-between py-6 transition-all duration-300 hover:pl-4 md:py-8"
              >
                <span
                  className={`text-3xl font-bold tracking-tight transition-colors md:text-5xl ${
                    i === active ? "text-white" : "text-white/55"
                  }`}
                >
                  {c.label}
                </span>
                <ArrowUpRight
                  className={`h-6 w-6 transition-all md:h-8 md:w-8 ${
                    i === active ? "text-accent translate-x-0" : "text-white/40 -translate-x-2"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */

function HowItWorks() {
  const steps = [
    { t: "Nos contás tu viaje ideal", d: "Por WhatsApp, formulario o teléfono. Sin compromiso." },
    { t: "Diseñamos la propuesta", d: "Itinerario a medida en 24-48hs con todo detalle." },
    { t: "Gestionamos reservas", d: "Vuelos, hoteles, traslados y excursiones. Nos ocupamos." },
    { t: "Disfrutás la experiencia", d: "Vos viajás. Nosotros, en caso de cualquier cosa, ahí estamos." },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="container-app">
        <div className="max-w-2xl">
          <span className="eyebrow">Cómo trabajamos</span>
          <h2 className="headline-lg mt-4">Cuatro pasos. Cero estrés.</h2>
        </div>
        <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.t} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-lg font-bold text-white">
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent md:block" />
                )}
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-surface-alt py-24 md:py-32">
      <div className="container-app grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <div>
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="headline-lg mt-4">¿Tenés dudas? Las despejamos.</h2>
          <p className="mt-6 text-base text-ink-soft">
            Y si no encontrás lo que buscás, escribinos por WhatsApp y te respondemos enseguida.
          </p>
          <a href="#contacto" className="btn-primary mt-8">
            <MessageCircle className="h-5 w-5" /> Hablar por WhatsApp
          </a>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-semibold tracking-tight text-ink">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ink transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="text-base leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#0b1220] py-24 text-white md:py-32"
    >
      {/* Atmospheric glows */}
      <div className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />

      <div className="container-app relative">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT — copy + quick contact */}
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Empecemos a viajar
            </span>
            <h2
              className="mt-5 font-display text-white"
              style={{
                fontSize: "clamp(36px, 4.8vw, 56px)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                fontWeight: 700,
              }}
            >
              Contanos a dónde querés ir.
              <br />
              <span className="text-white/85">
                Nosotros nos encargamos del resto.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-base text-white/70">
              Respondemos en menos de 24 hs. Sin compromiso, sin formularios eternos.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href="https://wa.me/5491100000000"
                className="group flex items-center gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-white/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366]">
                  <MessageCircle className="h-5 w-5 text-white" />
                </span>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-white/55">
                    WhatsApp directo
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    +54 9 11 0000-0000
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/60 transition group-hover:text-white" />
              </a>

              <a
                href="mailto:hola@1000rutas.com"
                className="group flex items-center gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-white/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary">
                  <Send className="h-5 w-5 text-white" />
                </span>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-white/55">
                    Email
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    hola@1000rutas.com
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/60 transition group-hover:text-white" />
              </a>
            </div>

            <div className="mt-8">
              <a
                aria-label="Instagram"
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/15 text-white/75 transition hover:text-white hover:ring-white/35"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT — form card */}
          <div className="rounded-[28px] bg-white p-8 text-ink shadow-2xl ring-1 ring-black/5 md:p-10">
            <h3
              className="font-display text-ink"
              style={{
                fontSize: "clamp(24px, 2.4vw, 30px)",
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                fontWeight: 700,
              }}
            >
              Consultá tu viaje
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              Te respondemos en menos de 24 hs.
            </p>

            <form
              className="mt-7 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert("¡Gracias! Te respondemos en menos de 24 hs.");
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre" id="name" placeholder="Tu nombre" />
                <Field label="Email" id="email" type="email" placeholder="tu@email.com" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="WhatsApp" id="phone" placeholder="+54 9..." />
                <Field label="Destino soñado" id="dest" placeholder="Ej: Grecia, Tailandia..." />
              </div>
              <div>
                <label
                  htmlFor="msg"
                  className="mb-2 block text-sm font-semibold text-ink"
                >
                  Contanos sobre tu viaje
                </label>
                <textarea
                  id="msg"
                  rows={4}
                  placeholder="Fechas tentativas, cantidad de viajeros, presupuesto..."
                  className="w-full resize-none rounded-2xl border border-border bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-accent text-base font-semibold text-white shadow-lg shadow-accent/25 transition hover:brightness-110"
              >
                Enviar consulta <Send className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-ink-soft">
                Sin spam. Tus datos están seguros con nosotros.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, type = "text", placeholder }: { label: string; id: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-base text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
      />
    </div>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-wide py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary">
                <Plane className="h-5 w-5 -rotate-45 text-white" strokeWidth={2.4} />
              </span>
              <span className="text-base font-bold tracking-tight">
                1000 Rutas <span className="font-medium text-ink-soft">Viajes</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              Diseñamos experiencias de viaje para que vos solo te ocupes de vivirlas.
              Agencia habilitada — Legajo EVT 00.000.
            </p>
          </div>
          <FooterCol title="Explorar" links={["Destinos", "Viajes grupales", "Escapadas", "Disney"]} />
          <FooterCol title="Agencia" links={["Nosotros", "Cómo trabajamos", "Opiniones", "Contacto"]} />
          <FooterCol title="Soporte" links={["WhatsApp", "Términos", "Privacidad", "Reclamos"]} />
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-sm text-ink-soft">
          <div>© {new Date().getFullYear()} 1000 Rutas Viajes. Todos los derechos reservados.</div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" /> +1.200 viajeros nos eligieron
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">{title}</div>
      <ul className="mt-5 space-y-3 text-sm text-ink-soft">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition hover:text-accent">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
