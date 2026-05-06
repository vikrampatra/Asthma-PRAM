import { History, TrendingDown, TrendingUp, Minus, Save } from 'lucide-react';
import type { AssessmentRecord } from '../types';
import { cn } from '../utils/cn';

interface ScoreHistoryProps {
  records: AssessmentRecord[];
  currentScore: number;
  allAnswered: boolean;
  onSave: () => void;
}

export default function ScoreHistory({ records, currentScore, allAnswered, onSave }: ScoreHistoryProps) {
  const lastRecord = records.length > 0 ? records[records.length - 1] : null;
  const trend = lastRecord ? currentScore - lastRecord.score : 0;

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getSeverityBadge = (level: string) => {
    const map: Record<string, string> = {
      mild: 'bg-green-100 text-green-800',
      moderate: 'bg-amber-100 text-amber-800',
      severe: 'bg-red-100 text-red-800',
    };
    return map[level] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="rounded-xl border-2 border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50">
            <History className="h-4 w-4 text-purple-600" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Score History</h3>
            <p className="text-[11px] text-gray-500">Track response to treatment</p>
          </div>
        </div>

        <button
          onClick={onSave}
          disabled={!allAnswered}
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition active:scale-95',
            allAnswered
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          )}
        >
          <Save className="h-3.5 w-3.5" />
          Save Score
        </button>
      </div>

      {/* Trend Indicator */}
      {allAnswered && lastRecord && (
        <div className={cn(
          'mb-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold',
          trend < 0 ? 'bg-green-50 text-green-700' : trend > 0 ? 'bg-red-50 text-red-700' : 'bg-gray-50 text-gray-600'
        )}>
          {trend < 0 ? (
            <TrendingDown className="h-4 w-4" />
          ) : trend > 0 ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <Minus className="h-4 w-4" />
          )}
          {trend < 0
            ? `Improved by ${Math.abs(trend)} points since last assessment`
            : trend > 0
              ? `Worsened by ${trend} points since last assessment`
              : 'No change since last assessment'
          }
        </div>
      )}

      {/* History List */}
      {records.length === 0 ? (
        <div className="rounded-lg bg-gray-50 py-4 text-center text-xs text-gray-400">
          No saved scores yet — save your first assessment
        </div>
      ) : (
        <div className="space-y-1.5 max-h-40 overflow-y-auto">
          {records.slice().reverse().map((record, i) => (
            <div key={record.timestamp} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400">
                  #{records.length - i}
                </span>
                <span className="text-xs text-gray-600">
                  {formatTime(record.timestamp)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black tabular-nums text-gray-800">
                  {record.score}/12
                </span>
                <span className={cn(
                  'rounded-full px-2 py-0.5 text-[10px] font-bold uppercase',
                  getSeverityBadge(record.severity)
                )}>
                  {record.severity}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
