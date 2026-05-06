import { getSeverity } from '../data/scoring';
import { cn } from '../utils/cn';

interface ScoreDisplayProps {
  score: number;
  totalAnswered: number;
  totalCriteria: number;
}

export default function ScoreDisplay({ score, totalAnswered, totalCriteria }: ScoreDisplayProps) {
  const severity = getSeverity(score);
  const percentage = (score / 12) * 100;
  const allAnswered = totalAnswered === totalCriteria;

  const getGaugeColor = () => {
    if (!allAnswered) return 'bg-gray-300';
    if (score <= 3) return 'bg-green-500';
    if (score <= 7) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getScoreColor = () => {
    if (!allAnswered) return 'text-gray-400';
    if (score <= 3) return 'text-green-600';
    if (score <= 7) return 'text-amber-600';
    return 'text-red-600';
  };

  const getSeverityBg = () => {
    if (!allAnswered) return 'bg-gray-50 border-gray-200';
    if (score <= 3) return 'severity-mild';
    if (score <= 7) return 'severity-moderate';
    return 'severity-severe';
  };

  const getGlowColor = () => {
    if (!allAnswered) return '';
    if (score <= 3) return 'shadow-green-200/50 shadow-lg';
    if (score <= 7) return 'shadow-amber-200/50 shadow-lg';
    return 'shadow-red-300/50 shadow-xl';
  };

  return (
    <div className={cn('rounded-2xl border-2 p-5 transition-all duration-500', getSeverityBg(), getGlowColor())}>
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-current opacity-60">
          PRAM Score
        </p>
        <div className={cn('my-2 text-6xl font-black tabular-nums tracking-tighter transition-colors duration-300', getScoreColor())}>
          {score}
        </div>
        <p className="text-sm font-medium text-current opacity-70">
          out of 12
        </p>
      </div>

      {/* Gauge */}
      <div className="mt-4">
        <div className="relative h-3 overflow-hidden rounded-full bg-black/10">
          <div
            className={cn('gauge-fill absolute inset-y-0 left-0 rounded-full', getGaugeColor())}
            style={{ width: `${Math.max(percentage, allAnswered ? 2 : 0)}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-wider opacity-50">
          <span>Mild</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
      </div>

      {/* Completion Status */}
      <div className="mt-3 text-center">
        <span className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
          allAnswered ? 'bg-black/10 text-current' : 'bg-amber-100 text-amber-800'
        )}>
          {allAnswered ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Assessment Complete — {severity.label}
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              {totalAnswered}/{totalCriteria} criteria scored
            </>
          )}
        </span>
      </div>
    </div>
  );
}
