"use client";

import { useEffect, useRef, useState } from "react";
import Tilt3D from "@/components/Tilt3D";
import {
  ArrowUpRight,
  Flame,
  Heart,
  Leaf,
  MessageSquare,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Waves,
  X,
  Zap,
} from "lucide-react";
import {
  PLANETS,
  PLANET_CATEGORIES,
  type PlanetCategory,
  type PlanetItem,
} from "@/data/content";
import { getWhatsAppUrl } from "@/data/site";

const PLANET_ICONS: Record<PlanetItem["iconName"], React.ElementType> = {
  sun: Sun,
  moon: Moon,
  message: MessageSquare,
  heart: Heart,
  flame: Flame,
  sparkles: Sparkles,
  shield: Shield,
  zap: Zap,
  waves: Waves,
  leaf: Leaf,
};

export default function PlanetaryAtlasClient() {
  const [activeCategory, setActiveCategory] = useState<
    "toate" | PlanetCategory
  >("toate");
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePlanets =
    activeCategory === "toate"
      ? PLANETS
      : PLANETS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPlanet && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedPlanet]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const SelectedIcon = selectedPlanet
    ? PLANET_ICONS[selectedPlanet.iconName]
    : Sun;

  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrare planete pe categorii"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PLANET_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-all sm:text-sm ${
                  isSelected
                    ? "bg-gradient-to-r from-[#E8C684] to-[#D4A55B] text-[#132342] shadow-md shadow-[#E8C684]/25"
                    : "border border-[#E8C684]/30 bg-[#213B6E]/60 text-[#CDD9F0] hover:border-[#E8C684]/65 hover:text-[#FBF5E8]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Planet Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePlanets.map((planet, idx) => {
            const Icon = PLANET_ICONS[planet.iconName];
            return (
              <Tilt3D key={planet.id} maxTilt={8} className="h-full rounded-3xl">
                <button
                  type="button"
                  onClick={() => setSelectedPlanet(planet)}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="animate-card-pop celestial-card group flex h-full w-full flex-col rounded-3xl p-6 text-left md:p-7"
                >
                  <div className="depth-z-2 mb-4 flex w-full items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8C684]/35 bg-[#254378]/80 text-[#E8C684] shadow-lg">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#6FE3D0]/25 bg-[#6FE3D0]/12 px-3 py-1 text-xs font-semibold tracking-wider text-[#6FE3D0] uppercase">
                      {planet.role}
                    </span>
                  </div>

                  <span className="depth-z-1 text-xs font-semibold tracking-[0.16em] text-[#E8C684]/90 uppercase">
                    {planet.catNumber} · {planet.categoryLabel}
                  </span>

                  <h2 className="depth-z-1 mt-1 font-serif text-2xl font-semibold text-[#FBF5E8]">
                    {planet.title}
                  </h2>

                  <p className="depth-z-1 mt-2.5 flex-1 text-sm leading-relaxed text-[#CDD9F0]">
                    {planet.shortDesc}
                  </p>

                  <span className="depth-z-2 mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E8C684] uppercase transition-colors group-hover:text-[#6FE3D0]">
                    Vezi detalii arhetipale
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Tilt3D>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> modal in Sapphire & Moonlit Gold */}
      <dialog
        ref={dialogRef}
        aria-labelledby="atlas-planet-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setSelectedPlanet(null);
        }}
        className="m-auto w-[min(92vw,540px)] rounded-3xl border border-[#E8C684]/40 bg-[#182E58] p-0 text-[#FBF5E8] shadow-2xl"
      >
        {selectedPlanet && (
          <div className="p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E8C684]/35 bg-[#254378]/80 text-[#E8C684]">
                  <SelectedIcon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#6FE3D0] uppercase">
                    {selectedPlanet.catNumber} · {selectedPlanet.categoryLabel}
                  </p>
                  <h1
                    id="atlas-planet-dialog-title"
                    className="font-serif text-3xl font-semibold text-[#FBF5E8]"
                  >
                    {selectedPlanet.title}{" "}
                    <span className="text-lg font-normal text-[#E8C684] italic">
                      — {selectedPlanet.role}
                    </span>
                  </h1>
                </div>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Închide fereastra"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8C684]/30 bg-[#213B6E] text-[#CDD9F0] transition-colors hover:bg-[#2C4E8F] hover:text-[#FBF5E8]"
                >
                  <X size={18} />
                </button>
              </form>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#FBF5E8] sm:text-base">
              {selectedPlanet.shortDesc}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#CDD9F0] sm:text-base">
              {selectedPlanet.deepInsight}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {selectedPlanet.keywords.map((kw) => (
                <li
                  key={kw}
                  className="rounded-full border border-[#E8C684]/30 bg-[#254378]/70 px-3.5 py-1 text-xs font-semibold text-[#E8C684]"
                >
                  {kw}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 border-t border-[#E8C684]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={getWhatsAppUrl(
                  `Bună, aș dori să explorez poziția lui ${selectedPlanet.title} în harta mea natală (SoulChart).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-gold btn-sheen inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Explorează în harta ta
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <form method="dialog">
                <button
                  type="submit"
                  className="w-full rounded-full border border-[#E8C684]/35 px-5 py-2.5 text-sm font-medium text-[#CDD9F0] transition-colors hover:bg-[#254378] hover:text-[#FBF5E8] sm:w-auto"
                >
                  Închide
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
