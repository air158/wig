"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { WigGrid } from "@/components/wigs/WigGrid";
import type { Wig } from "@/lib/db/schema";

export function WigGalleryClient() {
  const t = useTranslations("gallery");
  const [wigs, setWigs] = useState<Wig[]>([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWigs() {
      try {
        const res = await fetch("/api/admin/wigs");
        if (res.ok) {
          const data = await res.json();
          setWigs(data);
        }
      } catch {
        // fallback to demo data
        setWigs(getDemoWigs());
      } finally {
        setLoading(false);
      }
    }
    fetchWigs();
  }, []);

  const categories = ["all", ...new Set(wigs.map((w) => w.category))];
  const filtered =
    category === "all" ? wigs : wigs.filter((w) => w.category === category);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="aspect-[3/4] bg-cream-dark" />
            <div className="p-4 space-y-3">
              <div className="h-5 bg-cream-dark rounded w-3/4" />
              <div className="h-4 bg-cream-dark rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === cat
                ? "bg-forest text-cream"
                : "bg-white text-sage hover:text-forest hover:bg-cream-dark"
            }`}
          >
            {cat === "all" ? t("all") : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-sage py-12">{t("noResults")}</p>
      ) : (
        <WigGrid wigs={filtered} />
      )}
    </div>
  );
}

function getDemoWigs(): Wig[] {
  return [
    {
      id: 1,
      name: "Natural Wave",
      nameZh: "自然波浪",
      nameMi: "Ngaru Māori",
      description: "Flowing natural waves for an effortless look",
      descriptionZh: "自然流动的波浪，轻松打造时尚造型",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop",
      category: "wavy",
      price: "299.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      name: "Sleek Straight",
      nameZh: "丝滑直发",
      nameMi: null,
      description: "Elegant straight hair for a polished appearance",
      descriptionZh: "优雅直发，打造精致外观",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop",
      category: "straight",
      price: "259.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 3,
      name: "Voluminous Curls",
      nameZh: "丰盈卷发",
      nameMi: null,
      description: "Bold curls that make a statement",
      descriptionZh: "大胆卷发，彰显个性",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=800&fit=crop",
      category: "curly",
      price: "329.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 2,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 4,
      name: "Bob Cut Classic",
      nameZh: "经典波波头",
      nameMi: null,
      description: "Timeless bob cut for a sophisticated look",
      descriptionZh: "经典波波头，打造优雅气质",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1595959183082-7b570b7e1e2b?w=600&h=800&fit=crop",
      category: "short",
      price: "239.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 3,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 5,
      name: "Platinum Blonde",
      nameZh: "铂金色",
      nameMi: null,
      description: "Stunning platinum blonde for a bold transformation",
      descriptionZh: "惊艳铂金色，大胆蜕变",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=800&fit=crop",
      category: "straight",
      price: "349.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 4,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 6,
      name: "Long Layers",
      nameZh: "长层次",
      nameMi: null,
      description: "Beautiful layered long hair for versatile styling",
      descriptionZh: "美丽层次长发，百变造型",
      descriptionMi: null,
      imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=800&fit=crop",
      category: "wavy",
      price: "319.00",
      purchaseUrl: null,
      isActive: true,
      sortOrder: 5,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}
