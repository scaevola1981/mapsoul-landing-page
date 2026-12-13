import Link from "next/link";
import { ArrowRight, Facebook, Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import Reveal from "@/components/Reveal";
import MoonPhases from "@/components/MoonPhases";
import Tilt3D from "@/components/Tilt3D";
import { SITE, getWhatsAppUrl } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="relative px-5 pt-16 pb-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Final conversion banner with filigree frame */}
        <Reveal>
          <Tilt3D maxTilt={5} className="mb-14 rounded-3xl">
            <div className="celestial-card filigree-frame flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center md:flex-row md:p-11 md:text-left">
              <div className="depth-z-1 max-w-xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#6FE3D0] uppercase">
                  Pregătit(ă) pentru claritate?
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FBF5E8] sm:text-4xl">
                  Hai să descifrăm harta sufletului tău
                </h2>
                <p className="mt-2 text-sm text-[#CDD9F0] sm:text-base">
                  Ședințe personalizate de {SITE.contact.sessionDuration},{" "}
                  {SITE.contact.sessionFormat.toLowerCase()}.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="depth-z-2 btn-3d-gold btn-sheen group inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold md:text-base"
              >
                Programează pe WhatsApp
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Tilt3D>
        </Reveal>

        <MoonPhases className="mb-12" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Link href="/" aria-label={`${SITE.brand} – Acasă`}>
              <BrandLogo size="lg" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#CDD9F0]">
              Hărțile astrologice sunt instrumente pentru a ajunge la tine, cu
              claritate, empatie și iubire.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-serif text-xl font-semibold text-[#E8C684]">
              Pagini
            </h3>
            <nav
              aria-label="Navigare subsol"
              className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#CDD9F0]"
            >
              {SITE.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#E8C684]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-serif text-xl font-semibold text-[#E8C684]">
              Conectare
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={`mailto:${SITE.contact.email}`}
                aria-label="Trimite un email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C684]/30 bg-[#213B6E]/70 text-[#E8C684] transition-all hover:border-[#E8C684] hover:bg-[#E8C684] hover:text-[#132342]"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
              <a
                href={SITE.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vizitează pagina de Facebook SoulChart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C684]/30 bg-[#213B6E]/70 text-[#E8C684] transition-all hover:border-[#E8C684] hover:bg-[#E8C684] hover:text-[#132342]"
              >
                <Facebook size={18} aria-hidden="true" />
              </a>
            </div>
            <a
              href={`mailto:${SITE.contact.email}`}
              className="mt-3 text-sm text-[#CDD9F0] transition-colors hover:text-[#E8C684]"
            >
              {SITE.contact.email}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E8C684]/15 pt-6 text-center text-xs text-[#CDD9F0]/75">
          <p>
            &copy; {currentYear} {SITE.brand} – {SITE.tagline}. Toate drepturile
            rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
