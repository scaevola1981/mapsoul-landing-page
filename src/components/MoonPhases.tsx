export default function MoonPhases({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 text-[#E8C684] ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#E8C684]/50 sm:w-24" />

      <svg
        width="176"
        height="26"
        viewBox="0 0 176 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_10px_rgba(232,198,132,0.45)]"
      >
        {/* 1. Waxing crescent */}
        <path
          d="M14 5.5A7.5 7.5 0 1 0 14 20.5A5.5 5.5 0 1 1 14 5.5Z"
          fill="#E8C684"
          fillOpacity="0.65"
        />
        {/* 2. First quarter */}
        <path
          d="M44 5.5A7.5 7.5 0 0 1 44 20.5V5.5Z"
          fill="#E8C684"
          fillOpacity="0.82"
        />
        <circle cx="44" cy="13" r="7.2" stroke="#E8C684" strokeOpacity="0.35" strokeWidth="0.8" />

        {/* 3. Full glowing moon (center) */}
        <circle
          cx="88"
          cy="13"
          r="11"
          fill="#E8C684"
          fillOpacity="0.22"
          className="animate-moon-pulse"
        />
        <circle cx="88" cy="13" r="7.5" fill="#FBF5E8" />
        <circle cx="88" cy="13" r="7.5" stroke="#E8C684" strokeWidth="1" />

        {/* 4. Last quarter */}
        <path
          d="M132 5.5A7.5 7.5 0 0 0 132 20.5V5.5Z"
          fill="#E8C684"
          fillOpacity="0.82"
        />
        <circle cx="132" cy="13" r="7.2" stroke="#E8C684" strokeOpacity="0.35" strokeWidth="0.8" />

        {/* 5. Waning crescent */}
        <path
          d="M162 5.5A7.5 7.5 0 1 1 162 20.5A5.5 5.5 0 1 0 162 5.5Z"
          fill="#E8C684"
          fillOpacity="0.65"
        />

        {/* Delicate starlight dots */}
        <circle cx="66" cy="13" r="1.2" fill="#6FE3D0" />
        <circle cx="110" cy="13" r="1.2" fill="#6FE3D0" />
      </svg>

      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#E8C684]/50 sm:w-24" />
    </div>
  );
}
