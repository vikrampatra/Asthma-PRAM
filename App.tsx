import { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import ScoringCard from './components/ScoringCard';
import ScoreDisplay from './components/ScoreDisplay';
import SeverityPanel from './components/SeverityPanel';
import RedFlagPanel from './components/RedFlagPanel';
import ReassessmentTimer from './components/ReassessmentTimer';
import ScoreHistory from './components/ScoreHistory';
import Footer from './components/Footer';
import { SCORING_CRITERIA, getSeverity } from './data/scoring';
import type { AssessmentRecord } from './types';

interface Selections {
  [criterionId: string]: { index: number; points: number };
}

export default function App() {
  const [selections, setSelections] = useState<Selections>({});
  const [redFlags, setRedFlags] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<AssessmentRecord[]>([]);

  // Computed values
  const totalScore = useMemo(() => {
    return Object.values(selections).reduce((sum, sel) => sum + sel.points, 0);
  }, [selections]);

  const totalAnswered = Object.keys(selections).length;
  const allAnswered = totalAnswered === SCORING_CRITERIA.length;

  // Handlers
  const handleSelect = useCallback(
    (criterionId: string, optionIndex: number, points: number) => {
      setSelections((prev) => ({
        ...prev,
        [criterionId]: { index: optionIndex, points },
      }));
    },
    []
  );

  const handleToggleFlag = useCallback((flagId: string) => {
    setRedFlags((prev) => {
      const next = new Set(prev);
      if (next.has(flagId)) {
        next.delete(flagId);
      } else {
        next.add(flagId);
      }
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    setSelections({});
    setRedFlags(new Set());
  }, []);

  const handleSaveScore = useCallback(() => {
    if (!allAnswered) return;
    const severity = getSeverity(totalScore);
    const record: AssessmentRecord = {
      timestamp: Date.now(),
      score: totalScore,
      severity: severity.level,
      selections: Object.fromEntries(
        Object.entries(selections).map(([k, v]) => [k, v.points])
      ),
    };
    setHistory((prev) => [...prev, record]);
  }, [allAnswered, totalScore, selections]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header onReset={handleReset} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-5 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[1fr,340px]">
          {/* Left Column — Scoring Inputs */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                Clinical Assessment
              </h2>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                {totalAnswered}/{SCORING_CRITERIA.length} scored
              </span>
            </div>

            {SCORING_CRITERIA.map((criterion, index) => (
              <ScoringCard
                key={criterion.id}
                criterion={criterion}
                selectedIndex={
                  selections[criterion.id]?.index ?? null
                }
                onSelect={handleSelect}
                criterionNumber={index + 1}
              />
            ))}
          </div>

          {/* Right Column — Score & Interpretation (sticky on desktop) */}
          <div className="space-y-4 lg:sticky lg:top-5 lg:self-start">
            <ScoreDisplay
              score={totalScore}
              totalAnswered={totalAnswered}
              totalCriteria={SCORING_CRITERIA.length}
            />

            <SeverityPanel
              score={totalScore}
              allAnswered={allAnswered}
            />

            <ReassessmentTimer />

            <ScoreHistory
              records={history}
              currentScore={totalScore}
              allAnswered={allAnswered}
              onSave={handleSaveScore}
            />
          </div>
        </div>

        {/* Red Flag Panel — Full Width */}
        <div className="mt-5">
          <RedFlagPanel
            score={totalScore}
            allAnswered={allAnswered}
            activeFlags={redFlags}
            onToggleFlag={handleToggleFlag}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
