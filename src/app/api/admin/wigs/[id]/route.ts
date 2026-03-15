import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

// GET single wig
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const { db } = await import("@/lib/db");
    const { wigs } = await import("@/lib/db/schema");
    const [wig] = await db
      .select()
      .from(wigs)
      .where(eq(wigs.id, Number(id)));

    if (!wig) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(wig);
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

// PUT update wig
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { db } = await import("@/lib/db");
    const { wigs } = await import("@/lib/db/schema");

    const [updated] = await db
      .update(wigs)
      .set({
        ...body,
        updatedAt: new Date(),
      })
      .where(eq(wigs.id, Number(id)))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update wig error:", error);
    return NextResponse.json(
      { error: "Failed to update" },
      { status: 500 }
    );
  }
}

// DELETE wig
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const { db } = await import("@/lib/db");
    const { wigs } = await import("@/lib/db/schema");

    await db.delete(wigs).where(eq(wigs.id, Number(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete wig error:", error);
    return NextResponse.json(
      { error: "Failed to delete" },
      { status: 500 }
    );
  }
}
