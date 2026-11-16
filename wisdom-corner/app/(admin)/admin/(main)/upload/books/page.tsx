"use client";

import { useState } from "react";

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

interface QuestionInput {
  text: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

interface ChapterInput {
  number: number;
  title: string;
  questions: QuestionInput[];
}

interface BookInput {
  title: string;
  author: string;
  description: string;
  image: string;
  level: (typeof LEVELS)[number];
  chapters: ChapterInput[];
}

const createEmptyQuestion = (): QuestionInput => ({
  text: "",
  options: ["", "", "", ""],
  correctAnswer: "",
  explanation: "",
});

const createEmptyChapter = (num: number): ChapterInput => ({
  number: num,
  title: "",
  questions: [createEmptyQuestion()],
});

const createEmptyBook = (): BookInput => ({
  title: "",
  author: "Srila Prabhupada",
  description: "",
  image: "",
  level: "Beginner",
  chapters: [createEmptyChapter(1)],
});

const JSON_EXAMPLE = `{
  "books": [
    {
      "title": "On the Way to Krishna",
      "author": "Srila Prabhupada",
      "description": "An accessible introduction to bhakti-yoga and understanding the self.",
      "image": "/images/books/on-the-way-to-krishna.jpg",
      "level": "Beginner",
      "chapters": [
        {
          "number": 1,
          "title": "The Supreme Destination",
          "questions": [
            {
              "text": "What is the constitutional position of the living entity?",
              "options": [
                "Eternal servant of Krishna",
                "Temporary material body",
                "Independent creator",
                "Formless void"
              ],
              "correctAnswer": "Eternal servant of Krishna",
              "explanation": "In Caitanya-caritamrta, it is stated: jivera 'svarupa' haya — krsnera 'nitya-dasa'."
            }
          ]
        }
      ]
    }
  ]
}`;

export default function UploadBooksPage() {
  const [mode, setMode] = useState<"form" | "json">("form");
  const [book, setBook] = useState<BookInput>(createEmptyBook());
  const [jsonText, setJsonText] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; lines: string[] } | null>(
    null,
  );

  // --- Book Field Updaters ---
  function updateBook<K extends keyof BookInput>(
    field: K,
    value: BookInput[K],
  ) {
    setBook((prev) => ({ ...prev, [field]: value }));
  }

  // --- Chapter Updaters ---
  function addChapter() {
    setBook((prev) => ({
      ...prev,
      chapters: [
        ...prev.chapters,
        createEmptyChapter(prev.chapters.length + 1),
      ],
    }));
  }

  function removeChapter(cIdx: number) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.filter((_, i) => i !== cIdx),
    }));
  }

  function updateChapter<K extends keyof ChapterInput>(
    cIdx: number,
    field: K,
    value: ChapterInput[K],
  ) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) =>
        i === cIdx ? { ...ch, [field]: value } : ch,
      ),
    }));
  }

  // --- Question Updaters ---
  function addQuestion(cIdx: number) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) =>
        i === cIdx
          ? { ...ch, questions: [...ch.questions, createEmptyQuestion()] }
          : ch,
      ),
    }));
  }

  function removeQuestion(cIdx: number, qIdx: number) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) =>
        i === cIdx
          ? { ...ch, questions: ch.questions.filter((_, j) => j !== qIdx) }
          : ch,
      ),
    }));
  }

  function updateQuestion(
    cIdx: number,
    qIdx: number,
    field: "text" | "correctAnswer" | "explanation",
    value: string,
  ) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) => {
        if (i !== cIdx) return ch;
        return {
          ...ch,
          questions: ch.questions.map((q, j) =>
            j === qIdx ? { ...q, [field]: value } : q,
          ),
        };
      }),
    }));
  }

  function updateOption(
    cIdx: number,
    qIdx: number,
    optIdx: number,
    value: string,
  ) {
    setBook((prev) => ({
      ...prev,
      chapters: prev.chapters.map((ch, i) => {
        if (i !== cIdx) return ch;
        return {
          ...ch,
          questions: ch.questions.map((q, j) => {
            if (j !== qIdx) return q;
            const nextOptions = [...q.options] as [
              string,
              string,
              string,
              string,
            ];
            const prevOptionVal = nextOptions[optIdx];
            nextOptions[optIdx] = value;
            // Keep correctAnswer synced if user edits the selected option text
            const nextCorrect =
              q.correctAnswer === prevOptionVal ? value : q.correctAnswer;
            return { ...q, options: nextOptions, correctAnswer: nextCorrect };
          }),
        };
      }),
    }));
  }

  // --- Submit Handler ---
  async function send(payload: unknown) {
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/books/upload", {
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

      const { booksCount, chaptersCount, questionsCount } = json.data;
      setResult({
        ok: true,
        lines: [
          `Saved ${booksCount} book(s), ${chaptersCount} chapter(s), and ${questionsCount} question(s).`,
        ],
      });

      if (mode === "form") {
        setBook(createEmptyBook());
      }
    } catch {
      setResult({ ok: false, lines: ["Could not reach the server."] });
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (mode === "form") {
      // Clean out blank options before sending
      const cleanedBook = {
        ...book,
        chapters: book.chapters.map((ch) => ({
          ...ch,
          questions: ch.questions.map((q) => ({
            ...q,
            options: q.options.map((o) => o.trim()).filter(Boolean),
          })),
        })),
      };
      send({ books: [cleanedBook] });
      return;
    }

    let payload: unknown;
    try {
      const parsed = JSON.parse(jsonText);
      // Accept either { books: [...] }, a single book object, or an array of books
      payload = Array.isArray(parsed)
        ? { books: parsed }
        : parsed.books
          ? parsed
          : { books: [parsed] };
    } catch {
      setResult({
        ok: false,
        lines: [
          "That isn't valid JSON. Make sure quotes are escaped properly and there are no trailing commas.",
        ],
      });
      return;
    }

    send(payload);
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-[#DECFC0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#36251B]";

  return (
    <main className="min-h-screen bg-[#FAF6F0] p-6 text-[#36251B]">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-1 text-2xl font-bold">Add Books &amp; Chapters</h1>
        <p className="mb-5 text-sm text-[#8C7A6B]">
          Create books along with their chapters and quiz questions in a single
          upload.
        </p>

        {/* Mode Toggle */}
        <div className="mb-6 inline-flex rounded-full border border-[#DECFC0] bg-[#EFE8DD] p-1 text-xs">
          {(["form", "json"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setResult(null);
              }}
              className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                mode === m ? "bg-[#36251B] text-[#FAF6F0]" : "text-[#8C7A6B]"
              }`}
            >
              {m === "form"
                ? "One book + chapters (form)"
                : "Bulk books & chapters (JSON)"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === "form" ? (
            <>
              {/* Book Details Card */}
              <section className="space-y-4 rounded-xl border border-[#DECFC0] bg-[#F5EFE6]/70 p-5">
                <h2 className="text-base font-bold">Book Details</h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Book Title *
                    <input
                      required
                      className={inputClass}
                      placeholder="Bhagavad-gītā As It Is"
                      value={book.title}
                      onChange={(e) => updateBook("title", e.target.value)}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Author
                    <input
                      className={inputClass}
                      placeholder="Srila Prabhupada"
                      value={book.author}
                      onChange={(e) => updateBook("author", e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Cover Image URL *
                    <input
                      required
                      className={inputClass}
                      placeholder="/images/books/gita.jpg"
                      value={book.image}
                      onChange={(e) => updateBook("image", e.target.value)}
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Difficulty Level *
                    <select
                      className={inputClass}
                      value={book.level}
                      onChange={(e) =>
                        updateBook(
                          "level",
                          e.target.value as (typeof LEVELS)[number],
                        )
                      }
                    >
                      {LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block text-sm font-medium">
                  Description *
                  <textarea
                    required
                    rows={3}
                    className={inputClass}
                    placeholder="Brief overview of the book..."
                    value={book.description}
                    onChange={(e) => updateBook("description", e.target.value)}
                  />
                </label>
              </section>

              {/* Chapters List */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">
                    Chapters ({book.chapters.length})
                  </h2>
                  <button
                    type="button"
                    onClick={addChapter}
                    className="rounded-lg border border-[#36251B] px-3 py-1.5 text-xs font-semibold hover:bg-[#EFE8DD]"
                  >
                    + Add Chapter
                  </button>
                </div>

                {book.chapters.map((chapter, cIdx) => (
                  <div
                    key={cIdx}
                    className="space-y-4 rounded-xl border border-[#DECFC0] bg-white/80 p-5"
                  >
                    <div className="flex items-center justify-between border-b border-[#EFE8DD] pb-2">
                      <span className="text-sm font-bold">
                        Chapter #{cIdx + 1}
                      </span>
                      {book.chapters.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeChapter(cIdx)}
                          className="text-xs font-medium text-rose-700 hover:underline"
                        >
                          Remove Chapter
                        </button>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-4">
                      <label className="block text-sm font-medium">
                        Number *
                        <input
                          required
                          type="number"
                          min={1}
                          className={inputClass}
                          value={chapter.number}
                          onChange={(e) =>
                            updateChapter(
                              cIdx,
                              "number",
                              Number(e.target.value),
                            )
                          }
                        />
                      </label>

                      <label className="block text-sm font-medium sm:col-span-3">
                        Chapter Title *
                        <input
                          required
                          className={inputClass}
                          placeholder="Observing the Armies on the Battlefield of Kurukṣetra"
                          value={chapter.title}
                          onChange={(e) =>
                            updateChapter(cIdx, "title", e.target.value)
                          }
                        />
                      </label>
                    </div>

                    {/* Questions Inside Chapter */}
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wide text-[#8C7A6B]">
                          Quiz Questions ({chapter.questions.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addQuestion(cIdx)}
                          className="rounded-md bg-[#EFE8DD] px-2.5 py-1 text-xs font-semibold hover:bg-[#DECFC0]"
                        >
                          + Add Question
                        </button>
                      </div>

                      {chapter.questions.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="space-y-3 rounded-lg border border-[#DECFC0] bg-[#FAF6F0] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">
                              Question {qIdx + 1}
                            </span>
                            {chapter.questions.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeQuestion(cIdx, qIdx)}
                                className="text-xs text-rose-700 hover:underline"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <label className="block text-xs font-medium">
                            Question Text *
                            <input
                              required
                              className={inputClass}
                              placeholder="Who spoke the Bhagavad-gītā?"
                              value={q.text}
                              onChange={(e) =>
                                updateQuestion(
                                  cIdx,
                                  qIdx,
                                  "text",
                                  e.target.value,
                                )
                              }
                            />
                          </label>

                          {/* 4 Options + Radio to pick Correct Answer */}
                          <div className="space-y-2">
                            <span className="block text-xs font-medium">
                              Options * (Select the radio button for the correct
                              answer)
                            </span>
                            {q.options.map((opt, optIdx) => (
                              <div
                                key={optIdx}
                                className="flex items-center gap-2"
                              >
                                <input
                                  type="radio"
                                  name={`correct-${cIdx}-${qIdx}`}
                                  required
                                  checked={
                                    opt.trim() !== "" && q.correctAnswer === opt
                                  }
                                  onChange={() =>
                                    updateQuestion(
                                      cIdx,
                                      qIdx,
                                      "correctAnswer",
                                      opt,
                                    )
                                  }
                                  title="Mark as correct answer"
                                  className="h-4 w-4 accent-[#36251B]"
                                />
                                <input
                                  required={optIdx < 2}
                                  className="w-full rounded-lg border border-[#DECFC0] bg-white px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#36251B]"
                                  placeholder={`Option ${optIdx + 1}`}
                                  value={opt}
                                  onChange={(e) =>
                                    updateOption(
                                      cIdx,
                                      qIdx,
                                      optIdx,
                                      e.target.value,
                                    )
                                  }
                                />
                              </div>
                            ))}
                          </div>

                          <label className="block text-xs font-medium">
                            Explanation (Optional)
                            <textarea
                              rows={2}
                              className={inputClass}
                              placeholder="Why this answer is correct..."
                              value={q.explanation}
                              onChange={(e) =>
                                updateQuestion(
                                  cIdx,
                                  qIdx,
                                  "explanation",
                                  e.target.value,
                                )
                              }
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            </>
          ) : (
            /* Bulk JSON Mode */
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Paste Books &amp; Chapters JSON
                </label>
                <button
                  type="button"
                  onClick={() => setJsonText(JSON_EXAMPLE)}
                  className="text-xs font-semibold text-[#8C7A6B] underline hover:text-[#36251B]"
                >
                  Load Example Template
                </button>
              </div>
              <textarea
                rows={18}
                className={`${inputClass} font-mono text-xs`}
                placeholder={JSON_EXAMPLE}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
              />
            </div>
          )}

          {/* Admin Key */}
          <label className="block text-sm font-medium">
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
            className="rounded-lg bg-[#36251B] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save Books & Chapters"}
          </button>
        </form>

        {/* Status Banner */}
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
