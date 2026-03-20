import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import IntroPage from "./pages/IntroPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import QuizPage from "./pages/QuizPage";
import ResultsPage from "./pages/ResultsPage";

export type View = "intro" | "quiz" | "results" | "leaderboard";

export interface GameResult {
  score: number;
  penalties: number;
  correct: number;
  total: number;
  playerName: string;
}

export default function App() {
  const [view, setView] = useState<View>("intro");
  const [playerName, setPlayerName] = useState("");
  const [gameResult, setGameResult] = useState<GameResult | null>(null);

  function handleStartQuiz(name: string) {
    setPlayerName(name);
    setView("quiz");
  }

  function handleQuizComplete(result: Omit<GameResult, "playerName">) {
    setGameResult({ ...result, playerName });
    setView("results");
  }

  function handlePlayAgain() {
    setGameResult(null);
    setView("intro");
  }

  const activeView =
    view === "intro" || view === "quiz" || view === "results"
      ? "quiz"
      : "leaderboard";

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeSection={activeView}
        playerName={playerName}
        onNavQuiz={() => {
          if (view !== "quiz") {
            handlePlayAgain();
          }
        }}
        onNavLeaderboard={() => setView("leaderboard")}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        {view === "intro" && <IntroPage onStart={handleStartQuiz} />}
        {view === "quiz" && (
          <QuizPage playerName={playerName} onComplete={handleQuizComplete} />
        )}
        {view === "results" && gameResult && (
          <ResultsPage
            result={gameResult}
            onPlayAgain={handlePlayAgain}
            onViewLeaderboard={() => setView("leaderboard")}
          />
        )}
        {view === "leaderboard" && (
          <LeaderboardPage onStartQuiz={() => setView("intro")} />
        )}
      </main>

      <Footer />
      <Toaster
        toastOptions={{
          style: {
            background: "oklch(0.17 0.014 190)",
            border: "1px solid oklch(0.27 0.018 185)",
            color: "oklch(0.88 0.01 185)",
            fontFamily: "JetBrains Mono, monospace",
          },
        }}
      />
    </div>
  );
}
