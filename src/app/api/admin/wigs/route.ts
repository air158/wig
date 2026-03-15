import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

// GET all wigs (public)
export async function GET() {
  try {
    const { db } = await import("@/lib/db");
    const { wigs } = await import("@/lib/db/schema");
    const allWigs = await db
      .select()
      .from(wigs)
      .where(eq(wigs.isActive, true))
      .orderBy(wigs.sortOrder);
    return NextResponse.json(allWigs);
  } catch {
    // Return demo data if DB is not configured
    return NextResponse.json(getDemoWigs());
  }
}

// POST create wig (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { db } = await import("@/lib/db");
    const { wigs } = await import("@/lib/db/schema");

    const [newWig] = await db
      .insert(wigs)
      .values({
        name: body.name,
        nameZh: body.nameZh || null,
        nameMi: body.nameMi || null,
        description: body.description || null,
        descriptionZh: body.descriptionZh || null,
        descriptionMi: body.descriptionMi || null,
        imageUrl: body.imageUrl,
        category: body.category || "general",
        price: body.price || null,
        purchaseUrl: body.purchaseUrl || null,
        isActive: body.isActive ?? true,
        sortOrder: body.sortOrder ?? 0,
      })
      .returning();

    return NextResponse.json(newWig, { status: 201 });
  } catch (error) {
    console.error("Create wig error:", error);
    return NextResponse.json(
      { error: "Failed to create wig" },
      { status: 500 }
    );
  }
}

function getDemoWigs() {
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
}
