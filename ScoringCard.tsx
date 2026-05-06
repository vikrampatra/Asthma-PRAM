import { Info, Activity, User, Hand, Stethoscope, Wind } from 'lucide-react';
import type { ScoringCriterion } from '../types';
import { cn } from '../utils/cn';
import { useState } from 'react';

const iconMap: Record<string, React.ElementType> = {
  activity: Activity,
  user: User,
  hand: Hand,
  stethoscope: Stethoscope,
  wind: Wind,
};

interface ScoringCardProps {
  criterion: ScoringCriterion;
  selectedIndex: number | null;
  onSelect: (criterionId: string, optionIndex: number, points: number) => void;
  criterionNumber: number;
}

export default function ScoringCard({
  criterion,
  selectedIndex,
  onSelect,
  criterionNumber,
}: ScoringCardProps) {
  const [showNote, setShowNote] = useState(false);
  const IconComponent = iconMap[criterion.icon] || Activity;

  return (
    <div className="score-card border-gray-200">
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <IconComponent className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 leading-tight">
              <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gray-800 text-[10px] font-bold text-white">
                {criterionNumber}
              </span>
              {criterion.title}
            </h3>
          </div>
        </div>
        <button
          onClick={() => setShowNote(!showNote)}
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors',
            showNote
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
          )}
          title="Clinical note"
        >
          <Info className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Helper Note */}
      {showNote && (
        <div className="mb-3 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 text-xs leading-relaxed text-blue-800">
          <span className="font-semibold">Note:</span> {criterion.helperNote}
        </div>
      )}

      {/* Options */}
      <div className="grid gap-2">
        {criterion.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          return (
            <button
              key={index}
              onClick={() => onSelect(criterion.id, index, option.points)}
              className={cn(
                'score-option',
                isSelected && 'selected'
              )}
            >
              {/* Radio indicator */}
              <div
                className={cn(
                  'mr-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
                  isSelected
                    ? 'border-blue-600 bg-blue-600'
                    : 'border-gray-300 bg-white'
                )}
              >
                {isSelected && (
                  <div className="h-2 w-2 rounded-full bg-white" />
                )}
              </div>
              <span className="text-left leading-snug">{option.label}</span>
              <span className="points-badge">{option.points}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
