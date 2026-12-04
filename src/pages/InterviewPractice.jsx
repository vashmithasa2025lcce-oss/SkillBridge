
import { useState } from "react";
import { questions } from "../data/questions";
import {
  BrainCircuit,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy
} from "lucide-react";

export default function InterviewPractice() {
  const [category, setCategory] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [finished, setFinished] = useState(false);

  const filtered = questions.filter(
    (q) =>
      q.category === category &&
      q.difficulty === difficulty
  );

  const question = filtered[current];

  const score = filtered.filter(
    (q) => selected[q.id] === q.answer
  ).length;

  const startTest = () => {
    if (!filtered.length) {
      alert("No questions available for this selection yet.");
      return;
    }

    setStarted(true);
    setCurrent(0);
    setSelected({});
    setSubmitted(false);
    setFinished(false);
  };

  const submitAnswer = () => {
    if (!selected[question.id]) {
      alert("Please select an answer first.");
      return;
    }

    setSubmitted(true);
  };

  const nextQuestion = () => {
    if (current === filtered.length - 1) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setSubmitted(false);
    }
  };

  const resetTest = () => {
    setStarted(false);
    setCurrent(0);
    setSelected({});
    setSubmitted(false);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="sb-card p-8 text-center md:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E9F0E7] text-forest">
            <Trophy size={38}/>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold">
            Practice completed!
          </h1>

          <p className="mt-2 text-muted">
            Here is your performance report.
          </p>

          <div className="my-8 rounded-2xl bg-[#F6F7F2] p-7">
            <p className="text-sm text-muted">Your score</p>
            <h2 className="mt-2 text-6xl font-extrabold text-forest">
              {score}/{filtered.length}
            </h2>
            <p className="mt-2 font-semibold">
              {Math.round(score / filtered.length * 100)}% accuracy
            </p>
          </div>

          <button onClick={resetTest} className="sb-button">
            <RotateCcw size={17}/> Practice again
          </button>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="space-y-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            Placement preparation
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">
            Interview Practice
          </h1>
          <p className="mt-2 text-sm text-muted">
            Prepare for technical interviews at your own pace.
          </p>
        </div>

        <div className="sb-card mx-auto max-w-2xl p-7 md:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F0E7] text-forest">
            <BrainCircuit size={32}/>
          </div>

          <h2 className="mt-5 text-center text-2xl font-extrabold">
            Start a practice session
          </h2>

          <p className="mt-2 text-center text-sm text-muted">
            Choose your technology and difficulty level.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold">
                Select technology
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border p-3 outline-none focus:border-forest"
              >
                {["JavaScript", "React", "Node.js", "Express.js", "MongoDB"].map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Difficulty level
              </label>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-xl border p-3 outline-none focus:border-forest"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <button
              onClick={startTest}
              className="sb-button w-full"
            >
              Start practice <ArrowRight size={17}/>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase text-forest">
            {category} · {difficulty}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold">
            Interview session
          </h1>
        </div>

        <span className="rounded-full bg-[#E9F0E7] px-4 py-2 text-sm font-bold text-forest">
          {current + 1}/{filtered.length}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-forest transition-all"
          style={{
            width: `${((current + 1) / filtered.length) * 100}%`
          }}
        />
      </div>

      <div className="sb-card p-6 md:p-9">
        <p className="text-xs font-bold uppercase tracking-wider text-forest">
          Question {current + 1}
        </p>

        <h2 className="mt-5 text-xl font-extrabold leading-8">
          {question.question}
        </h2>

        <div className="mt-7 space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selected[question.id] === option;
            const isCorrect = option === question.answer;

            let style = "border-[#e5e9e2] hover:border-forest";

            if (submitted && isCorrect) {
              style = "border-green-500 bg-green-50 text-green-800";
            } else if (submitted && isSelected && !isCorrect) {
              style = "border-red-500 bg-red-50 text-red-700";
            } else if (isSelected) {
              style = "border-forest bg-[#E9F0E7]";
            }

            return (
              <button
                key={option}
                disabled={submitted}
                onClick={() => setSelected({
                  ...selected,
                  [question.id]: option
                })}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${style}`}
              >
                <span>
                  <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/5 text-xs font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </span>

                {submitted && isCorrect && <CheckCircle2 size={19}/>}
                {submitted && isSelected && !isCorrect && <XCircle size={19}/>}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className="mt-6 rounded-xl bg-[#F0F3ED] p-5">
            <p className="font-bold text-forest">
              {selected[question.id] === question.answer
                ? "Correct answer!"
                : "Not quite. Let's learn from this."}
            </p>

            <p className="mt-2 text-sm leading-6 text-muted">
              {question.explanation}
            </p>
          </div>
        )}

        <div className="mt-8 flex justify-between gap-3">
          <button onClick={resetTest} className="sb-button-light">
            Exit
          </button>

          {!submitted ? (
            <button
              onClick={submitAnswer}
              className="sb-button"
            >
              Check answer
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="sb-button"
            >
              {current === filtered.length - 1
                ? "View result"
                : "Next question"}
              <ArrowRight size={16}/>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
