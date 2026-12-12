import { useMemo, useState } from 'react';
import {
  CheckSquare,
  Droplets,
  HelpCircle,
  Lightbulb,
  Plus,
  RefreshCw,
  RotateCcw,
  Square,
  Trophy,
} from 'lucide-react';
import {
  DAILY_CHECKLIST,
  QUIZ_QUESTIONS,
  WATER_TIPS,
  type WaterTip,
} from '../data/waterData';

interface InteractiveHubProps {
  bonusLitres: number;
  onAddBonusLitres: (amount: number) => void;
  onResetBonusLitres: () => void;
  checkedHabits: string[];
  onToggleHabit: (id: string) => void;
  onResetHabits: () => void;
  pledgeLitres: number;
}

export function InteractiveHub({
  bonusLitres,
  onAddBonusLitres,
  onResetBonusLitres,
  checkedHabits,
  onToggleHabit,
  onResetHabits,
  pledgeLitres,
}: InteractiveHubProps) {
  // Tips generator state
  const [tipCategory, setTipCategory] = useState<'All' | WaterTip['category']>('All');
  const [tipIndex, setTipIndex] = useState(0);

  // Quiz state
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredTips = useMemo(() => {
    if (tipCategory === 'All') return WATER_TIPS;
    return WATER_TIPS.filter((t) => t.category === tipCategory);
  }, [tipCategory]);

  const activeTip = filteredTips[tipIndex % filteredTips.length] ?? WATER_TIPS[0];

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % filteredTips.length);
  };

  const handleCategoryChange = (cat: 'All' | WaterTip['category']) => {
    setTipCategory(cat);
    setTipIndex(0);
  };

  // Checklist & drop counter math
  const checklistLitres = useMemo(() => {
    return DAILY_CHECKLIST.reduce(
      (sum, item) => (checkedHabits.includes(item.id) ? sum + item.litresPerDay : sum),
      0
    );
  }, [checkedHabits]);

  const totalLitresSaved = bonusLitres + checklistLitres + pledgeLitres;
  // 1 drop = ~0.05 ml in reality; for visual counter we show drops conserved (~20 drops/ml or symbolic conservation drops = litres * 20)
  const dropsConserved = totalLitresSaved * 20;
  const fillPercent = Math.min(100, Math.round((totalLitresSaved / 250) * 100));

  // Quiz handlers
  const question = QUIZ_QUESTIONS[currentQ];
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  const handleSelectAnswer = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQ + 1 >= QUIZ_QUESTIONS.length) {
      setQuizFinished(true);
    } else {
      setCurrentQ((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQ(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <section id="interactive-tools" className="py-16 lg:py-24 bg-white border-b border-sky-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            08. Interactive Conservation Lab
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
            Track, Learn, and Test Your Water Impact
          </h2>
          <p className="mt-3 text-base text-[#33546D] leading-relaxed">
            Use the live water-drop counter, tips generator, daily conservation checklist, and SDG 6 quiz to build lasting water-saving habits.
          </p>
        </div>

        {/* Row 1: Animated Water-Drop Counter + Water-Saving Tips Generator */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Animated Water-Drop Counter */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8FBFE] border border-sky-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    Live Conservation Tracker
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#082F49]">
                    Animated Water-Drop Counter
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onResetBonusLitres}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#33546D] bg-white border border-sky-200 hover:border-[#0284C7] hover:text-[#082F49] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Quick Adds</span>
                </button>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
                {/* Animated SVG Droplet */}
                <div className="relative w-36 h-44 shrink-0 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full border border-[#38BDF8]/40 animate-ripple-ring"
                  />
                  <svg
                    viewBox="0 0 120 150"
                    className="w-32 h-40 animate-gentle-float drop-shadow-sm"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="waterDropClip">
                        <path d="M60 8 C60 8 14 66 14 98 C14 124.5 34.6 144 60 144 C85.4 144 106 124.5 106 98 C106 66 60 8 60 8 Z" />
                      </clipPath>
                      <linearGradient id="dropFillGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#0284C7" />
                      </linearGradient>
                    </defs>

                    {/* Outer droplet track */}
                    <path
                      d="M60 8 C60 8 14 66 14 98 C14 124.5 34.6 144 60 144 C85.4 144 106 124.5 106 98 C106 66 60 8 60 8 Z"
                      fill="#E0F2FE"
                      stroke="#0284C7"
                      strokeWidth="3"
                    />

                    {/* Rising fill level */}
                    <g clipPath="url(#waterDropClip)">
                      <g
                        style={{
                          transform: `translateY(${144 - (fillPercent / 100) * 124}px)`,
                          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <path
                          className="animate-wave-drift"
                          d="M-30 6 Q -10 0 10 6 T 50 6 T 90 6 T 130 6 T 170 6 L 170 160 L -30 160 Z"
                          fill="url(#dropFillGrad)"
                        />
                      </g>
                    </g>

                    {/* Highlight specular reflection */}
                    <path
                      d="M36 88 C34 104 40 116 48 122"
                      fill="none"
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Live Counters */}
                <div className="flex-1 w-full space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-white border border-sky-200/80">
                      <p className="text-xs font-medium text-[#4A6B82]">Total Saved</p>
                      <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#0369A1]">
                        {totalLitresSaved} L
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-sky-200/80">
                      <p className="text-xs font-medium text-[#4A6B82]">Drops Count</p>
                      <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#082F49]">
                        {dropsConserved.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs text-[#33546D] mb-1.5">
                      <span>Daily Goal Progress (250 L target)</span>
                      <span className="font-mono tabular-nums font-semibold">{fillPercent}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#E0F2FE] overflow-hidden">
                      <div
                        className="h-full bg-[#0284C7] rounded-full transition-all duration-300"
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick-log buttons */}
            <div className="mt-6 pt-5 border-t border-sky-200/80">
              <p className="text-xs font-medium text-[#33546D] mb-3">
                Tap an action to add saved water drops:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: '+5 L Closed Tap', amount: 5 },
                  { label: '+15 L Bucket Wash', amount: 15 },
                  { label: '+25 L Fixed Leak', amount: 25 },
                ].map((btn) => (
                  <button
                    key={btn.amount}
                    type="button"
                    onClick={() => onAddBonusLitres(btn.amount)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{btn.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Water-Saving Tips Generator */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#EFF8FC] border border-sky-200 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    Smart Idea Deck
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#082F49]">
                    Water-Saving Tips Generator
                  </h3>
                </div>

                {/* Category Filter Tabs */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-white border border-sky-200">
                  {(['All', 'Home', 'Campus', 'Community'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        tipCategory === cat
                          ? 'bg-[#0284C7] text-white'
                          : 'text-[#33546D] hover:text-[#082F49]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Generated Tip Surface */}
              <div className="mt-6 p-6 rounded-xl bg-white border border-sky-200/80">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A6B82]">
                  <span className="font-semibold text-[#0284C7]">
                    {activeTip.category} Tip · #{(tipIndex % filteredTips.length) + 1} of {filteredTips.length}
                  </span>
                  <span className="font-mono tabular-nums font-medium text-[#0369A1]">
                    Est. {activeTip.litresSaved}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF8FC] flex items-center justify-center shrink-0">
                    <Lightbulb className="w-5 h-5 text-[#0284C7]" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-[#082F49]">
                      {activeTip.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-[#33546D] leading-relaxed">
                      {activeTip.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-sky-200/80">
              <p className="text-xs text-[#4A6B82]">
                Filter by setting or generate another actionable tip.
              </p>
              <button
                type="button"
                onClick={handleNextTip}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#082F49] hover:bg-[#0C4A6E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Generate New Tip</span>
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Daily Water Conservation Checklist + Water Conservation Quiz */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Daily Water Conservation Checklist */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8FBFE] border border-sky-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    Daily Habit Tracker
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#082F49]">
                    Daily Water Conservation Checklist
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onResetHabits}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#33546D] bg-white border border-sky-200 hover:border-[#0284C7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs sm:text-sm text-[#33546D]">
                <span className="font-mono tabular-nums">
                  {checkedHabits.length} / {DAILY_CHECKLIST.length} completed
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#0369A1]">
                  +{checklistLitres} L conserved today
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {DAILY_CHECKLIST.map((habit) => {
                  const checked = checkedHabits.includes(habit.id);
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      onClick={() => onToggleHabit(habit.id)}
                      aria-pressed={checked}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        checked
                          ? 'bg-[#E0F2FE] border-[#7DD3FC] text-[#082F49]'
                          : 'bg-white border-sky-200/80 text-[#0B253A] hover:border-[#0284C7]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {checked ? (
                          <CheckSquare className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-[#7AA0B8] shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm leading-snug ${checked ? 'font-medium' : ''}`}>
                          {habit.label}
                        </span>
                      </div>
                      <span className="font-mono tabular-nums text-xs font-medium text-[#0369A1] shrink-0">
                        +{habit.litresPerDay} L
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Water Conservation Quiz with Scores */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#082F49] text-white flex flex-col justify-between">
            {!quizFinished ? (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#7DD3FC]">
                      Knowledge Check · SDG 6
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      Water Conservation Quiz
                    </h3>
                  </div>
                  <div className="text-right font-mono tabular-nums text-xs text-[#BAE6FD] shrink-0">
                    <div>
                      Question {currentQ + 1}/{QUIZ_QUESTIONS.length}
                    </div>
                    <div className="text-white font-semibold mt-0.5">
                      Score: {score}
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 w-full h-1.5 rounded-full bg-[#0C3B5B] overflow-hidden">
                  <div
                    className="h-full bg-[#38BDF8] transition-all duration-200"
                    style={{
                      width: `${((currentQ + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-6">
                  <div className="flex items-start gap-2.5">
                    <HelpCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-1" />
                    <h4 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                      {question.question}
                    </h4>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {question.options.map((option, idx) => {
                      const isThisSelected = selectedOption === idx;
                      const isThisCorrect = idx === question.correctIndex;

                      let btnStyle =
                        'bg-[#0C3B5B] border-sky-700/70 text-sky-50 hover:border-[#38BDF8] hover:bg-[#10476D]';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-[#065F46] border-[#34D399] text-white';
                        } else if (isThisSelected) {
                          btnStyle = 'bg-[#7F1D1D] border-[#F87171] text-white';
                        } else {
                          btnStyle = 'bg-[#0A304A] border-sky-800/50 text-sky-200/60';
                        }
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectAnswer(idx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors duration-150 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {isAnswered && isThisCorrect && (
                            <span className="text-xs font-semibold text-[#6EE7B7] shrink-0">
                              Correct
                            </span>
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <span className="text-xs font-semibold text-[#FCA5A5] shrink-0">
                              Incorrect
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="mt-5 p-4 rounded-xl bg-[#062438] border border-sky-700/60">
                      <p className="text-xs font-semibold text-[#7DD3FC]">
                        {isCorrect ? 'Well Done — Correct Answer' : 'Learning Note'}
                      </p>
                      <p className="mt-1 text-sm text-sky-100 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-start py-6">
                <div className="w-12 h-12 rounded-xl bg-[#0C3B5B] border border-sky-600 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-[#38BDF8]" />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-wider text-[#7DD3FC] uppercase">
                  Quiz Complete
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-white">
                  You Scored{' '}
                  <span className="font-mono tabular-nums text-[#38BDF8]">
                    {score} / {QUIZ_QUESTIONS.length}
                  </span>
                </h3>
                <p className="mt-3 text-base text-sky-100 leading-relaxed">
                  {score >= 5
                    ? 'Excellent command of clean water, hygiene, and UN SDG 6 principles. Share these practices in your school and neighbourhood.'
                    : score >= 3
                    ? 'Solid awareness! Review the practical solutions and health sections above to master every clean water practice.'
                    : 'Every learning step matters. Explore the sections above and retake the quiz to boost your score.'}
                </p>

                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            )}

            {!quizFinished && (
              <div className="mt-6 pt-5 border-t border-sky-700/60 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="text-xs font-medium text-sky-200 hover:text-white transition-colors"
                >
                  Restart Quiz
                </button>
                <button
                  type="button"
                  disabled={!isAnswered}
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0EA5E9] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Droplets className="w-4 h-4" />
                  <span>
                    {currentQ + 1 >= QUIZ_QUESTIONS.length
                      ? 'View Final Score'
                      : 'Next Question'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
