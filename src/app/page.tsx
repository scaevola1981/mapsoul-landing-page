import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Compass,
  Map,
  MessageCircle,
  Moon,
  Quote,
  Sparkles,
  Sun,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import MoonPhases from "@/components/MoonPhases";
import Tilt3D from "@/components/Tilt3D";
import { SITE, getWhatsAppUrl } from "@/data/site";
import {
  HERO_QUESTIONS,
  JUNG_QUOTE,
  METHOD_STEPS,
  SERVICES,
  TESTIMONIALS,
  type MethodStep,
  type ServiceItem,
} from "@/data/content";

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  sparkles: Sparkles,
  compass: Compass,
  calendar: Calendar,
  sun: Sun,
};

const METHOD_ICONS: Record<MethodStep["iconName"], React.ElementType> = {
  message: MessageCircle,
  map: Map,
  compass: Compass,
};

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <main className="flex flex-col">
      {/* ─── HERO: Royal Sapphire Sky, Aurora Glow & Crescent Moon Portal ─── */}
      <section
        id="hero"
        className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
      >

        {/* Slowly rotating gold celestial orbits */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          className="animate-orbit-slow pointer-events-none absolute -top-28 -right-32 h-[540px] w-[540px] text-[#E8C684]/22 md:h-[740px] md:w-[740px]"
          fill="none"
        >
          <circle cx="400" cy="400" r="340" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="400"
            cy="400"
            r="260"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle cx="400" cy="400" r="180" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="400" cy="60" r="4.5" fill="#6FE3D0" />
          <circle cx="660" cy="400" r="3.5" fill="#E8C684" />
          <circle cx="220" cy="400" r="3" fill="#A796F8" />
        </svg>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <div className="animate-hero-1 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C684]/35 bg-[#213B6E]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#E8C684] uppercase">
                <Sparkles size={13} aria-hidden="true" />
                Înțelegere · Claritate · Direcție
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6FE3D0]/30 bg-[#6FE3D0]/12 px-3.5 py-1.5 text-xs font-semibold text-[#6FE3D0]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#6FE3D0]"
                />
                Online & Față în Față
              </span>
            </div>

            <h1 className="animate-hero-2 mt-6 font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-[#FBF5E8] sm:text-6xl lg:text-7xl">
              Hărți pentru{" "}
              <span className="bg-gradient-to-r from-[#FBF5E8] via-[#E8C684] to-[#6FE3D0] bg-clip-text text-transparent italic">
                Sufletul Tău
              </span>
            </h1>

            <p className="animate-hero-2 mt-6 max-w-xl text-base leading-relaxed text-[#CDD9F0] md:text-lg">
              Există momente în care ai nevoie de o busolă interioară care să îți
              arate drumul cu claritate, blândețe și sens.
            </p>

            <ul className="animate-hero-3 mt-6 space-y-2.5 text-left">
              {HERO_QUESTIONS.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-3 font-serif text-lg font-medium text-[#FBF5E8] italic md:text-xl"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6FE3D0] shadow-[0_0_8px_#6FE3D0]"
                  />
                  <span>{q}</span>
                </li>
              ))}
            </ul>

            <p className="animate-hero-3 mt-6 max-w-xl text-base leading-relaxed text-[#CDD9F0] md:text-lg">
              Astrologia integrativă aduce lumină asupra acestor întrebări,
              oferind perspective profunde prin interpretarea{" "}
              <strong className="font-semibold text-[#FBF5E8]">
                hărții tale unice
              </strong>
              .
            </p>

            <div className="animate-hero-3 mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-gold btn-sheen group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide md:text-base"
              >
                Programează pe WhatsApp
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/servicii"
                className="inline-flex items-center justify-center rounded-full border border-[#E8C684]/40 bg-[#213B6E]/70 px-7 py-3.5 text-sm font-semibold text-[#FBF5E8] transition-all hover:border-[#E8C684] hover:bg-[#2C4E8F]/80 md:text-base"
              >
                Explorează serviciile
              </Link>
            </div>
          </div>

          {/* Right 3D Arched Moon Portal Portrait + Armillary Sphere */}
          <div className="animate-hero-4 mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md">
            <div className="armillary-stage relative pt-8">
              {/* 3D Tilted Armillary Sphere Rings orbiting in perspective */}
              <div
                aria-hidden="true"
                className="armillary-ring-1 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[440px] sm:w-[440px]"
              />
              <div
                aria-hidden="true"
                className="armillary-ring-2 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[385px] sm:w-[385px]"
              />

              {/* 3D Shaded Floating Lunar & Aurora Spheres */}
              <div
                aria-hidden="true"
                className="moon-sphere-3d animate-gentle-float pointer-events-none absolute -top-1 -right-2 z-20 h-14 w-14 rounded-full sm:h-16 sm:w-16"
              />
              <div
                aria-hidden="true"
                className="aurora-sphere-3d animate-gentle-float pointer-events-none absolute bottom-24 -left-4 z-20 h-9 w-9 rounded-full"
                style={{ animationDelay: "1.6s" }}
              />

              <Tilt3D maxTilt={8}>
                {/* Outer double filigree arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-t-[200px] rounded-b-[32px] border border-[#E8C684]/35"
                />
                <div className="celestial-card group relative overflow-hidden rounded-t-[190px] rounded-b-[28px] p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[180px] rounded-b-[20px] bg-[#1E3765]">
                    <Image
                      src="/foto-client/foto-client1.png"
                      alt={`${SITE.brand} — ${SITE.author.name}, ${SITE.author.role}`}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 768px) 90vw, 420px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#16294F]/80 to-transparent" />
                  </div>
                </div>

                {/* 3D Forward-Popping Identity Plaque */}
                <div className="depth-z-3 celestial-card relative mx-auto -mt-8 w-[88%] rounded-2xl px-5 py-4 text-center">
                  <p className="font-serif text-2xl font-semibold text-[#FBF5E8]">
                    {SITE.author.name}
                  </p>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8C684] uppercase">
                    {SITE.author.role}
                  </p>
                </div>
              </Tilt3D>
            </div>

            <div className="mt-5 space-y-2 px-3 text-center">
              <p className="text-sm leading-relaxed text-[#CDD9F0]">
                {SITE.author.bio}
              </p>
              <p className="font-serif text-base text-[#E8C684] italic">
                &ldquo;{SITE.author.motto}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── JUNG QUOTE (Filigree Sapphire Medallion) ─── */}
      <section
        aria-label="Citat despre astrologia integrativă"
        className="px-5 py-10 md:px-8 md:py-14"
      >
        <Reveal>
          <div className="mx-auto max-w-4xl">
            <Tilt3D maxTilt={6} className="rounded-3xl">
              <figure className="celestial-card filigree-frame rounded-3xl px-7 py-10 text-center sm:px-12 sm:py-12">
                <MoonPhases className="depth-z-2 mb-6" />
                <blockquote className="depth-z-1 font-serif text-2xl leading-relaxed text-[#FBF5E8] italic sm:text-3xl">
                  &ldquo;{JUNG_QUOTE.text}&rdquo;
                </blockquote>
                <figcaption className="depth-z-1 mt-5 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#E8C684] uppercase">
                    {JUNG_QUOTE.author}
                  </span>
                  <span className="text-[#E8C684]/50">·</span>
                  <span className="text-xs text-[#CDD9F0]">{JUNG_QUOTE.role}</span>
                </figcaption>
              </figure>
            </Tilt3D>
          </div>
        </Reveal>
      </section>

      {/* ─── SERVICES PREVIEW ─── */}
      <section
        aria-labelledby="home-servicii-heading"
        className="px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8C684]" />
                  Sisteme de Cunoaștere
                </span>
                <h2
                  id="home-servicii-heading"
                  className="mt-3 font-serif text-4xl font-semibold text-[#FBF5E8] sm:text-5xl"
                >
                  Hărți ale Sufletului
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#CDD9F0] md:text-lg">
                  Alege analiza potrivită etapei în care te afli acum.
                </p>
              </div>
              <Link
                href="/servicii"
                className="group inline-flex items-center gap-2 rounded-full border border-[#E8C684]/35 bg-[#213B6E]/60 px-5 py-2.5 text-sm font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:text-[#E8C684]"
              >
                Toate serviciile & detalii
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <Reveal key={service.id} delayMs={idx * 85} className="h-full">
                  <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                    <Link
                      href={`/servicii#${service.id}`}
                      className="celestial-card group flex h-full flex-col overflow-hidden rounded-3xl"
                    >
                      <div className="p-3 pb-0">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[110px] rounded-b-2xl border border-[#E8C684]/25 bg-[#1B3362]">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16294F]/75 via-transparent to-transparent" />
                          <span className="depth-z-2 absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8C684]/40 bg-[#16294F]/92 text-[#E8C684] shadow-lg">
                            <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      <div className="depth-z-1 flex flex-1 flex-col p-6">
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6FE3D0] uppercase">
                          {service.subtitle}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                          {service.title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#CDD9F0]">
                          {service.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E8C684] uppercase">
                          Detalii ședință
                          <ArrowUpRight
                            size={14}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </Tilt3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── METHOD STEPS ─── */}
      <section
        aria-labelledby="home-metoda-heading"
        className="relative px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8C684]" />
                Cum Lucrăm Împreună
              </span>
              <h2
                id="home-metoda-heading"
                className="mt-3 font-serif text-4xl font-semibold text-[#FBF5E8] sm:text-5xl"
              >
                Metoda Mea
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#CDD9F0] md:text-lg">
                Trei pași clari și calzi spre înțelegere de sine, echilibru și
                direcție.
              </p>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {METHOD_STEPS.map((step, i) => {
              const Icon = METHOD_ICONS[step.iconName];
              return (
                <Reveal key={step.number} delayMs={i * 110} className="h-full">
                  <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                    <li className="celestial-card group relative flex h-full flex-col rounded-3xl p-8">
                      <div className="depth-z-2 mb-6 flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8C684]/35 bg-[#254378]/80 text-[#E8C684] shadow-lg">
                          <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <span className="font-serif text-4xl font-semibold text-[#E8C684]/55">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="depth-z-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                        {step.title}
                      </h3>
                      <p className="depth-z-1 mt-3 text-sm leading-relaxed text-[#CDD9F0] md:text-base">
                        {step.description}
                      </p>
                    </li>
                  </Tilt3D>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ─── MULTIPAGE DISCOVERY CARDS (Despre + Zodii + Atlas) ─── */}
      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal delayMs={0} className="h-full">
            <Tilt3D maxTilt={8} className="h-full rounded-3xl">
              <Link
                href="/despre"
                className="celestial-card filigree-frame group flex h-full flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8C684]/30 bg-[#254378]/75 text-[#E8C684] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <BadgeCheck size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="depth-z-1 mt-6 text-xs font-semibold tracking-[0.2em] text-[#6FE3D0] uppercase">
                    Formare & Filosofie
                  </p>
                  <h2 className="depth-z-1 mt-2 font-serif text-3xl font-semibold text-[#FBF5E8]">
                    Despre Marilena & Certificări
                  </h2>
                  <p className="depth-z-1 mt-3 text-sm leading-relaxed text-[#CDD9F0]">
                    Descoperă cele 6 certificări în astrologie, îmbinarea cu
                    studiul psihologiei și principiile etice din spatele fiecărei
                    ședințe.
                  </p>
                </div>
                <span className="depth-z-2 mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#E8C684]">
                  Vezi povestea și certificările
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Tilt3D>
          </Reveal>

          <Reveal delayMs={90} className="h-full">
            <Tilt3D maxTilt={8} className="h-full rounded-3xl">
              <Link
                href="/zodii"
                className="celestial-card filigree-frame group flex h-full flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8C684]/35 bg-[#254378]/75 text-[#E8C684] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Moon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="depth-z-1 mt-6 text-xs font-semibold tracking-[0.2em] text-[#6FE3D0] uppercase">
                    Galerie 3D
                  </p>
                  <h2 className="depth-z-1 mt-2 font-serif text-3xl font-semibold text-[#FBF5E8]">
                    Oglinzile Zodiacului
                  </h2>
                  <p className="depth-z-1 mt-3 text-sm leading-relaxed text-[#CDD9F0]">
                    Alege oglinda zodiei tale din galeria celor 12 arhetipuri și
                    descoperă-i lumina interioară și lecția evolutivă.
                  </p>
                </div>
                <span className="depth-z-2 mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#E8C684]">
                  Deschide Oglinzile Zodiacului
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Tilt3D>
          </Reveal>

          <Reveal delayMs={180} className="h-full">
            <Tilt3D maxTilt={8} className="h-full rounded-3xl">
              <Link
                href="/atlas"
                className="celestial-card filigree-frame group flex h-full flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6FE3D0]/30 bg-[#254378]/75 text-[#6FE3D0] shadow-lg transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
                    <Sun size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="depth-z-1 mt-6 text-xs font-semibold tracking-[0.2em] text-[#6FE3D0] uppercase">
                    Ghid Interactiv
                  </p>
                  <h2 className="depth-z-1 mt-2 font-serif text-3xl font-semibold text-[#FBF5E8]">
                    Atlasul Planetar (10 Arhetipuri)
                  </h2>
                  <p className="depth-z-1 mt-3 text-sm leading-relaxed text-[#CDD9F0]">
                    Explorează simbolismul psihologic al fiecărei planete — de la
                    Soare, Lună și Mercur până la Jupiter, Saturn și Pluto.
                  </p>
                </div>
                <span className="depth-z-2 mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#E8C684]">
                  Explorează Atlasul Planetar
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section
        aria-labelledby="home-test-heading"
        className="relative px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8C684]" />
                Feedback Autentic
              </span>
              <h2
                id="home-test-heading"
                className="mt-3 font-serif text-4xl font-semibold text-[#FBF5E8] sm:text-5xl"
              >
                Experiențe reale, în cuvintele lor
              </h2>
            </div>
          </Reveal>

          <div className="flex flex-wrap justify-center gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={idx * 80}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                  <figure className="celestial-card flex h-full flex-col rounded-3xl p-7">
                    <Quote
                      size={22}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="depth-z-2 mb-4 text-[#E8C684]"
                    />
                    <blockquote className="depth-z-1 flex-1 text-sm leading-relaxed text-[#FBF5E8] md:text-[15px]">
                      &ldquo;{item.text}&rdquo;
                    </blockquote>
                    <figcaption className="depth-z-1 mt-6 border-t border-[#E8C684]/20 pt-4">
                      <p className="text-sm font-semibold text-[#E8C684]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#CDD9F0]">{item.city}</p>
                    </figcaption>
                  </figure>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
