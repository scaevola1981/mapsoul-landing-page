"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const ROUTE_WALLPAPERS: Record<string, { src: string; position?: string }> = {
  "/": {
    src: "/images/bg/hero-aurora-moon.jpg?v=2",
    position: "object-center",
  },
  "/servicii": {
    src: "/images/bg/lunar-phases-sanctuary.jpg?v=2",
    position: "object-center",
  },
  "/despre": {
    src: "/images/bg/despre-moonlit-sanctuary.jpg?v=2",
    position: "object-center",
  },
  "/zodii": {
    src: "/images/bg/lunar-phases-sanctuary.jpg?v=2",
    position: "object-center",
  },
  "/atlas": {
    src: "/images/bg/celestial-constellations.jpg?v=2",
    position: "object-center",
  },
  "/contact": {
    src: "/images/bg/contact-aurora-horizon.jpg?v=2",
    position: "object-bottom",
  },
};

export default function PageWallpaper() {
  const pathname = usePathname();
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const wallpaper = ROUTE_WALLPAPERS[normalized] ?? ROUTE_WALLPAPERS["/"];
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Subtle 3D mouse micro-parallax on the wallpaper layer
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let frameId = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const el = parallaxRef.current;
        if (!el) return;
        // Move gently opposite to cursor (±8px) to amplify 3D depth without stretching pixels
        el.style.setProperty("--wx", `${(-nx * 16).toFixed(1)}px`);
        el.style.setProperty("--wy", `${(-ny * 12).toFixed(1)}px`);
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#15274B]"
    >
      {/* 3D Micro-parallax wrapper + slow Ken Burns breathing wallpaper */}
      <div
        ref={parallaxRef}
        className="wallpaper-parallax-wrap absolute -inset-3"
      >
        <div className="animate-wallpaper-drift relative h-full w-full">
          <Image
            key={wallpaper.src}
            src={wallpaper.src}
            alt=""
            fill
            priority
            fetchPriority="high"
            unoptimized
            sizes="100vw"
            className={`object-cover ${wallpaper.position ?? "object-center"} opacity-100`}
          />
        </div>
      </div>

      {/* Subtle twinkling stardust layers */}
      <div className="twinkle-layer-a animate-twinkle-a absolute inset-0" />
      <div className="twinkle-layer-b animate-twinkle-b absolute inset-0" />

      {/* Occasional delicate shooting star */}
      <span className="shooting-star-trail animate-shooting-star" />
    </div>
  );
}
