"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { useState, useEffect, use } from "react";
import { ArrowLeft, Sparkles, ShoppingBag } from "lucide-react";
import type { Wig } from "@/lib/db/schema";

export default function WigDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const t = useTranslations("detail");
  const locale = useLocale();
  const [wig, setWig] = useState<Wig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWig() {
      try {
        const res = await fetch(`/api/admin/wigs/${id}`);
        if (res.ok) {
          setWig(await res.json());
        }
      } catch {
        // will show loading then nothing
      } finally {
        setLoading(false);
      }
    }
    fetchWig();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-cream-dark rounded-2xl" />
          <div className="space-y-4 py-8">
            <div className="h-8 bg-cream-dark rounded w-3/4" />
            <div className="h-4 bg-cream-dark rounded w-1/2" />
            <div className="h-20 bg-cream-dark rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!wig) {
    return (
      <div className="text-center py-24">
        <p className="text-sage">Wig not found</p>
        <Link href="/wigs" className="btn-outline mt-4 inline-block">
          {t("backToCollection")}
        </Link>
      </div>
    );
  }

  const name =
    locale === "zh" ? wig.nameZh || wig.name :
    locale === "mi" ? wig.nameMi || wig.name :
    wig.name;

  const description =
    locale === "zh" ? wig.descriptionZh || wig.description :
    locale === "mi" ? wig.descriptionMi || wig.description :
    wig.description;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <Link
        href="/wigs"
        className="inline-flex items-center gap-2 text-sage hover:text-forest transition-colors mb-8"
      >
        <ArrowLeft size={18} />
        {t("backToCollection")}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
          <Image
            src={wig.imageUrl}
            alt={name}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="flex flex-col justify-center py-4">
          <span className="text-xs uppercase tracking-wider text-gold font-semibold">
            {wig.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mt-2">
            {name}
          </h1>
          {wig.price && (
            <p className="text-2xl font-semibold text-forest mt-4">
              ${wig.price} NZD
            </p>
          )}
          {description && (
            <p className="text-sage leading-relaxed mt-6">{description}</p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href={`/try-on?wigId=${wig.id}`}
              className="btn-gold flex items-center justify-center gap-2"
            >
              <Sparkles size={18} />
              {t("tryOn")}
            </Link>
            {wig.purchaseUrl && (
              <a
                href={wig.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                {t("buy")}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
