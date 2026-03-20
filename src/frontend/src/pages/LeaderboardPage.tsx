import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Terminal, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useGetLeaderboard } from "../hooks/useQueries";

interface LeaderboardPageProps {
  onStartQuiz: () => void;
}

export default function LeaderboardPage({ onStartQuiz }: LeaderboardPageProps) {
  const { data: entries, isLoading, isError, refetch } = useGetLeaderboard();

  const formatDate = (ts: bigint) => {
    const ms = Number(ts);
    if (!ms || ms < 1000000) return "--";
    const d = new Date(ms / 1_000_000);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit",
    });
  };

  const getMedal = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return null;
  };

  const SKELETON_KEYS = [
    "sk-1",
    "sk-2",
    "sk-3",
    "sk-4",
    "sk-5",
    "sk-6",
    "sk-7",
    "sk-8",
  ];

  return (
    <div className="space-y-6" data-ocid="leaderboard.panel">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="border border-border rounded-lg bg-card terminal-glow overflow-hidden"
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/20">
          <div className="flex items-center gap-2">
            <Trophy className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-primary font-bold tracking-widest">
              GLOBAL LEADERBOARD
            </span>
          </div>
          <button
            type="button"
            data-ocid="leaderboard.secondary_button"
            onClick={() => refetch()}
            className="text-xs muted-text hover:text-primary transition-colors flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            [REFRESH]
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Header row */}
          <div className="grid grid-cols-12 gap-2 text-xs muted-text tracking-wider pb-2 border-b border-border">
            <div className="col-span-1">#</div>
            <div className="col-span-5">PLAYER</div>
            <div className="col-span-3 text-right">SCORE</div>
            <div className="col-span-3 text-right">DATE</div>
          </div>

          {isLoading && (
            <div data-ocid="leaderboard.loading_state" className="space-y-2">
              {SKELETON_KEYS.map((k) => (
                <Skeleton key={k} className="h-9 w-full bg-muted/40" />
              ))}
            </div>
          )}

          {isError && (
            <div
              data-ocid="leaderboard.error_state"
              className="py-8 text-center"
            >
              <p className="text-xs penalty-text">
                {"// ERROR: Failed to load leaderboard"}
              </p>
            </div>
          )}

          {!isLoading && !isError && entries && entries.length === 0 && (
            <div
              data-ocid="leaderboard.empty_state"
              className="py-12 text-center space-y-2"
            >
              <Terminal className="w-8 h-8 mx-auto muted-text" />
              <p className="text-sm muted-text">
                {"// No entries yet. Be the first!"}
              </p>
            </div>
          )}

          {!isLoading && entries && entries.length > 0 && (
            <div className="space-y-1" data-ocid="leaderboard.list">
              {entries.map((entry, i) => {
                const rank = i + 1;
                const medal = getMedal(rank);
                const isTop3 = rank <= 3;
                const entryKey = `${entry.name}-${i}`;

                return (
                  <motion.div
                    key={entryKey}
                    data-ocid={`leaderboard.item.${rank}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className={`grid grid-cols-12 gap-2 items-center py-2 px-3 rounded text-sm transition-colors ${
                      isTop3
                        ? "bg-primary/5 border border-primary/15"
                        : "hover:bg-muted/20"
                    }`}
                  >
                    <div className="col-span-1">
                      {medal ? (
                        <span className="text-base leading-none">{medal}</span>
                      ) : (
                        <span className="muted-text text-xs">{rank}</span>
                      )}
                    </div>
                    <div className="col-span-5">
                      <span
                        className={`font-medium truncate ${isTop3 ? "text-foreground" : "muted-text"}`}
                      >
                        {entry.name}
                      </span>
                    </div>
                    <div className="col-span-3 text-right">
                      <span
                        className={`font-bold ${isTop3 ? "text-primary" : "text-foreground/80"}`}
                      >
                        {Number(entry.score).toLocaleString()}
                      </span>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="text-xs muted-text">
                        {formatDate(entry.timestamp)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <button
          type="button"
          data-ocid="leaderboard.primary_button"
          onClick={onStartQuiz}
          className="border border-primary/60 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-sm py-2.5 px-8 rounded tracking-widest uppercase transition-colors"
        >
          [START NEW QUIZ]
        </button>
      </motion.div>
    </div>
  );
}
