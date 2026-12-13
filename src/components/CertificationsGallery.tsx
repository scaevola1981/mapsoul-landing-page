"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Reveal from "@/components/Reveal";
import Tilt3D from "@/components/Tilt3D";
import type { CertificationItem } from "@/data/content";

interface CertificationsGalleryProps {
  certifications: CertificationItem[];
}

export default function CertificationsGallery({
  certifications,
}: CertificationsGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const selectedCert =
    selectedIndex !== null ? certifications[selectedIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + certifications.length) % certifications.length
    );
  }, [certifications.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % certifications.length
    );
  }, [certifications.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedCert && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedCert]);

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

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-6">
        {certifications.map((cert, idx) => (
          <Reveal
            key={cert.id}
            delayMs={idx * 70}
            className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
          >
            <Tilt3D maxTilt={7} className="h-full rounded-3xl">
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Deschide diploma ${cert.title} (${cert.issuer})`}
                className="celestial-card group flex h-full w-full flex-col overflow-hidden rounded-3xl p-3.5 text-left"
              >
                {/* Museum-framed passe-partout mat */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#E8C684]/40 bg-[#132548] p-2.5 shadow-[inset_0_2px_12px_rgba(10,20,42,0.55)]">
                  <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-[#E8C684]/25">
                    <Image
                      src={cert.image}
                      alt={`Diplomă ${cert.title} — ${cert.issuer}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#E8C684]/55 bg-[#182E58] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FBF5E8] uppercase opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <ZoomIn size={13} className="text-[#E8C684]" />
                    Mărește
                  </span>
                </div>

                <div className="depth-z-1 flex flex-1 flex-col px-2.5 pt-4 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-wider uppercase">
                    <span className="inline-flex items-center gap-1.5 text-[#6FE3D0]">
                      <Award size={13} aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    <span className="rounded-full border border-[#E8C684]/35 bg-[#213B6E] px-2.5 py-0.5 text-[#E8C684]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#FBF5E8]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#CDD9F0]">
                    {cert.subtitle}
                  </p>
                </div>
              </button>
            </Tilt3D>
          </Reveal>
        ))}
      </div>

      {/* Native <dialog> lightbox for full-size diploma reading */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setSelectedIndex(null);
        }}
        className="m-auto w-[min(94vw,980px)] rounded-3xl border border-[#E8C684]/40 bg-[#182E58] p-5 text-[#FBF5E8] shadow-2xl sm:p-7"
      >
        {selectedCert && selectedIndex !== null && (
          <div>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-wider uppercase">
                  <span className="text-[#6FE3D0]">{selectedCert.issuer}</span>
                  <span className="rounded-full border border-[#E8C684]/40 bg-[#213B6E] px-2.5 py-0.5 text-[#E8C684]">
                    {selectedCert.date}
                  </span>
                </div>
                <h3
                  id="cert-dialog-title"
                  className="mt-1.5 font-serif text-2xl font-semibold text-[#FBF5E8] sm:text-3xl"
                >
                  {selectedCert.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#CDD9F0]">
                  {selectedCert.subtitle}
                </p>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Închide diploma"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8C684]/35 bg-[#213B6E] text-[#CDD9F0] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F] hover:text-[#FBF5E8]"
                >
                  <X size={18} />
                </button>
              </form>
            </div>

            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#E8C684]/40 bg-[#132548] p-3 shadow-[inset_0_2px_16px_rgba(10,20,42,0.65)] sm:p-4">
              <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-[#E8C684]/25">
                <Image
                  src={selectedCert.image}
                  alt={`Diplomă ${selectedCert.title} — ${selectedCert.issuer}`}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8C684]/20 pt-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#E8C684] uppercase">
                Diplomă {selectedIndex + 1} / {certifications.length}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Diploma anterioară"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C684]/35 bg-[#213B6E] px-4 py-2 text-xs font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  Înapoi
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Diploma următoare"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C684]/35 bg-[#213B6E] px-4 py-2 text-xs font-semibold text-[#FBF5E8] transition-colors hover:border-[#E8C684] hover:bg-[#2C4E8F]"
                >
                  Înainte
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
