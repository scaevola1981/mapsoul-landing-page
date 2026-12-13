"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { SITE, getWhatsAppUrl } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const whatsappUrl = getWhatsAppUrl();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 z-50 w-[min(94%,1240px)] -translate-x-1/2 rounded-full border transition-all duration-300 ${
          isScrolled
            ? "border-[#E8C684]/35 bg-[#16294f]/92 py-2.5 shadow-[0_14px_40px_-10px_rgba(12,24,52,0.65)]"
            : "border-[#E8C684]/22 bg-[#1a305c]/75 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-5 md:px-7">
          <Link
            href="/"
            aria-label={`${SITE.brand} – Acasă`}
            className="rounded-lg transition-opacity hover:opacity-90"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Navigare principală"
            className="hidden items-center gap-1 lg:flex"
          >
            {SITE.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "border border-[#E8C684]/35 bg-[#254378]/85 font-semibold text-[#FBF5E8] shadow-inner"
                      : "text-[#CDD9F0] hover:bg-[#254378]/50 hover:text-[#FBF5E8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-gold btn-sheen inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Programează pe WhatsApp
            </a>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C684]/30 bg-[#213B6E]/70 text-[#FBF5E8] transition-colors hover:bg-[#2C4E8F] lg:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#15274b]/96 px-6 pt-28 pb-10 lg:hidden"
        >
          <nav
            aria-label="Navigare mobilă"
            className="flex flex-col items-center gap-4"
          >
            {SITE.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-full px-6 py-2 font-serif text-3xl font-medium transition-colors ${
                    active
                      ? "border border-[#E8C684]/35 bg-[#254378]/70 text-[#E8C684]"
                      : "text-[#FBF5E8] hover:text-[#E8C684]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="btn-sheen flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#E8C684] to-[#D4A55B] px-6 py-3.5 text-base font-semibold text-[#132342] shadow-lg shadow-[#E8C684]/25"
            >
              Programează pe WhatsApp
            </a>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#E8C684] uppercase">
              {SITE.brand} · {SITE.tagline}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
