import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, safeDb } from "@/lib/api-helpers";

/** GET /api/admin/messages — liste les messages de contact.
 *  Query : ?archived=true|false
 */
export async function GET(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard) return guard;

  const url = new URL(req.url);
  const archived = url.searchParams.get("archived") === "true";

  const res = await safeDb(() =>
    db.message.findMany({
      where: { archived },
      orderBy: { createdAt: "desc" },
    })
  );

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: res.error, messages: [] });
  }
  return NextResponse.json({ ok: true, messages: res.data });
}
