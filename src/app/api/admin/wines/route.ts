import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb, slugify } from "@/lib/api-helpers";

/** Type pour la création / édition d'un vin. */
export interface WineInput {
  name: string;
  chateau?: string;
  category: "Rouge" | "Blanc" | "Rosé" | "Moelleux" | "Crémant";
  aoc: string;
  price: number;
  description: string;
  image: string;
  blend?: string;
  blendParts?: { cepage: string; percent: number }[];
  millesime?: string;
  alcool?: string;
  temperature?: string;
  garde?: string;
  degOeil?: string;
  degNez?: string;
  degBouche?: string;
  accords?: string[];
  featured?: boolean;
  isSeed?: boolean;
}

/** GET /api/admin/wines — liste tous les vins (tri par createdAt desc). */
export async function GET() {
  const guard = await requireAdmin();
  if (guard) return guard;

  const res = await safeDb(() =>
    db.wine.findMany({ orderBy: { createdAt: "desc" }, include: { _count: { select: { favorites: true } } } })
  );

  if (!res.ok) {
    return NextResponse.json(
      { ok: false, error: "Base de données injoignable. Configurez DATABASE_URL (Neon).", wines: [] },
      { status: 200 }
    );
  }

  return NextResponse.json({ ok: true, wines: res.data });
}

/** POST /api/admin/wines — crée un nouveau vin. */
export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  try {
    const body = (await req.json().catch(() => null)) as Partial<WineInput>;
    if (!body?.name || !body?.category || !body?.aoc || body?.price == null) {
      return NextResponse.json(
        { ok: false, error: "Champs requis : nom, couleur, appellation, prix." },
        { status: 400 }
      );
    }

    const slug = body.name ? slugify(body.name) : `vin-${Date.now()}`;
    // S'assurer que le slug est unique
    const existing = await safeDb(() => db.wine.findUnique({ where: { slug } }));
    let finalSlug = slug;
    if (existing.ok && existing.data) {
      finalSlug = `${slug}-${Date.now().toString(36)}`;
    }

    const createRes = await safeDb(() =>
      db.wine.create({
        data: {
          slug: finalSlug,
          name: body.name!,
          chateau: body.chateau || body.name!,
          category: body.category!,
          aoc: body.aoc!,
          price: Number(body.price),
          description: body.description || "",
          image: body.image || "/ldp/wines/placeholder.png",
          blend: body.blend || null,
          blendParts: body.blendParts ?? null,
          millesime: body.millesime || null,
          alcool: body.alcool || null,
          temperature: body.temperature || null,
          garde: body.garde || null,
          degOeil: body.degOeil || null,
          degNez: body.degNez || null,
          degBouche: body.degBouche || null,
          accords: body.accords ?? [],
          featured: body.featured ?? false,
          isSeed: false,
        },
      })
    );

    if (!createRes.ok) {
      return NextResponse.json(
        { ok: false, error: createRes.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, wine: createRes.data }, { status: 201 });
  } catch (err) {
    console.error("[admin/wines POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
