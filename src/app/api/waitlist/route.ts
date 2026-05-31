import { NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation/waitlist-schema";

export async function POST(request: Request) {
  const parsed = waitlistSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Les informations envoyées ne sont pas valides." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "La collecte des inscriptions n’est pas encore configurée." },
      { status: 503 },
    );
  }

  const response = await fetch(webhookUrl, {
    body: JSON.stringify({
      ...parsed.data,
      source: "website_waitlist",
      submittedAt: new Date().toISOString(),
    }),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Impossible d’enregistrer cette inscription." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
