"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import Tilt3D from "@/components/Tilt3D";
import {
  ZODIAC_ELEMENTS,
  ZODIAC_SIGNS,
  type ZodiacElement,
} from "@/data/content";
import { getWhatsAppUrl } from "@/data/site";

const ELEMENT_BADGE_STYLES: Record<ZodiacElement, string> = {
  Foc: "border-[#E8C684]/45 bg-[#E8C684]/15 text-[#E8C684]",
  Apă: "border-[#6FE3D0]/45 bg-[#6FE3D0]/15 text-[#6FE3D0]",
  Aer: "border-[#A796F8]/45 bg-[#A796F8]/15 text-[#C6BAFF]",
  Pământ: "border-[#FBF5E8]/35 bg-[#FBF5E8]/12 text-[#FBF5E8]",
};

export default function ZodiacMirrorsStage() {
  const [selectedId, setSelectedId] = useState<string>(ZODIAC_SIGNS[0].id);
  const [activeElement, setActiveElement] = useState<"Toate" | ZodiacElement>(
    "Toate"
  );

  const selectedIndex = Math.max(
    0,
    ZODIAC_SIGNS.findIndex((s) => s.id === selectedId)
  );
  const activeSign = ZODIAC_SIGNS[selectedIndex];

  const handleElementSelect = (element: "Toate" | ZodiacElement) => {
    setActiveElement(element);
    if (element !== "Toate") {
      const firstMatch = ZODIAC_SIGNS.find((s) => s.element === element);
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  const handleStep = (delta: number) => {
    const nextIndex =
      (selectedIndex + delta + ZODIAC_SIGNS.length) % ZODIAC_SIGNS.length;
    setSelectedId(ZODIAC_SIGNS[nextIndex].id);
  };

  const whatsappUrl = getWhatsAppUrl(
    `Bună! Sunt zodia ${activeSign.name} și aș dori o ședință de astrologie (SoulChart).`
  );

  return (
    <section className="relative px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Element Filter Pills */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filtrare oglinzi zodii după element"
            className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {ZODIAC_ELEMENTS.map((element) => {
              const isSelected = activeElement === element;
              const label = element === "Toate" ? "Toate (12)" : element;
              return (
                <button
                  key={element}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleElementSelect(element)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all sm:text-sm ${
                    isSelected
                      ? "bg-gradient-to-r from-[#E8C684] to-[#D4A55B] text-[#132342] shadow-md shadow-[#E8C684]/25"
                      : "border border-[#E8C684]/30 bg-[#1B3362] text-[#CDD9F0] hover:border-[#E8C684]/65 hover:text-[#FBF5E8]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ─── DESKTOP: 3D Curved Semicircle of 12 Tall Gold-Framed Mirrors ─── */}
        <Reveal delayMs={60}>
          <div className="mirror-amphitheater-stage relative mx-auto hidden max-w-7xl pt-6 pb-10 lg:block">
            <div className="flex items-end justify-center gap-2 xl:gap-3">
              {ZODIAC_SIGNS.map((sign, i) => {
                const isSelected = sign.id === activeSign.id;
                const isDimmed =
                  activeElement !== "Toate" && sign.element !== activeElement;

                const t = (i - 5.5) / 5.5;
                const rotateY = (-t * 36).toFixed(1);
                const translateZ = (t * t * 110).toFixed(1);
                const translateY = (t * t * 26 - (isSelected ? 16 : 0)).toFixed(
                  1
                );

                return (
                  <div
                    key={sign.id}
                    className="relative flex flex-col items-center"
                    style={{
                      transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateY(${translateY}px)`,
                      transformStyle: "preserve-3d",
                      transition:
                        "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(sign.id)}
                      aria-label={`Selectează oglinda ${sign.name} (${sign.dates})`}
                      aria-pressed={isSelected}
                      className={`zodiac-mirror group flex h-[230px] w-[80px] flex-col items-center justify-between rounded-[4px] px-1.5 py-4 text-center xl:h-[268px] xl:w-[92px] ${
                        isSelected ? "zodiac-mirror-active" : ""
                      } ${isDimmed && !isSelected ? "opacity-40" : "opacity-100"}`}
                    >
                      {/* Upper glowing circular zodiac photo inside the mirror */}
                      <div className="relative flex w-full flex-col items-center pt-1">
                        <span
                          className={`relative block h-14 w-14 overflow-hidden rounded-full border bg-[#14264B] transition-transform duration-500 group-hover:scale-105 xl:h-16 xl:w-16 ${
                            isSelected
                              ? "border-[#FBF5E8] shadow-[0_0_20px_rgba(232,198,132,0.75)]"
                              : "border-[#E8C684]/55 shadow-[0_0_12px_rgba(232,198,132,0.3)]"
                          }`}
                        >
                          <Image
                            src={sign.image}
                            alt={sign.name}
                            fill
                            sizes="72px"
                            className="rounded-full object-cover"
                          />
                        </span>

                        {/* Vertical mirrored reflection streak beneath the emblem */}
                        <span
                          aria-hidden="true"
                          className={`mt-2.5 h-16 w-[2px] rounded-full bg-gradient-to-b ${
                            isSelected
                              ? "from-[#E8C684]/75 via-[#6FE3D0]/30 to-transparent"
                              : "from-[#E8C684]/35 via-[#E8C684]/10 to-transparent"
                          }`}
                        />
                      </div>

                      {/* Lower portion: crisp gold glyph & sign name */}
                      <div className="relative z-10 flex flex-col items-center gap-0.5 pb-1">
                        <span
                          className={`text-sm font-semibold ${
                            isSelected ? "text-[#FBF5E8]" : "text-[#E8C684]"
                          }`}
                        >
                          {sign.symbol}
                        </span>
                        <span
                          className={`font-serif text-[11px] font-semibold tracking-[0.14em] uppercase xl:text-xs ${
                            isSelected
                              ? "text-[#E8C684]"
                              : "text-[#CDD9F0] group-hover:text-[#FBF5E8]"
                          }`}
                        >
                          {sign.name}
                        </span>
                      </div>
                    </button>

                    {/* Warm golden floor reflection pool beneath each mirror */}
                    <span
                      aria-hidden="true"
                      className={`mirror-floor-glow pointer-events-none mt-2 block h-4 w-[88px] rounded-full transition-opacity duration-300 xl:w-[100px] ${
                        isSelected ? "opacity-100" : "opacity-55"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* ─── MOBILE & TABLET: Horizontal Snap-Scrolling Mirror Strip ─── */}
        <div className="mb-8 lg:hidden">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-4">
            {ZODIAC_SIGNS.map((sign) => {
              const isSelected = sign.id === activeSign.id;
              const isDimmed =
                activeElement !== "Toate" && sign.element !== activeElement;

              return (
                <div
                  key={sign.id}
                  className="flex shrink-0 snap-center flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(sign.id)}
                    aria-label={`Selectează oglinda ${sign.name}`}
                    aria-pressed={isSelected}
                    className={`zodiac-mirror flex h-[200px] w-[92px] flex-col items-center justify-between rounded-[4px] px-2 py-4 text-center ${
                      isSelected ? "zodiac-mirror-active -translate-y-2" : ""
                    } ${isDimmed && !isSelected ? "opacity-40" : "opacity-100"}`}
                  >
                    <div className="relative flex w-full flex-col items-center pt-1">
                      <span
                        className={`relative block h-14 w-14 overflow-hidden rounded-full border bg-[#14264B] ${
                          isSelected
                            ? "border-[#FBF5E8] shadow-[0_0_18px_rgba(232,198,132,0.7)]"
                            : "border-[#E8C684]/55"
                        }`}
                      >
                        <Image
                          src={sign.image}
                          alt={sign.name}
                          fill
                          sizes="64px"
                          className="rounded-full object-cover"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-2 h-10 w-[2px] rounded-full bg-gradient-to-b from-[#E8C684]/55 to-transparent"
                      />
                    </div>

                    <div className="flex flex-col items-center gap-0.5">
                      <span className="text-sm font-semibold text-[#E8C684]">
                        {sign.symbol}
                      </span>
                      <span className="font-serif text-[11px] font-semibold tracking-[0.12em] text-[#FBF5E8] uppercase">
                        {sign.name}
                      </span>
                    </div>
                  </button>
                  <span
                    aria-hidden="true"
                    className={`mirror-floor-glow pointer-events-none mt-1.5 block h-3 w-20 rounded-full ${
                      isSelected ? "opacity-100" : "opacity-45"
                    }`}
                  />
                </div>
              );
            })}
          </div>
          <p className="mt-1 text-center text-xs text-[#CDD9F0]/80">
            Glisează orizontal și atinge o oglindă pentru detalii →
          </p>
        </div>

        {/* ─── CENTER ILLUMINATED PEDESTAL + ACTIVE ZODIAC SHOWCASE ─── */}
        <Reveal delayMs={110}>
          <div className="relative z-20 mx-auto -mt-2 max-w-4xl pb-6">
            {/* Warm lunar floor glow beneath the central pedestal */}
            <div
              aria-hidden="true"
              className="mirror-floor-glow pointer-events-none absolute -bottom-4 left-1/2 -z-10 h-20 w-[85%] -translate-x-1/2 rounded-full"
            />

            <Tilt3D maxTilt={6} className="rounded-3xl">
              <article
                key={activeSign.id}
                className="animate-card-pop celestial-card filigree-frame rounded-3xl p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  {/* Left: Sculptural Circular Zodiac Centerpiece */}
                  <div className="md:col-span-5">
                    <div className="relative mx-auto aspect-square w-52 sm:w-60">
                      {/* Ambient lunar halo */}
                      <div
                        aria-hidden="true"
                        className="mirror-floor-glow pointer-events-none absolute -inset-4 -z-10 rounded-full"
                      />

                      {/* Gold glyph crown floating above centerpiece */}
                      <div
                        aria-hidden="true"
                        className="depth-z-2 pointer-events-none absolute -top-3 left-1/2 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#E8C684]/70 bg-[#132445] text-base font-semibold text-[#E8C684] shadow-[0_8px_20px_rgba(5,14,34,0.85)]"
                      >
                        {activeSign.symbol}
                      </div>

                      {/* Double antique-gold pedestal medallion */}
                      <div className="celestial-card relative h-full w-full overflow-hidden rounded-full border-[#E8C684]/60 p-2.5 shadow-[0_0_36px_rgba(232,198,132,0.28)]">
                        <div className="relative h-full w-full overflow-hidden rounded-full border border-[#E8C684]/65 bg-[#182C54]">
                          <Image
                            src={activeSign.image}
                            alt={activeSign.name}
                            fill
                            sizes="240px"
                            className="object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112142]/85 via-transparent to-transparent" />
                        </div>

                        <div className="depth-z-2 pointer-events-none absolute inset-x-6 bottom-4 rounded-full border border-[#E8C684]/55 bg-[#132445] px-3 py-1.5 text-center shadow-[0_10px_24px_rgba(5,14,34,0.9)]">
                          <p className="font-serif text-base font-semibold tracking-wide text-[#FBF5E8]">
                            {activeSign.name}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Full Zodiac Archetype & Details */}
                  <div className="md:col-span-7">
                    {/* Top Meta Row + Prev/Next Controls */}
                    <div className="depth-z-2 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wider uppercase ${
                            ELEMENT_BADGE_STYLES[activeSign.element]
                          }`}
                        >
                          Element: {activeSign.element}
                        </span>
                        <span className="rounded-full border border-[#E8C684]/30 bg-[#132445] px-3 py-1 text-xs font-medium text-[#CDD9F0]">
                          Guvernator: {activeSign.ruler}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStep(-1)}
                          aria-label="Zodia anterioară"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C684]/35 bg-[#1B3362] text-[#E8C684] transition-colors hover:border-[#E8C684] hover:bg-[#254378] hover:text-[#FBF5E8]"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStep(1)}
                          aria-label="Zodia următoare"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C684]/35 bg-[#1B3362] text-[#E8C684] transition-colors hover:border-[#E8C684] hover:bg-[#254378] hover:text-[#FBF5E8]"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Sign Heading */}
                    <div className="depth-z-1 mt-5">
                      <p className="text-xs font-semibold tracking-[0.18em] text-[#E8C684] uppercase">
                        {activeSign.dates}
                      </p>
                      <h2 className="mt-1 font-serif text-4xl font-semibold text-[#FBF5E8]">
                        <span className="mr-2.5 text-[#E8C684]">
                          {activeSign.symbol}
                        </span>
                        {activeSign.name}
                      </h2>
                      <p className="mt-1 font-serif text-xl text-[#6FE3D0] italic">
                        {activeSign.archetype}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="depth-z-1 mt-4 text-sm leading-relaxed text-[#CDD9F0] sm:text-base">
                      {activeSign.description}
                    </p>

                    {/* 2 Sculpted Insight Mini-Boxes */}
                    <div className="depth-z-1 mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#E8C684]/25 bg-[#132445] p-4">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.15em] text-[#E8C684] uppercase">
                          <Sparkles size={12} aria-hidden="true" />
                          Lumină & Resursă
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#FBF5E8] sm:text-sm">
                          {activeSign.light}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#6FE3D0]/25 bg-[#132445] p-4">
                        <p className="text-[11px] font-bold tracking-[0.15em] text-[#6FE3D0] uppercase">
                          Lecție evolutivă
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#FBF5E8] sm:text-sm">
                          {activeSign.lesson}
                        </p>
                      </div>
                    </div>

                    {/* Primary 3D Golden CTA */}
                    <div className="depth-z-2 mt-7">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-3d-gold btn-sheen group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold sm:text-base"
                      >
                        Explorează zodia {activeSign.name} în harta ta
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Tilt3D>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
