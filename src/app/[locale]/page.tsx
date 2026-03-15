import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Sparkles, Camera, ShoppingBag } from "lucide-react";

export default function HomePage() {
  const t = useTranslations("home");

  const steps = [
    { icon: Sparkles, title: t("step1Title"), desc: t("step1Desc") },
    { icon: Camera, title: t("step2Title"), desc: t("step2Desc") },
    { icon: ShoppingBag, title: t("step3Title"), desc: t("step3Desc") },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-forest overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-sage rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-cream leading-tight">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-sage-light max-w-2xl leading-relaxed">
              {t("heroSubtitle")}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/wigs" className="btn-gold text-center">
                {t("heroCta")}
              </Link>
              <Link href="/try-on" className="btn-outline text-center" style={{ borderColor: '#FAF7F0', color: '#FAF7F0' }}>
                {t("heroTryCta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">{t("howItWorksTitle")}</h2>
          <p className="section-subtitle">{t("howItWorksSubtitle")}</p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-forest/5 flex items-center justify-center mb-6">
                  <step.icon size={32} className="text-gold" />
                </div>
                <div className="text-sm font-semibold text-gold mb-2">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-heading font-semibold text-forest mb-3">
                  {step.title}
                </h3>
                <p className="text-sage leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-forest">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-cream">
            {t("ctaTitle")}
          </h2>
          <p className="mt-4 text-lg text-sage-light">{t("ctaSubtitle")}</p>
          <div className="mt-8">
            <Link href="/try-on" className="btn-gold text-lg px-10 py-4">
              {t("ctaButton")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
