import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GameResult } from "../App";
import type { Question } from "../backend";
import { useGetQuestions } from "../hooks/useQueries";

const QUESTION_TIME = 30;
const CORRECT_POINTS = 5;
const TIMEOUT_PENALTY = 5;
const FEEDBACK_DELAY = 1500;
const LABELS = ["A", "B", "C", "D"];

type Phase = "answering" | "feedback";

interface QuizPageProps {
  playerName: string;
  onComplete: (result: Omit<GameResult, "playerName">) => void;
}

export default function QuizPage({ playerName, onComplete }: QuizPageProps) {
  const { data: questions, isLoading, isError } = useGetQuestions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [penalties, setPenalties] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("answering");

  const scoreRef = useRef(0);
  const penaltiesRef = useRef(0);
  const correctRef = useRef(0);
  const currentIndexRef = useRef(0);
  const phaseRef = useRef<Phase>("answering");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const advanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  scoreRef.current = score;
  penaltiesRef.current = penalties;
  correctRef.current = correct;
  currentIndexRef.current = currentIndex;
  phaseRef.current = phase;

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (advanceRef.current) clearTimeout(advanceRef.current);
    timerRef.current = null;
    advanceRef.current = null;
  }, []);

  const advance = useCallback(
    (
      nextScore: number,
      nextPenalties: number,
      nextCorrect: number,
      nextIndex: number,
      total: number,
    ) => {
      if (nextIndex >= total) {
        onComplete({
          score: Math.max(0, nextScore),
          penalties: nextPenalties,
          correct: nextCorrect,
          total,
        });
        return;
      }
      setCurrentIndex(nextIndex);
      setSelectedIndex(null);
      setPhase("answering");
      setTimeLeft(QUESTION_TIME);
    },
    [onComplete],
  );

  const handleTimeout = useCallback(
    (idx: number, qs: Question[]) => {
      clearTimers();
      const newPenalties = penaltiesRef.current + TIMEOUT_PENALTY;
      const newScore = scoreRef.current - TIMEOUT_PENALTY;
      setPenalties(newPenalties);
      setScore(newScore);
      setSelectedIndex(-1);
      setPhase("feedback");
      advanceRef.current = setTimeout(() => {
        advance(newScore, newPenalties, correctRef.current, idx + 1, qs.length);
      }, FEEDBACK_DELAY);
    },
    [clearTimers, advance],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: currentIndex is needed to restart the timer on each new question
  useEffect(() => {
    if (!questions) return;
    clearTimers();
    setTimeLeft(QUESTION_TIME);
    phaseRef.current = "answering";

    timerRef.current = setInterval(() => {
      if (phaseRef.current !== "answering") {
        clearInterval(timerRef.current!);
        timerRef.current = null;
        return;
      }
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          handleTimeout(currentIndexRef.current, questions);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimers;
  }, [questions, currentIndex, clearTimers, handleTimeout]);

  function handleSelect(optionIndex: number) {
    if (phase !== "answering" || !questions) return;
    clearTimers();
    const q = questions[currentIndex];
    const isCorrect = optionIndex === Number(q.correctIndex);
    const newScore = isCorrect ? score + CORRECT_POINTS : score;
    const newCorrect = isCorrect ? correct + 1 : correct;
    setScore(newScore);
    setCorrect(newCorrect);
    setSelectedIndex(optionIndex);
    setPhase("feedback");
    advanceRef.current = setTimeout(() => {
      advance(
        newScore,
        penalties,
        newCorrect,
        currentIndex + 1,
        questions.length,
      );
    }, FEEDBACK_DELAY);
  }

  if (isLoading || !questions) {
    return (
      <div
        data-ocid="quiz.loading_state"
        className="border border-border rounded-lg bg-card p-12 text-center"
      >
        <p className="text-primary text-sm tracking-wider">
          &gt; Loading questions
          <span className="cursor-blink" />
        </p>
      </div>
    );
  }

  if (isError || questions.length === 0) {
    return (
      <div
        data-ocid="quiz.error_state"
        className="border border-border rounded-lg bg-card p-12 text-center"
      >
        <p className="penalty-text text-sm">
          {"// ERROR: Failed to load questions. Please refresh."}
        </p>
      </div>
    );
  }

  const q = questions[currentIndex];
  const correctIdx = Number(q.correctIndex);
  const timerPercent = (timeLeft / QUESTION_TIME) * 100;
  const isUrgent = timeLeft <= 10;

  return (
    <div className="space-y-6" data-ocid="quiz.panel">
      <div className="flex items-center justify-between text-xs muted-text">
        <span>
          root@<span className="text-primary">{playerName}</span> &gt; quiz
          --session
        </span>
        <div className="flex items-center gap-4">
          <span>
            SCORE:{" "}
            <span className="text-primary font-bold">{Math.max(0, score)}</span>
          </span>
          <span>
            PENALTY: <span className="penalty-text font-bold">{penalties}</span>
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="border border-border rounded-lg bg-card terminal-glow overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/20">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary/70" />
              <span className="text-xs text-primary font-bold tracking-widest">
                QUESTION {currentIndex + 1}/{questions.length}
              </span>
            </div>
            <span className="text-xs muted-text tracking-wider uppercase">
              {q.category}
            </span>
          </div>

          <div className="p-6 space-y-5">
            {/* Timer */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs muted-text tracking-wider">
                  {"// TIME REMAINING"}
                </span>
                <span
                  className={`text-sm font-bold tracking-widest ${isUrgent ? "penalty-text animate-timer-pulse" : "text-primary"}`}
                >
                  &gt;&gt; [ {String(timeLeft).padStart(2, "0")}s ] &lt;&lt;
                </span>
              </div>
              <div className="h-1 bg-muted/40 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${isUrgent ? "bg-destructive" : "bg-primary"}`}
                  style={{ width: `${timerPercent}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs muted-text">
                &gt;&gt; C PROGRAMMING CHALLENGE:
              </p>
              <p className="text-foreground text-sm sm:text-base leading-relaxed">
                {q.text}
              </p>
            </div>

            {q.codeSnippet && (
              <div className="bg-muted/30 border border-border rounded p-4 overflow-x-auto">
                <pre className="text-sm text-foreground/90 leading-relaxed whitespace-pre">
                  {q.codeSnippet}
                </pre>
              </div>
            )}

            <div className="space-y-2">
              {q.options.map((option, i) => {
                let rowClass = "answer-row";
                if (phase === "feedback") {
                  if (i === correctIdx) rowClass += " show-correct";
                  if (selectedIndex === i && selectedIndex !== null) {
                    rowClass =
                      i === correctIdx
                        ? "answer-row selected-correct"
                        : "answer-row selected-wrong";
                  }
                }
                const label = LABELS[i] ?? String.fromCharCode(65 + i);
                return (
                  <button
                    type="button"
                    key={label}
                    data-ocid={`quiz.item.${i + 1}`}
                    onClick={() => handleSelect(i)}
                    disabled={phase === "feedback"}
                    className={`w-full text-left border border-border rounded p-3 flex items-start gap-3 ${rowClass} disabled:cursor-default`}
                  >
                    <span
                      className={`shrink-0 text-xs font-bold w-6 h-6 border rounded flex items-center justify-center ${
                        phase === "feedback" && i === correctIdx
                          ? "border-primary/80 text-primary bg-primary/10"
                          : phase === "feedback" &&
                              selectedIndex === i &&
                              i !== correctIdx
                            ? "border-destructive/80 text-destructive"
                            : "border-border muted-text"
                      }`}
                    >
                      {label}
                    </span>
                    <span className="text-sm text-foreground/90">{option}</span>
                    {phase === "feedback" && i === correctIdx && (
                      <span className="ml-auto text-xs text-primary shrink-0">
                        ✓ CORRECT
                      </span>
                    )}
                    {phase === "feedback" &&
                      selectedIndex === i &&
                      i !== correctIdx && (
                        <span className="ml-auto text-xs penalty-text shrink-0">
                          ✗ WRONG
                        </span>
                      )}
                  </button>
                );
              })}
            </div>

            {phase === "feedback" && selectedIndex === -1 && (
              <div className="border border-destructive/40 bg-destructive/10 rounded p-3">
                <p className="text-xs penalty-text text-center tracking-wider">
                  {`// TIMEOUT — PENALTY APPLIED: -${TIMEOUT_PENALTY} pts`}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs">
                SCORE:{" "}
                <span className="text-primary font-bold">
                  {Math.max(0, score)}
                </span>
              </span>
              <span className="text-xs">
                PENALTY:{" "}
                <span className="penalty-text font-bold">{penalties}</span>
              </span>
              <span className="text-xs muted-text">
                {correct}/{currentIndex + (phase === "feedback" ? 1 : 0)}{" "}
                correct
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {questions.map((_, i) => (
          <div
            key={`dot-${i}-${questions[i]?.text.slice(0, 4)}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              i < currentIndex
                ? "bg-primary/60"
                : i === currentIndex
                  ? "bg-primary"
                  : "bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
