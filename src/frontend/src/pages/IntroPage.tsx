import { AlertCircle, Clock, Terminal, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface IntroPageProps {
  onStart: (name: string) => void;
}

const RECENT_ACTIVITY = [
  { name: "hex_wizard", score: 1875, time: "2m ago" },
  { name: "ptr_master", score: 1650, time: "5m ago" },
  { name: "malloc_king", score: 1425, time: "12m ago" },
  { name: "segfault99", score: 1200, time: "18m ago" },
  { name: "null_hunter", score: 975, time: "31m ago" },
];

export default function IntroPage({ onStart }: IntroPageProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("// ERROR: player name required");
      return;
    }
    if (trimmed.length > 20) {
      setError("// ERROR: max 20 characters");
      return;
    }
    onStart(trimmed);
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="border border-border rounded-lg bg-card terminal-glow overflow-hidden"
      >
        {/* Terminal title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary/70" />
          <span className="ml-2 text-xs muted-text tracking-wider">
            cquiz.dev — bash
          </span>
        </div>

        <div className="p-8 space-y-6">
          {/* Boot sequence */}
          <div className="space-y-1">
            <p className="text-xs muted-text">$ ./cquiz --init</p>
            <p className="text-xs muted-text">
              Loading C programming challenge database...
            </p>
            <p className="text-xs">
              <span className="text-primary">✓</span>
              <span className="muted-text"> 20 questions loaded</span>
            </p>
            <p className="text-xs">
              <span className="text-primary">✓</span>
              <span className="muted-text">
                {" "}
                Timer system ready (30s/question)
              </span>
            </p>
            <p className="text-xs">
              <span className="text-primary">✓</span>
              <span className="muted-text"> Leaderboard connected</span>
            </p>
          </div>

          {/* Main title */}
          <div className="space-y-2">
            <p className="text-xs text-primary tracking-widest">
              {"// CHALLENGE INITIALIZED"}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-wider uppercase">
              &gt;&gt; C PROGRAMMING
              <br />
              <span className="text-primary">CHALLENGE</span>
            </h1>
            <p className="text-sm muted-text max-w-lg">
              Test your knowledge of C programming — pointers, memory
              management, syntax, data structures, and more. Beat the clock to
              maximize your score.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Terminal, label: "QUESTIONS", value: "20" },
              { icon: Clock, label: "TIME/Q", value: "30s" },
              { icon: Zap, label: "CORRECT", value: "+100" },
              { icon: AlertCircle, label: "TIMEOUT", value: "-25" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="border border-border rounded bg-muted/20 p-3 text-center"
              >
                <Icon className="w-4 h-4 mx-auto mb-1 muted-text" />
                <div className="text-lg font-bold text-primary">{value}</div>
                <div className="text-xs muted-text tracking-wider">{label}</div>
              </div>
            ))}
          </div>

          {/* Input form */}
          <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
            <div className="space-y-1">
              <label
                className="text-xs tracking-wider muted-text"
                htmlFor="player-name"
              >
                {"// ENTER PLAYER IDENTIFIER:"}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">$</span>
                <input
                  id="player-name"
                  data-ocid="intro.input"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  placeholder="your_name"
                  maxLength={20}
                  className="flex-1 bg-transparent border-b border-border focus:border-primary outline-none text-foreground text-sm py-1 px-0 placeholder:text-muted-foreground/40 transition-colors"
                  autoComplete="off"
                  spellCheck={false}
                />
                <span className="cursor-blink text-primary text-sm" />
              </div>
              {error && (
                <p
                  data-ocid="intro.error_state"
                  className="text-xs penalty-text"
                >
                  {error}
                </p>
              )}
            </div>
            <button
              data-ocid="intro.primary_button"
              type="submit"
              className="w-full border border-primary/60 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-sm py-2.5 px-6 rounded tracking-widest uppercase transition-colors active:bg-primary/30"
            >
              [INITIALIZE QUIZ]
            </button>
          </form>
        </div>
      </motion.div>

      {/* Features + Activity */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="grid sm:grid-cols-2 gap-4"
      >
        <div className="border border-border rounded-lg bg-card p-6 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-primary uppercase">
            {"// FEATURES"}
          </h2>
          <ul className="space-y-2 text-sm">
            {[
              "Multiple choice format [A][B][C][D]",
              "30-second countdown per question",
              "Code snippets with syntax context",
              "Real-time score tracking",
              "Global ranked leaderboard",
              "Categories: pointers, memory, I/O, stdlib",
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-primary shrink-0">›</span>
                <span className="muted-text">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-border rounded-lg bg-card p-6 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-primary uppercase">
            {"// RECENT ACTIVITY"}
          </h2>
          <ul className="space-y-2">
            {RECENT_ACTIVITY.map((entry, i) => (
              <li
                key={entry.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="muted-text w-4">{i + 1}.</span>
                  <span className="text-foreground">{entry.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold">{entry.score}</span>
                  <span className="muted-text">{entry.time}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 pt-1">
            <Trophy className="w-3 h-3 text-primary" />
            <span className="text-xs muted-text">
              Based on global leaderboard
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
