import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { RED_FLAGS } from '../data/scoring';
import { cn } from '../utils/cn';

interface RedFlagPanelProps {
  score: number;
  allAnswered: boolean;
  activeFlags: Set<string>;
  onToggleFlag: (flagId: string) => void;
}

export default function RedFlagPanel({
  score,
  allAnswered,
  activeFlags,
  onToggleFlag,
}: RedFlagPanelProps) {
  const isSevere = score >= 8 && allAnswered;
  const hasRedFlags = activeFlags.size > 0;
  const showCriticalAlert = isSevere && hasRedFlags;

  return (
    <div className="space-y-3">
      {/* Red Flag Selector */}
      <div className={cn(
        'rounded-xl border-2 bg-white p-4 transition-colors',
        showCriticalAlert ? 'border-red-400' : 'border-gray-200'
      )}>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50">
            <ShieldAlert className="h-4 w-4 text-red-600" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Red Flag Assessment</h3>
            <p className="text-[11px] text-gray-500">Check any clinical red flags present</p>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {RED_FLAGS.map((flag) => {
            const isActive = activeFlags.has(flag.id);
            return (
              <button
                key={flag.id}
                onClick={() => onToggleFlag(flag.id)}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg border-2 px-3 py-2.5 text-left transition-all',
                  isActive
                    ? 'border-red-500 bg-red-50 text-red-900'
                    : 'border-gray-150 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                )}
              >
                <div
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all',
                    isActive
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300 bg-white'
                  )}
                >
                  {isActive && (
                    <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold leading-tight">{flag.label}</p>
                  <p className="text-[10px] opacity-60 leading-tight">{flag.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Critical Alert Banner */}
      {showCriticalAlert && (
        <div className="pulse-alert overflow-hidden rounded-xl border-2 border-red-500 bg-red-600 p-4 text-white">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wide">
                ⚠ Impending Respiratory Failure
              </h3>
              <p className="mt-1 text-sm font-semibold text-red-100 leading-snug">
                Immediate Critical Care Required
              </p>
              <p className="mt-2 text-xs text-red-200 leading-relaxed">
                Severe PRAM score with critical red flags detected. Activate emergency response,
                prepare for advanced airway management, and initiate PICU consultation immediately.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
