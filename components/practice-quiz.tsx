"use client";

import { useState } from "react";
import type { PracticeQuestion } from "@/lib/practice/types";

interface Props {
  questions: PracticeQuestion[];
}

export default function PracticeQuiz({ questions }: Props) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q, i) => i in answers && answers[i] === q.correct
  ).length;
  const allDone = answeredCount === questions.length;

  function handleAnswer(questionIdx: number, optionIdx: number) {
    if (questionIdx in answers) return;
    setAnswers((prev) => ({ ...prev, [questionIdx]: optionIdx }));
  }

  return (
    <div className="space-y-8">
      {/* Score tracker */}
      {answeredCount > 0 && (
        <div className="sticky top-20 z-10 flex items-center justify-between bg-gray-900/95 backdrop-blur border border-gray-700 rounded-xl px-5 py-3">
          <span className="text-sm text-gray-400">
            {answeredCount} of {questions.length} answered
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white">
              {correctCount}
              <span className="text-gray-500">/{answeredCount}</span>
            </span>
            <span className="text-sm text-gray-400">correct</span>
            {allDone && (
              <span className={`ml-2 text-xs font-medium px-2.5 py-1 rounded-full ${
                correctCount === questions.length
                  ? "bg-green-500/15 text-green-400"
                  : correctCount >= questions.length * 0.75
                  ? "bg-yellow-500/15 text-yellow-400"
                  : "bg-red-500/15 text-red-400"
              }`}>
                {correctCount === questions.length ? "Perfect!" : correctCount >= questions.length * 0.75 ? "Almost there" : "Review the lesson"}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Questions */}
      {questions.map((q, qi) => {
        const chosen = answers[qi];
        const hasAnswered = qi in answers;
        const isCorrect = hasAnswered && chosen === q.correct;

        return (
          <div
            key={qi}
            className={`rounded-2xl border p-6 transition-colors ${
              hasAnswered
                ? isCorrect
                  ? "border-green-500/40 bg-green-500/5"
                  : "border-red-500/40 bg-red-500/5"
                : "border-gray-700 bg-gray-800/50"
            }`}
          >
            {/* Question number + text */}
            <div className="flex items-start gap-3 mb-5">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs font-semibold text-gray-300 mt-0.5">
                {qi + 1}
              </span>
              <p className="text-white text-sm leading-relaxed font-medium whitespace-pre-line">
                {q.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2 ml-9">
              {q.options.map((opt, oi) => {
                let style =
                  "border-gray-600 bg-gray-800 text-gray-300 hover:border-gray-400 hover:text-white hover:bg-gray-700";

                if (hasAnswered) {
                  if (oi === q.correct) {
                    style = "border-green-500 bg-green-500/15 text-green-300 cursor-default";
                  } else if (oi === chosen) {
                    style = "border-red-500 bg-red-500/15 text-red-300 cursor-default";
                  } else {
                    style = "border-gray-700 bg-gray-800/50 text-gray-500 cursor-default opacity-50";
                  }
                }

                return (
                  <button
                    key={oi}
                    onClick={() => handleAnswer(qi, oi)}
                    disabled={hasAnswered}
                    className={`w-full text-left text-sm px-4 py-2.5 rounded-xl border transition-all ${style}`}
                  >
                    <span className="font-mono text-xs mr-2 opacity-60">
                      {String.fromCharCode(65 + oi)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {hasAnswered && (
              <div className={`ml-9 mt-4 text-sm leading-relaxed px-4 py-3 rounded-xl ${
                isCorrect
                  ? "bg-green-500/10 text-green-200"
                  : "bg-gray-800 text-gray-300"
              }`}>
                <span className={`font-semibold mr-1 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
                  {isCorrect ? "Correct." : "Not quite."}
                </span>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      {/* Completion message */}
      {allDone && (
        <div className="text-center py-6 border-t border-gray-800">
          <p className="text-gray-400 text-sm">
            You got <span className="text-white font-semibold">{correctCount}/{questions.length}</span> correct.{" "}
            {correctCount < questions.length && (
              <span>Review the sections you missed before taking the topic test.</span>
            )}
            {correctCount === questions.length && (
              <span className="text-green-400">You&apos;re ready for the topic test.</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
