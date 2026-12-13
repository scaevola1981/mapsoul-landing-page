import Link from "next/link";
import { ChevronRight } from "lucide-react";
import MoonPhases from "@/components/MoonPhases";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden px-5 pt-36 pb-16 md:px-8 md:pt-44 md:pb-20">
      {/* Rotating lunar ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="animate-orbit-slow pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] text-[#E8C684]/20 md:h-[480px] md:w-[480px]"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="300"
          cy="300"
          r="175"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle cx="300" cy="60" r="4" fill="#6FE3D0" />
        <circle cx="475" cy="300" r="3" fill="#E8C684" />
      </svg>

      <div className="relative mx-auto max-w-4xl text-center">
        <nav
          aria-label="Breadcrumb"
          className="animate-hero-1 mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#CDD9F0]"
        >
          <Link href="/" className="transition-colors hover:text-[#E8C684]">
            Acasă
          </Link>
          <ChevronRight size={13} aria-hidden="true" className="text-[#E8C684]" />
          <span className="font-semibold text-[#FBF5E8]">{breadcrumbLabel}</span>
        </nav>

        <div className="animate-hero-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C684]/35 bg-[#213B6E]/70 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-[#E8C684] uppercase">
            {eyebrow}
          </span>
        </div>

        <h1 className="animate-hero-2 mt-4 font-serif text-4xl font-semibold tracking-tight text-[#FBF5E8] sm:text-5xl md:text-6xl">
          {title}
        </h1>

        <p className="animate-hero-3 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#CDD9F0] md:text-lg">
          {description}
        </p>

        <MoonPhases className="animate-hero-3 mt-8" />
      </div>
    </section>
  );
}
