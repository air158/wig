import { NextRequest, NextResponse } from "next/server";
import { sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { db } = await import("@/lib/db");
    const { analytics } = await import("@/lib/db/schema");
    const { searchParams } = new URL(request.url);

    const days = Number(searchParams.get("days") || "30");
    const since = new Date();
    since.setDate(since.getDate() - days);

    // Get event counts
    const events = await db
      .select({
        event: analytics.event,
        count: sql<number>`count(*)::int`,
      })
      .from(analytics)
      .where(sql`${analytics.createdAt} >= ${since}`)
      .groupBy(analytics.event);

    // Get daily counts
    const daily = await db
      .select({
        date: sql<string>`date(${analytics.createdAt})`,
        event: analytics.event,
        count: sql<number>`count(*)::int`,
      })
      .from(analytics)
      .where(sql`${analytics.createdAt} >= ${since}`)
      .groupBy(sql`date(${analytics.createdAt})`, analytics.event)
      .orderBy(sql`date(${analytics.createdAt})`);

    // Get top wigs by try-on count
    const topWigs = await db
      .select({
        wigId: analytics.wigId,
        count: sql<number>`count(*)::int`,
      })
      .from(analytics)
      .where(sql`${analytics.event} = 'try_on' AND ${analytics.wigId} IS NOT NULL AND ${analytics.createdAt} >= ${since}`)
      .groupBy(analytics.wigId)
      .orderBy(sql`count(*) DESC`)
      .limit(10);

    // Get locale breakdown
    const locales = await db
      .select({
        locale: analytics.locale,
        count: sql<number>`count(*)::int`,
      })
      .from(analytics)
      .where(sql`${analytics.createdAt} >= ${since}`)
      .groupBy(analytics.locale);

    return NextResponse.json({
      summary: Object.fromEntries(events.map((e) => [e.event, e.count])),
      daily,
      topWigs,
      locales,
    });
  } catch {
    return NextResponse.json({
      summary: { page_view: 0, try_on: 0, purchase_click: 0 },
      daily: [],
      topWigs: [],
      locales: [],
    });
  }
}
