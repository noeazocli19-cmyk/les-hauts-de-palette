import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb } from "@/lib/api-helpers";

/** PATCH /api/admin/messages/[id] — marque lu / non lu / archivé.
 *  Body : { read?: boolean, archived?: boolean }
 */
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const data: Record<string, unknown> = {};
  if (typeof body.read === "boolean") data.read = body.read;
  if (typeof body.archived === "boolean") data.archived = body.archived;

  const res = await safeDb(() => db.message.update({ where: { id }, data }));
  if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
  return NextResponse.json({ ok: true, message: res.data });
}

/** DELETE /api/admin/messages/[id] — supprime un message. */
export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await ctx.params;
  const res = await safeDb(() => db.message.delete({ where: { id } }));
  if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
  return NextResponse.json({ ok: true });
}
