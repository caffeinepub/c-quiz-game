import { List, RefreshCw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { GameResult } from "../App";
import { useSubmitScore } from "../hooks/useQueries";

const CORRECT_POINTS = 5;
const TIMEOUT_PENALTY = 5;

interface ResultsPageProps {
  result: GameResult;
  onPlayAgain: () => void;
  onViewLeaderboard: () => void;
}

export default function ResultsPage({
  result,
  onPlayAgain,
  onViewLeaderboard,
}: ResultsPageProps) {
  const { score, penalties, correct, total, playerName } = result;
  const { mutateAsync: submitScore, isPending } = useSubmitScore();
  const [submitted, setSubmitted] = useState(false);
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const getRank = () => {
    if (score >= 80) return { label: "EXPERT", color: "text-yellow-400" };
    if (score >= 60) return { label: "ADVANCED", color: "text-primary" };
    if (score >= 40) return { label: "INTERMEDIATE", color: "text-blue-400" };
    return { label: "BEGINNER", color: "muted-text" };
  };

  const rank = getRank();

  async function handleSubmit() {
    try {
      await submitScore({
        name: playerName,
        score: BigInt(Math.max(0, score)),
        penalties: BigInt(penalties),
      });
      setSubmitted(true);
      toast.success("Score submitted to leaderboard!");
    } catch {
      toast.error("Failed to submit score. Please try again.");
    }
  }

  const timeouts = Math.round(penalties / TIMEOUT_PENALTY);

  return (
    <div className="space-y-6" data-ocid="results.panel">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="border border-border rounded-lg bg-card terminal-glow overflow-hidden"
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/20">
          <div className="w-2 h-2 rounded-full bg-primary/70" />
          <span className="text-xs text-primary font-bold tracking-widest">
            SESSION COMPLETE
          </span>
        </div>

        <div className="p-8 space-y-8">
          {/* Score display */}
          <div className="text-center space-y-2">
            <p className="text-xs muted-text tracking-widest">
              {"// FINAL RESULTS FOR"}
            </p>
            <p className="text-primary text-lg font-bold tracking-wider">
              {playerName}
            </p>
            <div className="space-y-1">
              <p className="text-5xl sm:text-6xl font-bold text-primary tracking-wider">
                {Math.max(0, score).toString().padStart(3, "0")}
              </p>
              <p className="text-xs muted-text tracking-widest">
                TOTAL MARKS (MAX 100)
              </p>
            </div>
            <div className={`text-sm font-bold tracking-widest ${rank.color}`}>
              [ {rank.label} ]
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                label: "CORRECT",
                value: `${correct}/${total}`,
                color: "text-primary",
              },
              {
                label: "ACCURACY",
                value: `${accuracy}%`,
                color: "text-primary",
              },
              {
                label: "PENALTIES",
                value: `-${penalties}`,
                color: "penalty-text",
              },
              {
                label: "NET SCORE",
                value: String(Math.max(0, score)),
                color: "text-primary",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="border border-border rounded bg-muted/20 p-4 text-center"
              >
                <div className={`text-xl font-bold ${color}`}>{value}</div>
                <div className="text-xs muted-text tracking-wider mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Terminal output */}
          <div className="bg-muted/20 border border-border rounded p-4 space-y-1 text-xs font-mono">
            <p className="muted-text">$ ./grade --player {playerName}</p>
            <p>
              <span className="text-primary">answered_correctly:</span>{" "}
              {correct}/{total}
            </p>
            <p>
              <span className="text-primary">timeouts:</span>{" "}
              <span className="penalty-text">{timeouts} questions</span>
            </p>
            <p>
              <span className="text-primary">base_score:</span>{" "}
              {correct * CORRECT_POINTS} marks (+{CORRECT_POINTS} per correct)
            </p>
            <p>
              <span className="text-primary">penalties:</span>{" "}
              <span className="penalty-text">
                -{penalties} marks (-{TIMEOUT_PENALTY} per timeout)
              </span>
            </p>
            <p>
              <span className="text-primary font-bold">final_score:</span>{" "}
              <span className="text-primary font-bold">
                {Math.max(0, score)} / 100
              </span>
            </p>
            <p className="muted-text">{"// Process exited with code 0"}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            {!submitted ? (
              <button
                type="button"
                data-ocid="results.primary_button"
                onClick={handleSubmit}
                disabled={isPending}
                className="flex-1 border border-primary/60 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-sm py-3 px-6 rounded tracking-widest uppercase transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" />
                {isPending ? "SUBMITTING..." : "[SUBMIT TO LEADERBOARD]"}
              </button>
            ) : (
              <button
                type="button"
                data-ocid="results.leaderboard_button"
                onClick={onViewLeaderboard}
                className="flex-1 border border-primary/60 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-sm py-3 px-6 rounded tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
              >
                <List className="w-4 h-4" />
                [VIEW LEADERBOARD]
              </button>
            )}
            <button
              type="button"
              data-ocid="results.secondary_button"
              onClick={onPlayAgain}
              className="flex-1 border border-border hover:border-primary/40 text-foreground hover:text-primary font-bold text-sm py-3 px-6 rounded tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              [PLAY AGAIN]
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
