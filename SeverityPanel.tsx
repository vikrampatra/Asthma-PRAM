import { CheckCircle, AlertTriangle, AlertOctagon, ArrowRight } from 'lucide-react';
import { getSeverity } from '../data/scoring';
import { cn } from '../utils/cn';

interface SeverityPanelProps {
  score: number;
  allAnswered: boolean;
}

export default function SeverityPanel({ score, allAnswered }: SeverityPanelProps) {
  const severity = getSeverity(score);

  if (!allAnswered) {
    return (
      <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
          <ArrowRight className="h-5 w-5 text-gray-400" />
        </div>
        <p className="text-sm font-semibold text-gray-500">
          Complete all 5 criteria for severity interpretation
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Score updates in real-time as you make selections
        </p>
      </div>
    );
  }

  const getIcon = () => {
    if (severity.level === 'mild') return <CheckCircle className="h-6 w-6" />;
    if (severity.level === 'moderate') return <AlertTriangle className="h-6 w-6" />;
    return <AlertOctagon className="h-6 w-6" />;
  };

  const getBorderColor = () => {
    if (severity.level === 'mild') return 'border-green-300';
    if (severity.level === 'moderate') return 'border-amber-300';
    return 'border-red-400';
  };

  const getHeaderBg = () => {
    if (severity.level === 'mild') return 'bg-green-50 text-green-800';
    if (severity.level === 'moderate') return 'bg-amber-50 text-amber-800';
    return 'bg-red-50 text-red-800';
  };

  const getBulletColor = () => {
    if (severity.level === 'mild') return 'bg-green-500';
    if (severity.level === 'moderate') return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className={cn('overflow-hidden rounded-xl border-2 bg-white', getBorderColor())}>
      {/* Header */}
      <div className={cn('flex items-center gap-3 px-5 py-3', getHeaderBg())}>
        {getIcon()}
        <div>
          <h3 className="text-base font-bold">
            {severity.label} Exacerbation
          </h3>
          <p className="text-xs font-medium opacity-75">
            Score Range: {severity.range}
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="px-5 py-4">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-gray-500">
          Recommended Management
        </p>
        <ul className="space-y-2">
          {severity.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 leading-snug">
              <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', getBulletColor())} />
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
