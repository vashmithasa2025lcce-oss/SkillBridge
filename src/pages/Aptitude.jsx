
import { useState } from "react";
import { Clock, Trophy, RotateCcw } from "lucide-react";

const aptitudeQuestions = [
  {
    category: "Quantitative",
    question: "What is 20% of 250?",
    options: ["25", "40", "50", "60"],
    answer: "50",
    explanation: "20/100 × 250 = 50."
  },
  {
    category: "Logical Reasoning",
    question: "Find the next number: 2, 4, 8, 16, ?",
    options: ["20", "24", "32", "36"],
    answer: "32",
    explanation: "Each number is multiplied by 2."
  },
  {
    category: "Verbal Ability",
    question: "Choose the synonym of 'Abundant'.",
    options: ["Rare", "Plentiful", "Small", "Weak"],
    answer: "Plentiful",
    explanation: "Abundant means available in large quantities."
  },
  {
    category: "Technical",
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
    explanation: "Queue follows First In First Out."
  },
  {
    category: "Quantitative",
    question: "If a product costs ₹800 and has a 10% discount, what is its selling price?",
    options: ["₹700", "₹720", "₹750", "₹780"],
    answer: "₹720",
    explanation: "10% of 800 is 80. 800 - 80 = 720."
  }
];

export default function Aptitude() {
  const [category, setCategory] = useState("All");
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const filtered = aptitudeQuestions.filter(
    q => category === "All" || q.category === category
  );

  const score = filtered.filter(
    (q, i) => answers[i] === q.answer
  ).length;

  const next = () => {
    if (current < filtered.length - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setStarted(false);
    setFinished(false);
    setCurrent(0);
    setAnswers({});
  };

  if (finished) {
    return (
      <div className="sb-card mx-auto max-w-xl p-10 text-center">
        <Trophy size={55} className="mx-auto text-forest"/>
        <h1 className="mt-5 text-3xl font-extrabold">
          Test completed!
        </h1>
        <p className="mt-3 text-muted">Your aptitude performance</p>
        <h2 className="my-6 text-6xl font-extrabold text-forest">
          {score}/{filtered.length}
        </h2>
        <p className="mb-7 text-sm">
          Accuracy: {Math.round(score / filtered.length * 100)}%
        </p>
        <button onClick={reset} className="sb-button mx-auto">
          <RotateCcw size={17}/> Try again
        </button>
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
            Aptitude Practice
          </h1>
          <p className="mt-2 text-sm text-muted">
            Improve your problem-solving and analytical skills.
          </p>
        </div>

        <div className="sb-card mx-auto max-w-2xl p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F0E7] text-forest">
            <Clock size={30}/>
          </div>

          <h2 className="mt-5 text-center text-xl font-extrabold">
            Choose a test category
          </h2>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="mt-6 w-full rounded-xl border p-3"
          >
            <option>All</option>
            <option>Quantitative</option>
            <option>Logical Reasoning</option>
            <option>Verbal Ability</option>
            <option>Technical</option>
          </select>

          <div className="mt-5 rounded-xl bg-[#F6F7F2] p-4 text-sm text-muted">
            <p>Questions: {filtered.length}</p>
            <p className="mt-2">Format: Multiple Choice</p>
            <p className="mt-2">Scoring: 1 mark per correct answer</p>
          </div>

          <button
            onClick={() => setStarted(true)}
            className="sb-button mt-6 w-full"
          >
            Start test
          </button>
        </div>
      </div>
    );
  }

  const question = filtered[current];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase text-forest">
            {question.category}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold">
            Aptitude assessment
          </h1>
        </div>

        <span className="rounded-full bg-[#E9F0E7] px-4 py-2 text-sm font-bold">
          {current + 1}/{filtered.length}
        </span>
      </div>

      <div className="sb-card p-7">
        <div className="h-2 rounded-full bg-gray-100">
          <div
            className="h-2 rounded-full bg-forest"
            style={{ width: `${((current + 1) / filtered.length) * 100}%` }}
          />
        </div>

        <h2 className="mt-8 text-xl font-bold">
          {question.question}
        </h2>

        <div className="mt-7 space-y-3">
          {question.options.map(option => (
            <button
              key={option}
              onClick={() => setAnswers({
                ...answers,
                [current]: option
              })}
              className={`w-full rounded-xl border p-4 text-left text-sm font-medium ${
                answers[current] === option
                  ? "border-forest bg-[#E9F0E7] text-forest"
                  : "border-[#e5e9e2] hover:bg-gray-50"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button onClick={reset} className="sb-button-light">
            Exit test
          </button>

          <button
            disabled={!answers[current]}
            onClick={next}
            className="sb-button disabled:cursor-not-allowed disabled:opacity-40"
          >
            {current === filtered.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
