"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const localeLabels: Record<string, string> = {
  en: "English",
  zh: "中文",
  mi: "Te Reo",
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale as "en" | "zh" | "mi" });
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sage hover:text-forest transition-colors px-2 py-1 rounded-lg hover:bg-cream-dark"
        aria-label="Switch language"
      >
        <Globe size={18} />
        <span className="text-sm font-medium">{localeLabels[locale]}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-cream-dark py-1 min-w-[140px] z-50">
          {Object.entries(localeLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => switchLocale(key)}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-cream ${
                locale === key
                  ? "text-forest font-semibold bg-cream"
                  : "text-slate"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
