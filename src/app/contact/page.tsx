import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Facebook,
  Mail,
  MessageCircle,
  Video,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/Reveal";
import Tilt3D from "@/components/Tilt3D";
import { SESSION_PREP_ITEMS } from "@/data/content";
import { SITE, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Programare",
  description:
    "Programează o ședință de astrologie integrativă cu Marilena (SoulChart) pe WhatsApp sau email. Află ce date să pregătești înainte de întâlnire.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Programare & Dialog"
        title="Contact & Programare"
        description="Alege canalul cel mai comod pentru tine. Răspund personal fiecărui mesaj și stabilim împreună data, ora și tipul de ședință potrivit."
        breadcrumbLabel="Contact"
      />

      {/* Contact Channels */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* WhatsApp (Primary) */}
            <Reveal delayMs={0} className="h-full">
              <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                <article className="celestial-card flex h-full flex-col justify-between rounded-3xl border-[#E8C684]/45 p-7 md:p-8">
                  <div className="depth-z-1">
                    <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6FE3D0]/30 bg-[#6FE3D0]/15 text-[#6FE3D0] shadow-lg">
                      <MessageCircle size={22} aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#6FE3D0] uppercase">
                      Cel mai rapid
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                      WhatsApp
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CDD9F0]">
                      Scrie-mi direct pe WhatsApp pentru a verifica
                      disponibilitatea și a programa ședința ta.
                    </p>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="depth-z-2 btn-3d-gold btn-sheen group mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                  >
                    Deschide WhatsApp
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Tilt3D>
            </Reveal>

            {/* Email */}
            <Reveal delayMs={90} className="h-full">
              <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                <article className="celestial-card flex h-full flex-col justify-between rounded-3xl p-7 md:p-8">
                  <div className="depth-z-1">
                    <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8C684]/30 bg-[#254378]/75 text-[#E8C684] shadow-lg">
                      <Mail size={22} aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#E8C684] uppercase">
                      Mesaj detaliat
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                      Email
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CDD9F0]">
                      Poți trimite întrebările tale sau datele de naștere direct
                      pe email.
                    </p>
                  </div>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="depth-z-2 mt-6 inline-flex items-center justify-center rounded-full border border-[#E8C684]/35 bg-[#213B6E]/60 px-5 py-3 text-sm font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]/75"
                  >
                    {SITE.contact.email}
                  </a>
                </article>
              </Tilt3D>
            </Reveal>

            {/* Facebook */}
            <Reveal delayMs={180} className="h-full">
              <Tilt3D maxTilt={8} className="h-full rounded-3xl">
                <article className="celestial-card flex h-full flex-col justify-between rounded-3xl p-7 md:p-8">
                  <div className="depth-z-1">
                    <span className="depth-z-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A796F8]/35 bg-[#254378]/75 text-[#A796F8] shadow-lg">
                      <Facebook size={22} aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#A796F8] uppercase">
                      Comunitate
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                      Facebook
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CDD9F0]">
                      Urmărește pagina SoulChart pentru reflecții astrologice și
                      noutăți despre tranzitele lunii.
                    </p>
                  </div>
                  <a
                    href={SITE.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="depth-z-2 mt-6 inline-flex items-center justify-center rounded-full border border-[#E8C684]/35 bg-[#213B6E]/60 px-5 py-3 text-sm font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]/75"
                  >
                    Vizitează pagina Facebook
                  </a>
                </article>
              </Tilt3D>
            </Reveal>
          </div>

          {/* Session Preparation Guide */}
          <Reveal delayMs={80}>
            <div className="celestial-card filigree-frame mt-14 rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#6FE3D0] uppercase">
                    Înainte de întâlnire
                  </span>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl">
                    Ce date să pregătești pentru ședință
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#CDD9F0] md:text-base">
                    Pentru o interpretare cât mai precisă a hărții tale natale,
                    avem nevoie de câteva detalii simple pe care mi le poți
                    trimite odată cu programarea.
                  </p>

                  <div className="mt-6 space-y-2.5 text-sm text-[#FBF5E8]">
                    <p className="flex items-center gap-2.5 font-medium">
                      <Clock
                        size={16}
                        className="text-[#E8C684]"
                        aria-hidden="true"
                      />
                      Durată ședință: {SITE.contact.sessionDuration}
                    </p>
                    <p className="flex items-center gap-2.5 font-medium">
                      <Video
                        size={16}
                        className="text-[#6FE3D0]"
                        aria-hidden="true"
                      />
                      Desfășurare: {SITE.contact.sessionFormat}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  {SESSION_PREP_ITEMS.map((item) => (
                    <Tilt3D
                      key={item.title}
                      maxTilt={8}
                      className="h-full rounded-2xl"
                    >
                      <div className="celestial-card h-full rounded-2xl p-5">
                        <div className="depth-z-2 flex items-center gap-2.5">
                          <CheckCircle2
                            size={18}
                            className="shrink-0 text-[#6FE3D0]"
                            aria-hidden="true"
                          />
                          <h3 className="font-serif text-xl font-semibold text-[#FBF5E8]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="depth-z-1 mt-2 text-sm leading-relaxed text-[#CDD9F0]">
                          {item.detail}
                        </p>
                      </div>
                    </Tilt3D>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="contact-faq-heading"
        className="px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
              Întrebări frecvente
            </span>
            <h2
              id="contact-faq-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl"
            >
              Răspunsuri rapide
            </h2>
          </div>
          <FaqList />
        </div>
      </section>
    </main>
  );
}
