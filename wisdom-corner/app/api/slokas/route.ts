import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Sloka } from "@/lib/models/sloka.model";
import { validateSlokas, upsertSlokas } from "@/lib/sloka.services";

export const dynamic = "force-dynamic"; // always read fresh data, never a cached copy

// GET /api/slokas  →  { message, data: Sloka[] }
export async function GET() {
  try {
    await connectDB();
    const docs = await Sloka.find({}).sort({ createdAt: 1 }).lean().exec();

    // shape each document exactly like the frontend `Sloka` interface
    const data = docs.map((d: any) => ({
      id: String(d._id),
      source: d.source,
      reference: d.reference,
      devanagari: d.devanagari,
      transliteration: d.transliteration,
      translation: d.translation,
      theme: d.theme,
    }));

    return NextResponse.json({ message: "Slokas fetched successfully", data });
  } catch (error) {
    console.error("Error fetching slokas:", error);
    return NextResponse.json(
      { message: "Failed to fetch slokas" },
      { status: 500 },
    );
  }
}

// POST /api/slokas  →  one sloka, an array, or { slokas: [...] }
export async function POST(request: Request) {
  // Optional guard: if ADMIN_API_KEY is set in .env.local, the request must send it
  const adminKey = process.env.ADMIN_API_KEY;
  if (adminKey && request.headers.get("x-admin-key") !== adminKey) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { message: "Body must be valid JSON" },
      { status: 400 },
    );
  }

  const items = Array.isArray(body)
    ? body
    : Array.isArray(body.slokas)
      ? body.slokas
      : [body];

  const errors = validateSlokas(items);
  if (errors.length > 0) {
    return NextResponse.json(
      { message: "Validation failed", errors },
      { status: 400 },
    );
  }

  try {
    await connectDB();
    const summary = await upsertSlokas(items);
    return NextResponse.json(
      { message: "Slokas saved", data: summary },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error saving slokas:", error);
    return NextResponse.json(
      { message: "Failed to save slokas" },
      { status: 500 },
    );
  }
}
