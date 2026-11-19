"use client";

import { useMemo, useState } from "react";

const QUESTIONS = [
  { prompt: "I enjoy taking risks.", high: "Abstract thinkers", low: "Concrete thinkers" },
  { prompt: "I enjoy making changes.", high: "Abstract thinkers", low: "Concrete thinkers" },
  { prompt: "I enjoy dealing with variables.", high: "Abstract thinkers", low: "Concrete thinkers" },
  { prompt: "I enjoy sequencing.", high: "Concrete thinkers", low: "Abstract thinkers" },
  { prompt: "I enjoy ambiguity.", high: "Abstract thinkers", low: "Concrete thinkers" },
];

export function WavelengthAssessment() {
  const [scores, setScores] = useState<string[]>(Array(QUESTIONS.length).fill(""));

  const total = useMemo(() => {
    const numbers = scores.map((value) => Number(value));
    if (numbers.some((value) => !Number.isInteger(value) || value < 1 || value > 10)) return null;
    return numbers.reduce((sum, value) => sum + value, 0);
  }, [scores]);

  const band =
    total == null
      ? null
      : total <= 25
        ? "Concrete thinker"
        : total <= 35
          ? "Transitional thinker"
          : "Abstract thinker";

  return (
    <form className="grid gap-6" onSubmit={(event) => event.preventDefault()}>
      <div className="overflow-x-auto border border-line">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <caption className="sr-only">
            Thinking Wavelength self-scoring assessment. Rate each statement from 1 to 10.
          </caption>
          <thead className="bg-olive-deep text-cream">
            <tr>
              <th scope="col" className="px-4 py-3 font-sans text-xs tracking-[0.14em] uppercase">
                Score, 1–10
              </th>
              <th scope="col" className="px-4 py-3 font-sans text-xs tracking-[0.14em] uppercase">
                Statement
              </th>
              <th scope="col" className="px-4 py-3 font-sans text-xs tracking-[0.14em] uppercase">
                Thinkers
              </th>
            </tr>
          </thead>
          <tbody>
            {QUESTIONS.map((question, index) => (
              <tr key={question.prompt} className="border-t border-line bg-cream">
                <td className="px-4 py-4">
                  <label className="sr-only" htmlFor={`score-${index}`}>
                    Score for: {question.prompt}
                  </label>
                  <input
                    id={`score-${index}`}
                    inputMode="numeric"
                    min={1}
                    max={10}
                    value={scores[index]}
                    onChange={(event) => {
                      const next = [...scores];
                      next[index] = event.target.value;
                      setScores(next);
                    }}
                    className="w-20 border border-line bg-paper px-3 py-2"
                  />
                </td>
                <th scope="row" className="px-4 py-4 font-serif text-xl font-medium">
                  {question.prompt}
                </th>
                <td className="px-4 py-4 text-sm leading-relaxed text-ink/80">
                  10 = {question.high}
                  <br />
                  1 = {question.low}
                </td>
              </tr>
            ))}
            <tr className="border-t border-line bg-paper">
              <td className="px-4 py-4 font-sans text-lg font-medium" colSpan={3}>
                Total: {total ?? "—"}
                {band ? <span className="mt-1 block font-serif text-2xl">{band}</span> : null}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="grid gap-3 font-sans text-sm leading-relaxed text-ink/80 sm:grid-cols-3">
        <p>
          <span className="block font-medium text-ink">10–25</span>
          Concrete thinker
        </p>
        <p>
          <span className="block font-medium text-ink">26–35</span>
          Transitional thinker
        </p>
        <p>
          <span className="block font-medium text-ink">36–50</span>
          Abstract thinker
        </p>
      </div>
    </form>
  );
}
