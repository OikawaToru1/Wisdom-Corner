// "use client";

// import { useState, useEffect } from "react";
// import { useParams } from "next/navigation";

// export default function QuizPage() {
//     const {id , chapterId} = useParams<{id: string, chapterId: string}>();
//     useEffect(() => {
//         console.log("Book ID:", id);
//         console.log("Chapter ID:", chapterId);

//         fetch(`/api/books/${id}/chapters/${chapterId}`)
//             .then((res) => res.json())
//             .then((data) => {
//                 console.log("Chapter data:", data);
//             })
//             .catch((error) => {
//                 console.error("Error fetching chapter data:", error);
//             });
//     }, [id, chapterId]);
//     return(
//         <div className="mx-auto max-w-4xl p-6">
//             <h1 className="text-2xl font-bold mb-4">Quiz for Chapter {chapterId} of Book {id}</h1>
//             <p>This is where the quiz content will go.</p>
//             <p>Chapter ID: {chapterId}</p>
//             <p>Book ID: {id}</p>
//         </div>
//     );
// }

"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  Check,
  X,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Trophy,
  HelpCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

type ApiQuestion = {
  _id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
};

type ApiChapter = {
  _id: string;
  number: number;
  title: string;
  bookId: { _id: string; title: string } | string;
  questions: ApiQuestion[];
};

type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

export default function QuizPage() {
  const router = useRouter();
  const { id, chapterId } = useParams<{ id: string; chapterId: string }>();

  const [chapter, setChapter] = useState<ApiChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  // ---- Fetch chapter ----
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/books/${id}/chapters/${chapterId}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok)
          throw new Error(json.message ?? `Request failed (${res.status})`);

        const data: ApiChapter = json.data;
        setChapter(data);
        setAnswers(Array.from({ length: data.questions.length }, () => null));
        setCurrentQuestionIndex(0);
        setShowSummary(false);
      } catch (err: any) {
        if (err.name !== "AbortError")
          setError(err.message ?? "Something went wrong");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [chapterId]);

  // ---- Convert API shape (correctAnswer string) to UI shape (correctOption index) ----
  const questions: QuizQuestion[] = useMemo(
    () =>
      (chapter?.questions ?? []).map((q) => ({
        id: q._id,
        question: q.text,
        options: q.options,
        correctOption: q.options.indexOf(q.correctAnswer),
        explanation: q.explanation ?? "",
      })),
    [chapter],
  );

  const totalQuestions = questions.length;
  const currentQuestion: QuizQuestion | undefined =
    questions[currentQuestionIndex];
  const selectedOption = answers[currentQuestionIndex] ?? null;
  const isAnswered = selectedOption !== null;
  const isCorrect = currentQuestion
    ? selectedOption === currentQuestion.correctOption
    : false;

  const score = useMemo(
    () =>
      answers.reduce<number>(
        (total, answer, index) =>
          questions[index] && answer === questions[index].correctOption
            ? total + 1
            : total,
        0,
      ),
    [answers, questions],
  );

  const progressPercentage = totalQuestions
    ? Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)
    : 0;

  const bookId = typeof chapter?.bookId === "object" ? chapter.bookId._id : id;
  const bookTitle =
    typeof chapter?.bookId === "object" ? chapter.bookId.title : "";
  const backToBook = () => router.push(`/wisdom-quiz/books/${bookId}`);

  // Avoid "Chapter 1: Chapter 1: ..." if the stored title already has the prefix
  const chapterLabel = chapter
    ? /^chapter\s*\d+/i.test(chapter.title)
      ? chapter.title
      : `Chapter ${chapter.number}: ${chapter.title}`
    : "";

  // ---- Handlers ----
  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (isAnswered) return;
      setAnswers((previous) => {
        const next = [...previous];
        next[currentQuestionIndex] = optionIndex;
        return next;
      });
    },
    [isAnswered, currentQuestionIndex],
  );

  const handlePrevious = useCallback(() => {
    if (showSummary) {
      setShowSummary(false);
      setCurrentQuestionIndex(totalQuestions - 1);
      return;
    }
    setCurrentQuestionIndex((previous) => Math.max(0, previous - 1));
  }, [showSummary, totalQuestions]);

  const handleNext = useCallback(() => {
    if (!isAnswered && !showSummary) return;
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((previous) => previous + 1);
      return;
    }
    setShowSummary(true);
  }, [isAnswered, showSummary, currentQuestionIndex, totalQuestions]);

  const handleRestart = () => {
    setAnswers(Array.from({ length: totalQuestions }, () => null));
    setCurrentQuestionIndex(0);
    setShowSummary(false);
  };

  // ---- Keyboard shortcuts ----
  useEffect(() => {
    if (!currentQuestion) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (showSummary) return;

      if (e.key === "ArrowRight" || e.key === "Enter") {
        if (isAnswered) handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const optionIndex = parseInt(e.key, 10) - 1;
        if (optionIndex < currentQuestion.options.length) {
          handleSelectOption(optionIndex);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentQuestion,
    isAnswered,
    showSummary,
    handleNext,
    handlePrevious,
    handleSelectOption,
  ]);

  const getScoreBadge = () => {
    const percentage = (score / totalQuestions) * 100;
    if (percentage === 100)
      return {
        label: "Perfect Score! Pure Wisdom 🌟",
        color: "text-amber-600 bg-amber-50 border-amber-200",
      };
    if (percentage >= 80)
      return {
        label: "Great Job! Keep Learning 📖",
        color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      };
    if (percentage >= 50)
      return {
        label: "Good Effort! Review & Retry 💪",
        color: "text-blue-600 bg-blue-50 border-blue-200",
      };
    return {
      label: "Needs Practice 🌿",
      color: "text-gray-600 bg-gray-50 border-gray-200",
    };
  };

  // ---- Loading / error / empty states (after all hooks) ----
  const stateShell = (content: React.ReactNode) => (
    <main className="min-h-screen bg-[#FCFAF7] px-4 py-8 text-[#2B211C] flex items-center justify-center">
      <div className="text-center space-y-4">{content}</div>
    </main>
  );

  if (loading)
    return stateShell(<p className="text-[#55473F]">Loading quiz...</p>);

  if (error)
    return stateShell(
      <>
        <p className="text-rose-600">Error: {error}</p>
        <button
          onClick={() => router.push("/wisdom-quiz/books")}
          className="rounded-xl bg-[#4A2316] px-5 py-2 text-sm font-semibold text-white"
        >
          Back to books
        </button>
      </>,
    );

  if (!chapter || totalQuestions === 0 || !currentQuestion)
    return stateShell(
      <>
        <p className="text-[#55473F]">This chapter has no questions yet.</p>
        <button
          onClick={backToBook}
          className="rounded-xl bg-[#4A2316] px-5 py-2 text-sm font-semibold text-white"
        >
          Back to book
        </button>
      </>,
    );

  return (
    <main className="min-h-screen bg-[#FCFAF7] px-4 py-8 text-[#2B211C] sm:px-6 lg:px-10 flex flex-col justify-between select-none">
      <div className="mx-auto w-full max-w-4xl">
        {/* Top Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
              Wisdom Quiz
            </h1>
            {bookTitle && (
              <p className="text-xs sm:text-sm text-[#8E8077]">{bookTitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={backToBook}
            className="rounded-xl border border-[#ECE6DD] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#55473F] hover:border-[#F6B73C] hover:text-[#4A2316] transition-colors cursor-pointer"
          >
            Exit Quiz{" "}
            <span aria-hidden="true" className="ml-1">
              ✕
            </span>
          </button>
        </header>

        {showSummary ? (
          <section className="rounded-3xl border border-[#ECE6DD] bg-white p-6 sm:p-10 shadow-sm text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-[#F6B73C]/20 rounded-full flex items-center justify-center text-[#4A2316]">
              <Trophy className="w-8 h-8 text-[#F6B73C]" />
            </div>

            <div className="space-y-1">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getScoreBadge().color}`}
              >
                {getScoreBadge().label}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
                Quiz Completed!
              </h2>
            </div>

            <div className="p-6 bg-[#FCFAF7] rounded-2xl border border-[#ECE6DD] max-w-sm mx-auto space-y-2">
              <p className="text-4xl font-bold text-[#4A2316]">
                {score}{" "}
                <span className="text-lg font-normal text-[#8E8077]">
                  / {totalQuestions}
                </span>
              </p>
              <p className="text-xs font-semibold text-[#55473F]">
                Accuracy: {Math.round((score / totalQuestions) * 100)}%
              </p>
            </div>

            <div className="max-w-md mx-auto pt-2 space-y-2 text-left">
              <p className="text-xs font-bold uppercase text-[#8E8077] tracking-wider mb-2">
                Question Breakdown
              </p>
              {questions.map((q, idx) => {
                const isUserCorrect = answers[idx] === q.correctOption;
                return (
                  <div
                    key={q.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-xs"
                  >
                    <span className="font-medium text-[#2B211C] truncate max-w-[240px]">
                      {idx + 1}. {q.question}
                    </span>
                    {isUserCorrect ? (
                      <span className="flex items-center gap-1 text-emerald-600 font-bold shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-500 font-bold shrink-0">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-xl border border-[#ECE6DD] bg-white px-6 py-3 font-semibold text-[#2B211C] hover:bg-[#F8F4EE] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Restart Quiz
              </button>
              <button
                type="button"
                onClick={backToBook}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4A2316] hover:bg-[#5D2E1D] px-6 py-3 font-semibold text-white transition-colors cursor-pointer"
              >
                Back to Book
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Progress */}
            <section className="mb-6">
              <p className="mb-2 text-center text-xs sm:text-sm font-semibold text-[#55473F] flex items-center justify-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#F6B73C]" />
                {chapterLabel}
              </p>
              <div className="mx-auto h-2.5 w-full max-w-xl overflow-hidden rounded-full bg-[#ECE6DD]">
                <div
                  className="h-full rounded-full bg-[#F6B73C] transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="mt-2 text-center text-xs font-semibold text-[#8E8077]">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </p>
            </section>

            {/* Question Card */}
            <section className="rounded-3xl border border-[#ECE6DD] bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex justify-between items-center mb-4">
                <span className="rounded-full bg-[#FFF1DD] px-3.5 py-1 text-xs font-bold text-[#4A2316]">
                  Question {currentQuestionIndex + 1}
                </span>
                <span className="text-xs text-[#8E8077] hidden sm:block">
                  Press 1-4 to select answer
                </span>
              </div>

              <h2 className="mx-auto max-w-2xl text-center text-lg sm:text-xl font-bold leading-snug text-[#2B211C] mb-6">
                {currentQuestion.question}
              </h2>

              <ul className="mx-auto max-w-2xl space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedOption === index;
                  const isCorrectOption =
                    index === currentQuestion.correctOption;

                  let borderStyle =
                    "border-[#ECE6DD] bg-white hover:border-[#F6B73C]";
                  let badgeBg = "bg-[#F8F4EE] text-[#55473F]";

                  if (isAnswered) {
                    if (isCorrectOption) {
                      borderStyle =
                        "border-emerald-500 bg-emerald-50/60 text-emerald-950 font-medium";
                      badgeBg = "bg-emerald-500 text-white";
                    } else if (isSelected && !isCorrect) {
                      borderStyle =
                        "border-rose-400 bg-rose-50/60 text-rose-950";
                      badgeBg = "bg-rose-500 text-white";
                    } else {
                      borderStyle = "border-[#ECE6DD] opacity-50";
                    }
                  }

                  return (
                    <li key={index}>
                      <button
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(index)}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                          isAnswered ? "cursor-default" : "cursor-pointer"
                        } ${borderStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${badgeBg}`}
                          >
                            {index + 1}
                          </span>
                          <span className="text-sm sm:text-base leading-snug">
                            {option}
                          </span>
                        </div>

                        <span className="shrink-0 ml-2">
                          {isAnswered && isCorrectOption && (
                            <Check className="w-5 h-5 text-emerald-600 stroke-[3]" />
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <X className="w-5 h-5 text-rose-500 stroke-[3]" />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Explanation */}
              {isAnswered && (
                <div className="relative mx-auto mt-6 max-w-2xl overflow-hidden rounded-2xl border border-[#ECE6DD] bg-[#FFFBF5] p-5">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4A2316]">
                    <HelpCircle className="w-4 h-4 text-[#F6B73C]" />
                    <span>
                      {isCorrect ? "✨ Correct Answer" : "ℹ️ Explanation"}
                    </span>
                  </p>
                  {currentQuestion.explanation && (
                    <p className="text-sm leading-relaxed text-[#55473F] relative z-10">
                      {currentQuestion.explanation}
                    </p>
                  )}
                  <Image
                    src="/lotus.svg"
                    alt=""
                    aria-hidden="true"
                    width={96}
                    height={96}
                    className="pointer-events-none absolute -right-2 -bottom-2 h-24 w-24 opacity-10 select-none"
                  />
                </div>
              )}

              {/* Navigation */}
              <div className="mx-auto mt-8 flex max-w-2xl items-center justify-between gap-4 pt-4 border-t border-[#ECE6DD]">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#ECE6DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#55473F] hover:bg-[#F8F4EE] disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4A2316] hover:bg-[#5D2E1D] px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {currentQuestionIndex === totalQuestions - 1
                    ? "See Results"
                    : "Next Question"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          </>
        )}
      </div>

      {!showSummary && (
        <footer className="mt-10 text-center text-xs sm:text-sm text-[#8E8077] py-4">
          <p className="italic">
            &ldquo;Books are the basis. Preaching is the essence. Purity is the
            power. Utility is the principle.&rdquo;
          </p>
          <p className="mt-1 font-semibold text-[#4A2316] not-italic">
            — Srila Prabhupada
          </p>
        </footer>
      )}
    </main>
  );
}