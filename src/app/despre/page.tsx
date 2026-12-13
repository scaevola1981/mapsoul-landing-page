import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Tilt3D from "@/components/Tilt3D";
import { CERTIFICATIONS, QUALITY_PILLARS } from "@/data/content";
import { SITE, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Despre Marilena & Certificări",
  description:
    "Cunoaște-o pe Marilena, astrolog acreditat și student la psihologie. Vezi certificările, formările și valorile SoulChart.",
  alternates: {
    canonical: "/despre",
  },
};

export default function DesprePage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Povestea & Formarea"
        title="Despre Marilena & SoulChart"
        description="Îmbin astrologia integrativă cu studiul psihologiei pentru a transforma simbolurile cerului în claritate blândă, practică și profund umană."
        breadcrumbLabel="Despre"
      />

      {/* Personal Story */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-sm lg:col-span-5">
            <Tilt3D maxTilt={8}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-t-[190px] rounded-b-[32px] border border-[#E8C684]/35"
                />
                <div className="celestial-card group relative overflow-hidden rounded-t-[180px] rounded-b-[28px] p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[170px] rounded-b-[20px] bg-[#1E3765]">
                    <Image
                      src="/foto-client/foto-client1.png"
                      alt={`${SITE.author.name} — ${SITE.author.role}`}
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </Tilt3D>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#6FE3D0]/30 bg-[#6FE3D0]/12 px-3.5 py-1.5 text-xs font-semibold text-[#6FE3D0]">
              <HeartHandshake size={14} aria-hidden="true" />
              {SITE.author.role}
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl">
              Astrologia ca spațiu sigur de autocunoaștere
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#CDD9F0]">
              <p>{SITE.author.bio}</p>
              <p>
                Cred cu tărie că o hartă astrologică nu este o sentință și nici
                o etichetă fixă. Este o oglindă simbolică a potențialului tău —
                a resurselor interioare, a nevoilor emoționale și a ritmurilor
                naturale prin care crești.
              </p>
              <p>
                Fiecare întâlnire are loc într-un ritm așezat, fără termeni
                complicați și fără fatalism, astfel încât să pleci cu răspunsuri
                limpezi și pași concreți pe care îi poți aplica imediat în viața
                ta.
              </p>
            </div>

            <blockquote className="mt-6 border-l-2 border-[#E8C684]/55 pl-4 font-serif text-xl text-[#E8C684] italic">
              &ldquo;{SITE.author.motto}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-gold btn-sheen group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Programează o ședință
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/servicii"
                className="inline-flex items-center rounded-full border border-[#E8C684]/35 bg-[#213B6E]/60 px-6 py-3 text-sm font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]/70"
              >
                Vezi serviciile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Gallery */}
      <section
        id="certificari"
        aria-labelledby="despre-cert-heading"
        className="px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
              Excelență Academică & Spirituală
            </span>
            <h2
              id="despre-cert-heading"
              className="mt-3 font-serif text-4xl font-semibold text-[#FBF5E8] sm:text-5xl"
            >
              Certificări & Formări
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CDD9F0]">
              Studiu continuu în școli acreditate de astrologie, completat de
              formarea universitară în psihologie.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delayMs={idx * 75} className="h-full">
                <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                  <article className="celestial-card group h-full overflow-hidden rounded-3xl p-3">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[90px] rounded-b-2xl border border-[#E8C684]/25 bg-[#1B3362]">
                      <Image
                        src={cert.image}
                        alt={`Certificare ${cert.title}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="depth-z-1 px-3 pt-4 pb-2">
                      <h3 className="font-serif text-xl font-semibold text-[#FBF5E8]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#E8C684]">
                        {cert.subtitle}
                      </p>
                    </div>
                  </article>
                </Tilt3D>
              </Reveal>
            ))}
          </div>

          {/* Quality Guarantee */}
          <Reveal delayMs={80}>
            <Tilt3D maxTilt={5} className="mt-16 rounded-3xl">
              <div className="celestial-card filigree-frame rounded-3xl p-8 md:p-12">
                <div className="depth-z-2 mb-10 flex flex-col items-center text-center">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8C684]/35 bg-[#254378]/70 text-[#E8C684] shadow-lg">
                    <BadgeCheck size={28} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-[#FBF5E8] md:text-4xl">
                    Garanția Calității
                  </h3>
                </div>

                <div className="depth-z-1 grid grid-cols-1 gap-8 md:grid-cols-3">
                  {QUALITY_PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="flex flex-col text-center md:text-left"
                    >
                      <h4 className="text-xs font-bold tracking-[0.2em] text-[#6FE3D0] uppercase">
                        {pillar.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CDD9F0]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="depth-z-1 mt-10 border-t border-[#E8C684]/20 pt-8 text-center font-serif text-lg text-[#E8C684] italic md:text-xl">
                  &ldquo;Cunoașterea fără metodă este rătăcire, iar metoda fără
                  suflet este ariditate.&rdquo;
                </p>
              </div>
            </Tilt3D>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
