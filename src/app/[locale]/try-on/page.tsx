"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CameraCapture } from "@/components/try-on/CameraCapture";
import { ImageUpload } from "@/components/try-on/ImageUpload";
import { TryOnResult } from "@/components/try-on/TryOnResult";
import { Camera, Loader2 } from "lucide-react";
import Image from "next/image";
import type { Wig } from "@/lib/db/schema";

type Step = "select-wig" | "upload-photo" | "processing" | "result";

export default function TryOnPage() {
  const t = useTranslations("tryOn");
  const searchParams = useSearchParams();
  const preselectedWigId = searchParams.get("wigId");

  const [step, setStep] = useState<Step>(
    preselectedWigId ? "upload-photo" : "select-wig"
  );
  const [wigs, setWigs] = useState<Wig[]>([]);
  const [selectedWig, setSelectedWig] = useState<Wig | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    async function fetchWigs() {
      try {
        const res = await fetch("/api/admin/wigs");
        if (res.ok) {
          const data: Wig[] = await res.json();
          setWigs(data);
          if (preselectedWigId) {
            const found = data.find((w) => w.id === Number(preselectedWigId));
            if (found) setSelectedWig(found);
          }
        }
      } catch {
        // fail silently
      }
    }
    fetchWigs();
  }, [preselectedWigId]);

  const handleSelectWig = (wig: Wig) => {
    setSelectedWig(wig);
    setStep("upload-photo");
  };

  const handlePhoto = async (imageData: string) => {
    setUserImage(imageData);
    setShowCamera(false);
    setStep("processing");

    try {
      const res = await fetch("/api/try-on", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userImage: imageData,
          wigId: selectedWig?.id,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResultImage(data.imageUrl);
        setStep("result");
      } else {
        // fallback: show original image as mock result
        setResultImage(imageData);
        setStep("result");
      }
    } catch {
      setResultImage(imageData);
      setStep("result");
    }
  };

  const handleTryAnother = () => {
    setSelectedWig(null);
    setResultImage(null);
    setStep("select-wig");
  };

  const handleRetake = () => {
    setUserImage(null);
    setResultImage(null);
    setStep("upload-photo");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Step: Select Wig */}
      {step === "select-wig" && (
        <div>
          <div className="text-center mb-12">
            <h1 className="section-title">{t("selectWig")}</h1>
            <p className="section-subtitle">{t("selectWigDesc")}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {wigs.map((wig) => (
              <button
                key={wig.id}
                onClick={() => handleSelectWig(wig)}
                className={`card text-left transition-all ${
                  selectedWig?.id === wig.id
                    ? "ring-2 ring-gold"
                    : "hover:shadow-md"
                }`}
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={wig.imageUrl}
                    alt={wig.name}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="p-3">
                  <p className="font-medium text-forest text-sm">{wig.name}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step: Upload Photo */}
      {step === "upload-photo" && (
        <div>
          <div className="text-center mb-12">
            <h1 className="section-title">{t("uploadPhoto")}</h1>
            <p className="section-subtitle">{t("uploadPhotoDesc")}</p>
          </div>

          {showCamera ? (
            <CameraCapture
              onCapture={handlePhoto}
              onClose={() => setShowCamera(false)}
            />
          ) : (
            <div className="max-w-lg mx-auto space-y-6">
              <button
                onClick={() => setShowCamera(true)}
                className="w-full btn-primary flex items-center justify-center gap-2 py-4"
              >
                <Camera size={20} />
                {t("takePhoto")}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-cream-dark" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-cream px-4 text-sage">or</span>
                </div>
              </div>

              <ImageUpload onUpload={handlePhoto} />
            </div>
          )}

          {selectedWig && (
            <div className="mt-8 text-center">
              <p className="text-sm text-sage mb-2">Selected wig:</p>
              <div className="inline-flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-sm">
                <div className="w-8 h-8 rounded-full overflow-hidden relative">
                  <Image
                    src={selectedWig.imageUrl}
                    alt={selectedWig.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <span className="text-sm font-medium text-forest">
                  {selectedWig.name}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step: Processing */}
      {step === "processing" && (
        <div className="text-center py-24">
          <Loader2 size={48} className="text-gold animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-heading font-semibold text-forest">
            {t("processing")}
          </h2>
          <p className="text-sage mt-2">{t("processingDesc")}</p>
        </div>
      )}

      {/* Step: Result */}
      {step === "result" && userImage && resultImage && (
        <TryOnResult
          originalImage={userImage}
          resultImage={resultImage}
          purchaseUrl={
            selectedWig?.purchaseUrl ||
            process.env.NEXT_PUBLIC_DEFAULT_PURCHASE_URL
          }
          onTryAnother={handleTryAnother}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}
