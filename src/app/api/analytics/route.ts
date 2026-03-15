import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { event, wigId, locale } = await request.json();

    if (!event) {
      return NextResponse.json({ error: "Event is required" }, { status: 400 });
    }

    try {
      const { db } = await import("@/lib/db");
      const { analytics } = await import("@/lib/db/schema");
      await db.insert(analytics).values({
        event,
        wigId: wigId || undefined,
        locale: locale || "en",
        userAgent: request.headers.get("user-agent") || "",
        referrer: request.headers.get("referer") || "",
      });
    } catch {
      // If DB is not configured, just return success
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: true });
  }
}
