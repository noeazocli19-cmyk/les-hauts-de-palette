import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb, slugify } from "@/lib/api-helpers";
import type { WineInput } from "../route";

/** GET /api/admin/wines/[id] — détail d'un vin. */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await ctx.params;
  const res = await safeDb(() =>
    db.wine.findUnique({ where: { id }, include: { _count: { select: { favorites: true } } } })
  );
  if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
  if (!res.data) return NextResponse.json({ ok: false, error: "Vin introuvable." }, { status: 404 });
  return NextResponse.json({ ok: true, wine: res.data });
}

/** PATCH /api/admin/wines/[id] — met à jour un vin. */
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await ctx.params;
  const body = (await req.json().catch(() => null)) as Partial<WineInput>;

  // Ne pas écraser l'id / slug sauf si demandé explicitement
  const data: Record<string, unknown> = {};
  const fields: (keyof WineInput)[] = [
    "name", "chateau", "category", "aoc", "price", "description", "image",
    "blend", "blendParts", "millesime", "alcool", "temperature", "garde",
    "degOeil", "degNez", "degBouche", "accords", "featured",
  ];
  for (const f of fields) {
    if (body[f] !== undefined) {
      if (f === "price") data[f] = Number(body[f]);
      else if (f === "accords") data[f] = body[f] ?? [];
      else if (f === "featured") data[f] = Boolean(body[f]);
      else if (f === "blendParts") data[f] = body[f] ?? null;
      else data[f] = body[f];
    }
  }
  // Recalculer le slug si le nom change et que le vin n'est pas un vin seed protégé
  if (body.name) {
    data.slug = slugify(body.name);
  }

  const res = await safeDb(() => db.wine.update({ where: { id }, data }));
  if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
  return NextResponse.json({ ok: true, wine: res.data });
}

/** DELETE /api/admin/wines/[id] — supprime un vin. */
export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const { id } = await ctx.params;
  const res = await safeDb(() => db.wine.delete({ where: { id } }));
  if (!res.ok) return NextResponse.json({ ok: false, error: res.error }, { status: 500 });
  return NextResponse.json({ ok: true });
}
