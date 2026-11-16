"use client";

import { useState } from "react";

const SOURCES = ["Bhagavad-gītā", "Śrīmad-Bhāgavatam"] as const;

const EMPTY = {
  source: SOURCES[0] as string,
  reference: "",
  devanagari: "",
  transliteration: "",
  translation: "",
  theme: "",
};

const JSON_EXAMPLE = `{
  "slokas": [
    {
      "source": "Bhagavad-gītā",
      "reference": "Bhagavad-gītā 2.13",
      "devanagari": "...",
      "transliteration": "...",
      "translation": "...",
      "theme": "Eternal Soul & Reincarnation"
    }
  ]
}`;

export default function UploadSlokaPage() {
  const [mode, setMode] = useState<"form" | "json">("form");
  const [form, setForm] = useState(EMPTY);
  const [jsonText, setJsonText] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; lines: string[] } | null>(
    null,
  );

  function update(field: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function send(payload: unknown) {
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/slokas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(adminKey ? { "x-admin-key": adminKey } : {}),
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setResult({
          ok: false,
          lines: json.errors ?? [json.message ?? `Failed (${res.status})`],
        });
        return;
      }

      const { total, created, updated } = json.data;
      setResult({
        ok: true,
        lines: [
          `Saved ${total} śloka(s): ${created} created, ${updated} updated.`,
        ],
      });
      if (mode === "form") setForm(EMPTY);
    } catch {
      setResult({ ok: false, lines: ["Could not reach the server."] });
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (mode === "form") {
      send(form);
      return;
    }

    let payload: unknown;
    try {
      payload = JSON.parse(jsonText);
    } catch {
      setResult({
        ok: false,
        lines: [
          "That isn't valid JSON. Line breaks inside a verse must be written as \\n, not typed as a real new line.",
        ],
      });
      return;
    }
    send(payload);
  }

  const inputClass =
    "w-full rounded-lg border border-[#DECFC0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#36251B]";

  return (
    <main className="min-h-screen bg-[#FAF6F0] p-6 text-[#36251B]">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-1 text-2xl font-bold">Add Ślokas</h1>
        <p className="mb-5 text-sm text-[#8C7A6B]">
          Saving a verse with an existing reference updates it instead of
          duplicating it.
        </p>

        <div className="mb-5 inline-flex rounded-full border border-[#DECFC0] bg-[#EFE8DD] p-1 text-xs">
          {(["form", "json"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setResult(null);
              }}
              className={`rounded-full px-4 py-1.5 ${
                mode === m ? "bg-[#36251B] text-[#FAF6F0]" : "text-[#8C7A6B]"
              }`}
            >
              {m === "form" ? "One śloka (form)" : "Many ślokas (JSON)"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "form" ? (
            <>
              <label className="block text-sm">
                Source
                <select
                  className={inputClass}
                  value={form.source}
                  onChange={(e) => update("source", e.target.value)}
                >
                  {SOURCES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                Reference
                <input
                  className={inputClass}
                  placeholder="Bhagavad-gītā 2.13"
                  value={form.reference}
                  onChange={(e) => update("reference", e.target.value)}
                />
              </label>

              <label className="block text-sm">
                Devanagari (press Enter for a new line)
                <textarea
                  rows={3}
                  className={inputClass}
                  value={form.devanagari}
                  onChange={(e) => update("devanagari", e.target.value)}
                />
              </label>

              <label className="block text-sm">
                Transliteration
                <textarea
                  rows={3}
                  className={inputClass}
                  value={form.transliteration}
                  onChange={(e) => update("transliteration", e.target.value)}
                />
              </label>

              <label className="block text-sm">
                Translation
                <textarea
                  rows={3}
                  className={inputClass}
                  value={form.translation}
                  onChange={(e) => update("translation", e.target.value)}
                />
              </label>

              <label className="block text-sm">
                Theme
                <input
                  className={inputClass}
                  placeholder="Surrender & Refuge"
                  value={form.theme}
                  onChange={(e) => update("theme", e.target.value)}
                />
              </label>
            </>
          ) : (
            <label className="block text-sm">
              Paste JSON
              <textarea
                rows={16}
                className={`${inputClass} font-mono text-xs`}
                placeholder={JSON_EXAMPLE}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
              />
            </label>
          )}

          <label className="block text-sm">
            Admin key (only needed if ADMIN_API_KEY is set)
            <input
              type="password"
              className={inputClass}
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-[#36251B] px-5 py-2 text-sm text-[#FAF6F0] disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save"}
          </button>
        </form>

        {result && (
          <div
            className={`mt-5 rounded-lg border p-4 text-sm ${
              result.ok
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-rose-300 bg-rose-50 text-rose-900"
            }`}
          >
            {result.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
