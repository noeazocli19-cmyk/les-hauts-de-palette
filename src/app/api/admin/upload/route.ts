import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-helpers";
import { promises as fs } from "fs";
import path from "path";

/** POST /api/admin/upload — téléverse une image de bouteille.
 *  Body : multipart/form-data avec champ `file`.
 *  Retourne le chemin public de l'image (ex. "/uploads/wines/xxx.jpg").
 */
export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Aucun fichier reçu." },
        { status: 400 }
      );
    }

    // Validation type / taille
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { ok: false, error: "Format non supporté. Utilisez JPG, PNG, WebP, AVIF ou GIF." },
        { status: 400 }
      );
    }
    const maxSize = 8 * 1024 * 1024; // 8 Mo
    if (file.size > maxSize) {
      return NextResponse.json(
        { ok: false, error: "Image trop volumineuse (max 8 Mo)." },
        { status: 400 }
      );
    }

    const ext = file.type.split("/")[1] || "jpg";
    const filename = `vin-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", "wines");
    await fs.mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, filename), buffer);

    const publicPath = `/uploads/wines/${filename}`;
    return NextResponse.json({ ok: true, path: publicPath }, { status: 201 });
  } catch (err) {
    console.error("[admin/upload] error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur lors du téléversement." },
      { status: 500 }
    );
  }
}
