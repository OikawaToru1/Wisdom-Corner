"use client";

import React, { useState } from "react";

const questions = [
  {
    id: 1,
    question:
      "What is the essence of wisdom according to ancient philosophers?",
    options: [
      "Accumulating knowledge",
      "Understanding the nature of reality",
      "Achieving material success",
      "Following societal norms",
    ],
    answer: "Understanding the nature of reality",
  },
  {
    id: 2,
    question: "Perfect Question Perfect Answer is written by which author?",
    options: [
      "A.C. Bhaktivedanta Swami Prabhupada",
      "J.K. Rowling",
      "George Orwell",
      "Mark Twain",
    ],
    answer: "A.C. Bhaktivedanta Swami Prabhupada",
  },
  {
    id: 3,
    question: "What is the main theme of Perfect Question Perfect Answer?",
    options: [
      "The philosophy of Krishna consciousness",
      "The history of ancient civilizations",
      "The principles of modern science",
      "The art of storytelling",
    ],
    answer: "The philosophy of Krishna consciousness",
  },
  {
    id: 4,
    question: "According to the book, what is the ultimate goal of life?",
    options: [
      "Material wealth",
      "Spiritual enlightenment",
      "Social recognition",
      "Physical health",
    ],
    answer: "Spiritual enlightenment",
  },
  {
    id: 5,
    question:
      "What is the significance of purity in the teachings of Srila Prabhupada?",
    options: [
      "It is a means to achieve material success",
      "It is essential for spiritual progress",
      "It is a social convention",
      "It is irrelevant to spiritual life",
    ],
    answer: "It is essential for spiritual progress",
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);

  const handleOptionSelect = (option: any) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-bold">Wisdom Quiz</h1>
      {currentQuestion < questions.length-1 ? (
        <div className="w-full max-w-2xl p-4 border rounded-md shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            {questions[currentQuestion].question}
          </h2>
          <ul className="flex flex-col gap-2">
            {questions[currentQuestion].options.map((option, index) => (
              <li key={index}>
                <button
                  className={`w-full p-2 border rounded-md text-left ${
                    selectedOption === option
                      ? "bg-[#F6B73C] text-[#2B211C]"
                      : "bg-white"
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between items-center">
            <span className="text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <button
              className="bg-[#F6B73C] text-[#2B211C] px-4 py-2 rounded-md hover:bg-[#F6B73C]/80 transition-colors duration-300"
              onClick={handleNextQuestion}
              disabled={selectedOption === null}
            >
              Next
            </button>
          </div>
        </div>
        
      ) : (
        <div className="text-center">
          <h2 className="text-xl font-bold">Quiz Completed!</h2>
          <p className="text-lg">
            Your Score: {score} / {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}
