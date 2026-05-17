import Link from "next/link";
import { questions } from "@/data/questions";

interface Props {
  searchParams: Promise<{ score?: string; total?: string }>;
}

function getRank(score: number, total: number): { label: string; emoji: string; color: string } {
  const pct = score / total;
  if (pct === 1) return { label: "Expert Rugby !", emoji: "🏆", color: "text-yellow-400" };
  if (pct >= 0.8) return { label: "Très bon niveau", emoji: "🌟", color: "text-green-400" };
  if (pct >= 0.6) return { label: "Bon joueur", emoji: "👍", color: "text-blue-400" };
  if (pct >= 0.4) return { label: "En progression", emoji: "📚", color: "text-amber-400" };
  return { label: "Débutant", emoji: "🏉", color: "text-red-400" };
}

const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  Règles: { bg: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-300" },
  Histoire: { bg: "bg-amber-500/20", border: "border-amber-500/30", text: "text-amber-300" },
  Postes: { bg: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-300" },
};

export default async function ResultsPage({ searchParams }: Props) {
  const params = await searchParams;
  const total = parseInt(params.total ?? String(questions.length), 10);
  const score = Math.min(parseInt(params.score ?? "0", 10), total);
  const rank = getRank(score, total);

  const byCategory = questions.reduce(
    (acc, q) => {
      if (!acc[q.category]) acc[q.category] = { total: 0 };
      acc[q.category].total++;
      return acc;
    },
    {} as Record<string, { total: number }>
  );

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-12">
      <div className="w-full max-w-xl text-center">
        {/* Trophy */}
        <div className="mb-4 text-7xl select-none">{rank.emoji}</div>

        <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
          Quiz terminé !
        </h1>
        <p className={`text-xl font-bold mb-8 ${rank.color}`}>{rank.label}</p>

        {/* Score circle */}
        <div className="flex justify-center mb-8">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#22c55e"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(score / total) * 263.9} 263.9`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-white">{score}</span>
              <span className="text-white/60 text-sm">/ {total}</span>
            </div>
          </div>
        </div>

        {/* Stats by category */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-5 mb-6 border border-white/20">
          <h2 className="text-white font-bold mb-4">Thèmes abordés</h2>
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(byCategory).map(([cat, data]) => {
              const c = CATEGORY_COLORS[cat];
              return (
                <div key={cat} className={`${c.bg} rounded-xl py-3 px-2 border ${c.border}`}>
                  <div className={`text-2xl font-black ${c.text}`}>{data.total}</div>
                  <div className={`text-xs font-medium ${c.text} opacity-80`}>{cat}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Motivational message */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-4 mb-8 border border-white/20">
          <p className="text-white/80 text-sm leading-relaxed">
            {score === total
              ? "Parfait ! Vous connaissez le rugby sur le bout des doigts. Félicitations !"
              : score >= total * 0.8
              ? "Excellent ! Vous maîtrisez très bien le rugby. Encore un petit effort pour la perfection !"
              : score >= total * 0.6
              ? "Bien joué ! Vous avez de solides bases en rugby. Continuez à apprendre !"
              : score >= total * 0.4
              ? "Pas mal ! Il vous reste encore quelques notions à approfondir sur le rugby."
              : "Ne vous découragez pas ! Le rugby est un sport riche en règles et en histoire. Réessayez !"}
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/quiz"
            className="inline-block w-full bg-green-500 hover:bg-green-400 active:bg-green-600 text-white font-black text-xl py-4 px-8 rounded-2xl transition-all duration-150 shadow-lg shadow-green-900/50 hover:-translate-y-0.5 active:translate-y-0"
          >
            Rejouer
          </Link>
          <Link
            href="/"
            className="inline-block w-full bg-white/10 hover:bg-white/20 text-white font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-150 border border-white/20 hover:border-white/40"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
