import { Sloka, SLOKA_SOURCES } from "@/lib/models/sloka.model";

const FIELDS = [
  "source",
  "reference",
  "devanagari",
  "transliteration",
  "translation",
  "theme",
] as const;

export type SlokaInput = Record<(typeof FIELDS)[number], string>;

export function validateSlokas(items: unknown): string[] {
  if (!Array.isArray(items) || items.length === 0) {
    return [
      'Send a sloka object, an array of slokas, or { "slokas": [ ... ] }',
    ];
  }

  const errors: string[] = [];
  const seen = new Set<string>();

  items.forEach((s: any, i: number) => {
    const label = `Sloka ${i + 1} (${s?.reference ?? "no reference"})`;

    for (const f of FIELDS) {
      if (typeof s?.[f] !== "string" || !s[f].trim())
        errors.push(`${label}: missing ${f}`);
    }

    if (s?.source && !(SLOKA_SOURCES as readonly string[]).includes(s.source)) {
      errors.push(
        `${label}: source must be one of ${SLOKA_SOURCES.join(", ")}`,
      );
    }

    const ref = typeof s?.reference === "string" ? s.reference.trim() : "";
    if (ref) {
      if (seen.has(ref))
        errors.push(`${label}: duplicate reference in this request`);
      seen.add(ref);
    }
  });

  return errors;
}

export async function upsertSlokas(items: SlokaInput[]) {
  const result = await Sloka.bulkWrite(
    items.map((s) => {
      // only known fields are written, anything extra in the request is ignored
      const doc = Object.fromEntries(FIELDS.map((f) => [f, s[f].trim()]));
      return {
        updateOne: {
          filter: { reference: doc.reference },
          update: { $set: doc },
          upsert: true,
        },
      };
    }),
  );

  return {
    total: items.length,
    created: result.upsertedCount,
    updated: result.modifiedCount,
  };
}
