"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import lotus from "../../../public/lotus.svg";

type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

const questions: QuizQuestion[] = [
  {
    id: 1,
    question:
      "According to Srila Prabhupada, what is the real identity of the living entity?",
    options: [
      "We are the material body",
      "We are the mind and intellect",
      "We are eternal spirit souls, servant of Krishna",
      "We are enjoyers of material nature",
    ],
    correctOption: 2,
    explanation:
      "Srila Prabhupada explains that we are eternal spirit souls (atman), fragmental parts of Krishna, and our constitutional position is to serve Him lovingly.",
  },
  {
    id: 2,
    question: "What is the first practical step toward spiritual progress?",
    options: [
      "Collecting scriptural facts",
      "Purifying daily habits and intention",
      "Debating philosophy publicly",
      "Giving up all work immediately",
    ],
    correctOption: 1,
    explanation:
      "Purity in thought, words, and action prepares the heart for genuine realization and steady devotional growth.",
  },
  {
    id: 3,
    question: "Why does association matter in bhakti practice?",
    options: [
      "It creates social status",
      "It removes all difficulties instantly",
      "It shapes consciousness through example and discussion",
      "It replaces personal effort",
    ],
    correctOption: 2,
    explanation:
      "Association with sincere practitioners strengthens conviction, habits, and understanding through living examples.",
  },
  {
    id: 4,
    question: "What is the role of chanting in Krishna consciousness?",
    options: [
      "A symbolic ritual only",
      "A direct process to purify consciousness",
      "An optional practice for advanced devotees",
      "A method to gain mystical powers",
    ],
    correctOption: 1,
    explanation:
      "Chanting the holy name is taught as a direct and practical process to cleanse the heart and awaken devotion.",
  },
  {
    id: 5,
    question: "Which quality best supports steady devotional life?",
    options: ["Restlessness", "Impatience", "Consistency", "Competition"],
    correctOption: 2,
    explanation:
      "Consistent daily practice builds spiritual strength and protects one from fluctuation and distraction.",
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array.from({ length: questions.length }, () => null),
  );
  const [showSummary, setShowSummary] = useState(false);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQuestionIndex];
  const selectedOption = answers[currentQuestionIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctOption;

  const score = useMemo(
    () =>
      answers.reduce(
        (total: number, answer: number | null, index: number) =>
          answer === questions[index].correctOption ? total + 1 : total,
        0,
      ),
    [answers],
  );

  const progressPercentage = Math.round(
    ((currentQuestionIndex ) / totalQuestions) * 100,
  );

  const answeredCount = useMemo(
    () => answers.filter((answer) => answer !== null).length,
    [answers],
  );

  const circleRadius = 30;
  const circleStroke = 7;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const dashOffset =
    circleCircumference - (progressPercentage / 100) * circleCircumference;

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((previous) => {
      const next = [...previous];
      next[currentQuestionIndex] = optionIndex;
      return next;
    });
  };

  const handlePrevious = () => {
    if (showSummary) {
      setShowSummary(false);
      setCurrentQuestionIndex(totalQuestions - 1);
      return;
    }
    setCurrentQuestionIndex((previous) => Math.max(0, previous - 1));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((previous) => previous + 1);
      return;
    }
    setShowSummary(true);
  };

  const handleRestart = () => {
    setAnswers(Array.from({ length: totalQuestions }, () => null));
    setCurrentQuestionIndex(0);
    setShowSummary(false);
  };

  return (
    <main className="min-h-screen bg-[#FCFAF7] px-4 py-8 text-[#3A251B] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Icon or sth */}
            <h1 className="text-3xl font-semibold tracking-tight">
              Wisdom Quiz
            </h1>
          </div>
          <button
            type="button"
            onClick={() => router.push("/wisdom-quiz")}
            className="rounded-xl border border-[#E7DCCF] bg-white px-5 py-2.5 text-sm font-medium text-[#7A665A] transition hover:border-[#D9B77A] hover:text-[#3A251B]"
          >
            Exit Quiz <span aria-hidden="true">✕</span>
          </button>
        </header>

        {showSummary ? (
          <section className="rounded-3xl border border-[#EADFD4] bg-white p-8 shadow-[0_16px_40px_rgba(114,77,49,0.08)]">
            <h2 className="text-3xl font-semibold">Quiz Completed!</h2>
            <p className="mt-3 text-lg text-[#6E5A4F]">
              You scored{" "}
              <span className="font-semibold text-[#3A251B]">{score}</span> out
              of{" "}
              <span className="font-semibold text-[#3A251B]">
                {totalQuestions}
              </span>
              .
            </p>
            <p className="mt-2 text-[#6E5A4F]">
              Answered: {answeredCount}/{totalQuestions}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-xl border border-[#E3D5C7] bg-white px-7 py-3 font-medium text-[#3A251B] transition hover:border-[#D8C2A8]"
              >
                Restart Quiz
              </button>
              <button
                type="button"
                onClick={() => router.push("/wisdom-quiz")}
                className="rounded-xl bg-gradient-to-r from-[#472315] to-[#2C130B] px-7 py-3 font-medium text-white transition hover:opacity-90"
              >
                Back to Dashboard
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="mb-8 flex items-start justify-between gap-5">
              <div className="flex-1">
                <p className="mb-3 text-center text-sm text-[#6E5A4F]">
                  {/* Display chapter title */}
                  📖 Chapter 2: The Importance of Purity in Life
                </p>
                <div className="mx-auto h-2 w-full max-w-2xl overflow-hidden rounded-full bg-[#EEE4D8]">
                  <div
                    className="h-full rounded-full bg-[#F5A623] transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p className="mt-3 text-center text-lg text-[#5A463C]">
                  {currentQuestionIndex + 1} of {totalQuestions} Questions
                </p>
              </div>
              <div className="hidden shrink-0 items-center justify-center md:flex">
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r={circleRadius}
                      fill="none"
                      stroke="#EEE4D8"
                      strokeWidth={circleStroke}
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r={circleRadius}
                      fill="none"
                      stroke="#F5A623"
                      strokeWidth={circleStroke}
                      strokeDasharray={circleCircumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-xl font-semibold leading-none">
                      {progressPercentage}%
                    </p>
                    <p className="text-[10px] text-[#7C685E]">Progress</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-[#EADFD4] bg-white px-4 py-8 shadow-[0_16px_40px_rgba(114,77,49,0.08)] sm:px-8 max-h-[80vh] overflow-y-auto">
              <p className="mx-auto mb-5 w-fit rounded-full bg-[#F7EEDF] px-5 py-2 text-sm font-medium text-[#9A6E43]">
                Question {currentQuestion.id}
              </p>
              <h2 className="mx-auto max-w-3xl text-center text-xl leading-snug font-semibold text-[#341E13]">
                {currentQuestion.question}
              </h2>

              <div className="mx-auto my-4 flex max-w-4xl items-center gap-3 text-[#E3D8CA]">
                <span className="h-px flex-1 bg-[#EEE4D8]" />
                <span className="text-lg">🪷</span>
                <span className="h-px flex-1 bg-[#EEE4D8]" />
              </div>

              <ul className="mx-auto max-w-4xl space-y-4">
                {currentQuestion.options.map((option, index) => {
                  const checked = selectedOption === index;
                  const highlight = checked;
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => handleSelectOption(index)}
                        className={`flex w-full items-center gap-5 rounded-2xl border px-5 py-5 text-left transition ${
                          highlight
                            ? "border-[#F5A623] bg-[#FFF9F0]"
                            : "border-[#E9DFD2] bg-white hover:border-[#E1CFB3]"
                        }`}
                      >
                        <span
                          className={`relative h-6 w-6 shrink-0 rounded-full border ${
                            checked ? "border-[#4C281A]" : "border-[#DCCFBE]"
                          }`}
                        >
                          {checked ? (
                            <span className="absolute inset-1 rounded-full bg-[#4C281A]" />
                          ) : null}
                        </span>
                        <span className="text-lg leading-6 text-[#3A251B]">
                          {option}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {isAnswered ? (
                <div className="relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-[#EFE3D4] bg-[#FFFCF7] p-5">
                  <p className="mb-3 flex items-center gap-2 font-semibold text-[#734B1A]">
                    <span>{isCorrect ? "✨" : "ℹ️"}</span>
                    {isCorrect ? "Correct Answer" : "Review This Concept"}
                  </p>
                  <p className="max-w-3xl text-[15px] leading-7 text-[#5F4B40]">
                    {currentQuestion.explanation}
                  </p>
                  <Image
                    src={lotus}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 h-28 w-28 opacity-20"
                  />
                </div>
              ) : null}

              <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="inline-flex min-w-40 items-center justify-center gap-2 rounded-xl border border-[#E2D6C7] bg-white px-6 py-3 font-medium text-[#493629] transition enabled:hover:border-[#D1B693] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="inline-flex min-w-48 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4D2417] to-[#2E140C] px-6 py-3 font-medium text-white transition enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {currentQuestionIndex === totalQuestions - 1
                    ? "See Result"
                    : "Next Question"}{" "}
                  →
                </button>
              </div>
            </section>

            <footer className="mt-10 text-center text-xl text-[#7A6556]">
              <p>
                “Books are the basis. Preaching is the essence. Purity is the
                power. Utility is the principle.”
              </p>
              <p className="mt-2 text-lg italic">— Srila Prabhupada</p>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}
