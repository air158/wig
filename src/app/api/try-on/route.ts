import { NextRequest, NextResponse } from "next/server";
import { getAIProvider } from "@/lib/ai/provider";

export async function POST(request: NextRequest) {
  try {
    const { userImage, wigId } = await request.json();

    if (!userImage) {
      return NextResponse.json(
        { error: "User image is required" },
        { status: 400 }
      );
    }

    // Get wig image URL (in production, fetch from DB)
    const wigImageUrl = ""; // Would fetch from DB using wigId

    const provider = getAIProvider();
    const result = await provider.tryOnWig(userImage, wigImageUrl);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Processing failed" },
        { status: 500 }
      );
    }

    // Track the try-on event
    try {
      const { db } = await import("@/lib/db");
      const { analytics } = await import("@/lib/db/schema");
      await db.insert(analytics).values({
        event: "try_on",
        wigId: wigId ? Number(wigId) : undefined,
        locale: request.headers.get("accept-language")?.split(",")[0] || "en",
        userAgent: request.headers.get("user-agent") || "",
        referrer: request.headers.get("referer") || "",
      });
    } catch {
      // Analytics tracking should not break the main flow
    }

    return NextResponse.json({ imageUrl: result.imageUrl });
  } catch (error) {
    console.error("Try-on error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
