"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-forest text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="text-2xl font-heading font-bold text-gold mb-3">
              Wig
            </h3>
            <p className="text-sage-light text-sm leading-relaxed">
              {t("tagline")}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sage-light hover:text-cream transition-colors text-sm"
                >
                  {nav("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/wigs"
                  className="text-sage-light hover:text-cream transition-colors text-sm"
                >
                  {nav("collection")}
                </Link>
              </li>
              <li>
                <Link
                  href="/try-on"
                  className="text-sage-light hover:text-cream transition-colors text-sm"
                >
                  {nav("tryOn")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              {t("contact")}
            </h4>
            <p className="text-sage-light text-sm">hello@wig.co.nz</p>
            <p className="text-sage-light text-sm mt-1">Auckland, New Zealand</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-forest-light flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sage-light text-xs">
            &copy; {new Date().getFullYear()} Wig. {t("rights")}.
          </p>
          <div className="flex gap-6">
            <span className="text-sage-light text-xs hover:text-cream cursor-pointer transition-colors">
              {t("privacy")}
            </span>
            <span className="text-sage-light text-xs hover:text-cream cursor-pointer transition-colors">
              {t("terms")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
