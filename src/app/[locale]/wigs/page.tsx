import { useTranslations } from "next-intl";
import { WigGalleryClient } from "./WigGalleryClient";

export default function WigsPage() {
  const t = useTranslations("gallery");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-subtitle">{t("subtitle")}</p>
      </div>
      <WigGalleryClient />
    </div>
  );
}
