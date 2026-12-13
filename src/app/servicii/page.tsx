import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Compass,
  Sparkles,
  Sun,
  Video,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/Reveal";
import Tilt3D from "@/components/Tilt3D";
import { SERVICES, type ServiceItem } from "@/data/content";
import { SITE, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Servicii & Hărți ale Sufletului",
  description:
    "Descoperă ședințele de astrologie natală, karmică, previzională și revoluții solare cu SoulChart. Ședințe de 60–90 minute, online pe Zoom sau față în față.",
  alternates: {
    canonical: "/servicii",
  },
};

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  sparkles: Sparkles,
  compass: Compass,
  calendar: Calendar,
  sun: Sun,
};

export default function ServiciiPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Sisteme de Cunoaștere"
        title="Servicii & Hărți ale Sufletului"
        description="Fiecare ședință este o conversație caldă și personalizată de 60–90 minute, construită în jurul hărții tale și al întrebărilor reale pe care le porți acum."
        breadcrumbLabel="Servicii"
      />

      {/* Quick session format strip */}
      <section className="px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-6 text-sm text-[#CDD9F0] md:gap-12">
          <span className="inline-flex items-center gap-2 font-medium text-[#FBF5E8]">
            <Clock size={17} className="text-[#E8C684]" aria-hidden="true" />
            Durată: {SITE.contact.sessionDuration}
          </span>
          <span className="inline-flex items-center gap-2 font-medium text-[#FBF5E8]">
            <Video size={17} className="text-[#6FE3D0]" aria-hidden="true" />
            Format: {SITE.contact.sessionFormat}
          </span>
          <span className="inline-flex items-center gap-2 font-medium text-[#FBF5E8]">
            <Sparkles size={17} className="text-[#E8C684]" aria-hidden="true" />
            100% confidențial & empatic
          </span>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl space-y-12">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isReversed = idx % 2 === 1;
            const serviceWaUrl = getWhatsAppUrl(
              `Bună, aș dori să programez o ședință de ${service.title} (SoulChart).`
            );

            return (
              <Reveal key={service.id} delayMs={60}>
                <Tilt3D maxTilt={5} className="rounded-3xl">
                  <article
                    id={service.id}
                    className="celestial-card filigree-frame group scroll-mt-28 overflow-hidden rounded-3xl p-6 md:p-10"
                  >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Framed Visual */}
                    <div
                      className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[130px] rounded-b-2xl border border-[#E8C684]/30 bg-[#1B3362]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 92vw, 42vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16294F]/75 via-transparent to-transparent" />
                        <span className="depth-z-2 absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#E8C684]/35 bg-[#16294F]/92 px-3.5 py-1.5 text-xs font-semibold text-[#FBF5E8] shadow-lg">
                          <Icon
                            size={15}
                            className="text-[#E8C684]"
                            aria-hidden="true"
                          />
                          0{idx + 1} · {service.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`depth-z-1 lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}
                    >
                      <h2 className="font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-[#CDD9F0]">
                        {service.description}
                      </p>

                      <div className="mt-5 rounded-2xl border border-[#E8C684]/22 bg-[#213B6E]/55 p-4">
                        <p className="text-xs font-bold tracking-[0.16em] text-[#6FE3D0] uppercase">
                          Potrivită pentru tine dacă
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#FBF5E8]">
                          {service.idealFor}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#FBF5E8]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6FE3D0]/18 text-[#6FE3D0]">
                              <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <blockquote className="mt-6 border-l-2 border-[#E8C684]/55 pl-3.5 text-xs leading-relaxed text-[#CDD9F0] italic">
                        &ldquo;{service.quote}&rdquo; —{" "}
                        <span className="font-semibold text-[#E8C684] not-italic">
                          {service.author}
                        </span>
                      </blockquote>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                          href={serviceWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-3d-gold btn-sheen group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                        >
                          Programează {service.title}
                          <ArrowRight
                            size={15}
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                        <Link
                          href="/contact"
                          className="inline-flex items-center rounded-full border border-[#E8C684]/35 bg-[#213B6E]/50 px-5 py-3 text-sm font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]/65"
                        >
                          Cum mă pregătesc?
                        </Link>
                      </div>
                    </div>
                  </div>
                  </article>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section
        aria-labelledby="servicii-faq-heading"
        className="px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
              Clarificări
            </span>
            <h2
              id="servicii-faq-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl"
            >
              Întrebări frecvente despre ședințe
            </h2>
          </div>
          <FaqList />
        </div>
      </section>
    </main>
  );
}
