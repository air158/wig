"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import type { Wig } from "@/lib/db/schema";

export function WigCard({ wig }: { wig: Wig }) {
  const t = useTranslations("gallery");
  const locale = useLocale();

  const name =
    locale === "zh" ? wig.nameZh || wig.name :
    locale === "mi" ? wig.nameMi || wig.name :
    wig.name;

  return (
    <div className="card group cursor-pointer">
      <Link href={`/wigs/${wig.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={wig.imageUrl}
            alt={name}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-gold text-slate px-4 py-2 rounded-lg text-sm font-medium inline-block">
              {t("tryOn")}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-heading text-lg text-forest font-semibold">
            {name}
          </h3>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-sage uppercase tracking-wider">
              {wig.category}
            </span>
            {wig.price && (
              <span className="text-sm font-semibold text-forest">
                ${wig.price}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
