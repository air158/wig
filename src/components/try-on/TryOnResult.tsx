"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { ShoppingBag, RefreshCw } from "lucide-react";

interface TryOnResultProps {
  originalImage: string;
  resultImage: string;
  purchaseUrl?: string;
  onTryAnother: () => void;
  onRetake: () => void;
}

export function TryOnResult({
  originalImage,
  resultImage,
  purchaseUrl,
  onTryAnother,
  onRetake,
}: TryOnResultProps) {
  const t = useTranslations("tryOn");

  return (
    <div className="space-y-8">
      <h2 className="section-title">{t("resultTitle")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="card overflow-hidden">
          <div className="relative aspect-[3/4]">
            <Image
              src={originalImage}
              alt="Original"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="p-3 text-center text-sm text-sage font-medium">
            Before
          </div>
        </div>
        <div className="card overflow-hidden ring-2 ring-gold">
          <div className="relative aspect-[3/4]">
            <Image
              src={resultImage}
              alt="Result"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="p-3 text-center text-sm text-gold font-semibold">
            After
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {purchaseUrl && (
          <a
            href={purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            {t("buyNow")}
          </a>
        )}
        <button onClick={onTryAnother} className="btn-outline flex items-center gap-2">
          <RefreshCw size={18} />
          {t("tryAnother")}
        </button>
        <button onClick={onRetake} className="text-sage hover:text-forest text-sm underline">
          {t("retake")}
        </button>
      </div>
    </div>
  );
}
