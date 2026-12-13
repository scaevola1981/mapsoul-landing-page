import Image from "next/image";
import { SITE } from "@/data/site";

interface BrandLogoProps {
  size?: "sm" | "lg";
}

export default function BrandLogo({ size = "sm" }: BrandLogoProps) {
  const heightClass = size === "lg" ? "h-20 md:h-24" : "h-11 md:h-13";

  return (
    <span className="inline-flex items-center select-none">
      <Image
        src="/images/soulchart-logo.png"
        alt={`${SITE.brand} – ${SITE.tagline}`}
        width={651}
        height={402}
        priority={size === "sm"}
        className={`${heightClass} w-auto object-contain drop-shadow-[0_4px_14px_rgba(12,24,52,0.55)] transition-transform duration-300 hover:scale-[1.03]`}
      />
    </span>
  );
}
