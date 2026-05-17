import Link from "next/link";
import { questions } from "@/data/questions";

const categoryCount = questions.reduce(
  (acc, q) => {
    acc[q.category] = (acc[q.category] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>
);

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-12">
      <div className="w-full max-w-xl text-center">
        <div className="mb-6 text-7xl select-none">🏉</div>

        <h1 className="text-5xl font-black text-white mb-3 tracking-tight">
          Rugby Quiz
        </h1>
        <p className="text-green-300 text-lg mb-10">
          Testez vos connaissances sur le rugby !
        </p>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8 border border-white/20">
          <p className="text-white font-semibold text-lg mb-4">
            {questions.length} questions sur 3 thèmes
          </p>
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(categoryCount).map(([cat, count]) => (
              <div
                key={cat}
                className="bg-white/10 rounded-xl py-3 px-2 border border-white/10"
              >
                <div className="text-2xl font-black text-white">{count}</div>
                <div className="text-green-300 text-sm font-medium">{cat}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-5 mb-8 border border-white/20 text-left space-y-2">
          <p className="text-white/80 text-sm flex items-start gap-2">
            <span className="text-green-400 mt-0.5">✓</span>
            4 choix de réponse par question
          </p>
          <p className="text-white/80 text-sm flex items-start gap-2">
            <span className="text-green-400 mt-0.5">✓</span>
            Explication après chaque réponse
          </p>
          <p className="text-white/80 text-sm flex items-start gap-2">
            <span className="text-green-400 mt-0.5">✓</span>
            Résultats détaillés à la fin
          </p>
        </div>

        <Link
          href="/quiz"
          className="inline-block w-full bg-green-500 hover:bg-green-400 active:bg-green-600 text-white font-black text-xl py-4 px-8 rounded-2xl transition-all duration-150 shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:-translate-y-0.5 active:translate-y-0"
        >
          Commencer le Quiz
        </Link>
      </div>
    </main>
  );
}
