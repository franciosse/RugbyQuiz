"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";

type AnswerState = "unanswered" | "correct" | "wrong";

const CATEGORY_COLORS: Record<string, string> = {
  Règles: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Histoire: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Postes: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [score, setScore] = useState(0);

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const progress = ((currentIndex) / questions.length) * 100;

  function handleSelect(optionIndex: number) {
    if (answerState !== "unanswered") return;
    setSelected(optionIndex);
    if (optionIndex === question.correctIndex) {
      setAnswerState("correct");
      setScore((s) => s + 1);
    } else {
      setAnswerState("wrong");
    }
  }

  function handleNext() {
    if (isLast) {
      router.push(`/results?score=${score}&total=${questions.length}`);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelected(null);
    setAnswerState("unanswered");
  }

  function getOptionStyle(index: number): string {
    const base =
      "w-full text-left px-5 py-4 rounded-xl border transition-all duration-150 font-medium text-base ";

    if (answerState === "unanswered") {
      return (
        base +
        "border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/40 active:scale-[0.99] cursor-pointer"
      );
    }

    if (index === question.correctIndex) {
      return base + "border-green-500 bg-green-500/20 text-green-200 cursor-default";
    }

    if (index === selected && answerState === "wrong") {
      return base + "border-red-500 bg-red-500/20 text-red-200 cursor-default";
    }

    return base + "border-white/10 bg-white/5 text-white/40 cursor-default";
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-white/60 text-sm font-medium">
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-white font-bold text-sm">
            Score : {score} / {questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-white/10 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question card */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20 mb-4">
          <div className="mb-4">
            <span
              className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${CATEGORY_COLORS[question.category]}`}
            >
              {question.category}
            </span>
          </div>
          <h2 className="text-white text-xl font-bold leading-snug mb-6">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={getOptionStyle(index)}
                disabled={answerState !== "unanswered"}
              >
                <span className="flex items-center gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Explanation + Next */}
        {answerState !== "unanswered" && (
          <div className="space-y-3">
            <div
              className={`rounded-2xl p-4 border ${
                answerState === "correct"
                  ? "bg-green-500/15 border-green-500/30"
                  : "bg-red-500/15 border-red-500/30"
              }`}
            >
              <p className="font-bold text-white mb-1">
                {answerState === "correct" ? "✓ Bonne réponse !" : "✗ Mauvaise réponse"}
              </p>
              <p className="text-white/80 text-sm leading-relaxed">
                {question.explanation}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-green-500 hover:bg-green-400 active:bg-green-600 text-white font-black text-lg py-4 rounded-2xl transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-green-900/50"
            >
              {isLast ? "Voir mes résultats →" : "Question suivante →"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
