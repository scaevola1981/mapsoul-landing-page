import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/content";

export default function FaqList() {
  return (
    <div className="space-y-3.5">
      {FAQS.map((item, idx) => (
        <details
          key={item.id}
          open={idx === 0}
          className="faq-item celestial-card group rounded-2xl transition-colors open:border-[#E8C684]/50"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#FBF5E8] select-none">
            <span>{item.question}</span>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="shrink-0 text-[#E8C684] transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="px-6 pb-6 text-sm leading-relaxed text-[#CDD9F0] sm:text-[15px]">
            <p>{item.answer}</p>
            {item.bullets && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#FBF5E8]">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {item.closing && (
              <p className="mt-3 font-medium text-[#E8C684]">{item.closing}</p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
