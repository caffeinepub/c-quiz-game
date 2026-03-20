import { Terminal } from "lucide-react";

interface HeaderProps {
  activeSection: "quiz" | "leaderboard";
  playerName: string;
  onNavQuiz: () => void;
  onNavLeaderboard: () => void;
}

export default function Header({
  activeSection,
  playerName,
  onNavQuiz,
  onNavLeaderboard,
}: HeaderProps) {
  const displayName = playerName || "player1";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-primary font-bold text-sm tracking-widest uppercase">
                CQUIZ_TERMINAL
              </span>
            </div>
            <span className="text-xs muted-text tracking-wider ml-6">
              cquiz.dev
            </span>
          </div>

          {/* Nav */}
          <nav
            className="hidden sm:flex items-center gap-1"
            aria-label="Main navigation"
          >
            <button
              type="button"
              data-ocid="nav.quiz.link"
              onClick={onNavQuiz}
              className={`px-3 py-1.5 text-xs tracking-wider transition-colors hover:text-primary ${
                activeSection === "quiz" ? "text-primary" : "muted-text"
              }`}
            >
              [QUIZ]
            </button>
            <button
              type="button"
              data-ocid="nav.leaderboard.link"
              onClick={onNavLeaderboard}
              className={`px-3 py-1.5 text-xs tracking-wider transition-colors hover:text-primary ${
                activeSection === "leaderboard" ? "text-primary" : "muted-text"
              }`}
            >
              [LEADERBOARD]
            </button>
            <button
              type="button"
              className="px-3 py-1.5 text-xs tracking-wider muted-text cursor-default"
            >
              [DOCS]
            </button>
          </nav>

          {/* User */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs muted-text">
              root@<span className="text-primary">{displayName}</span> &gt;
            </span>
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <span className="text-primary text-xs font-bold">
                {displayName.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
