import { useState, useEffect, useCallback, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '../utils/cn';

interface ReassessmentTimerProps {
  defaultMinutes?: number;
}

export default function ReassessmentTimer({ defaultMinutes = 20 }: ReassessmentTimerProps) {
  const [totalSeconds, setTotalSeconds] = useState(defaultMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const isExpired = totalSeconds <= 0 && hasStarted;
  const isWarning = totalSeconds <= 120 && totalSeconds > 0 && hasStarted;

  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, totalSeconds]);

  useEffect(() => {
    if (totalSeconds <= 0 && isRunning) {
      setIsRunning(false);
    }
  }, [totalSeconds, isRunning]);

  const handleStart = useCallback(() => {
    if (totalSeconds <= 0) {
      setTotalSeconds(defaultMinutes * 60);
    }
    setIsRunning(true);
    setHasStarted(true);
  }, [totalSeconds, defaultMinutes]);

  const handlePause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setHasStarted(false);
    setTotalSeconds(defaultMinutes * 60);
  }, [defaultMinutes]);

  return (
    <div className={cn(
      'rounded-xl border-2 bg-white p-4 transition-all',
      isExpired ? 'border-red-400 bg-red-50' : isWarning ? 'border-amber-300' : 'border-gray-200'
    )}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg',
            isExpired ? 'bg-red-100' : 'bg-indigo-50'
          )}>
            <Timer className={cn('h-4 w-4', isExpired ? 'text-red-600' : 'text-indigo-600')} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Reassessment Timer</h3>
            <p className="text-[11px] text-gray-500">
              {isExpired ? 'Time for reassessment!' : `${defaultMinutes} min default`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={cn(
            'min-w-[72px] text-right font-mono text-xl font-black tabular-nums',
            isExpired ? 'text-red-600' : isWarning ? 'text-amber-600' : 'text-gray-900'
          )}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>

          <div className="flex gap-1">
            {isRunning ? (
              <button
                onClick={handlePause}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition hover:bg-gray-200 active:scale-95"
              >
                <Pause className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleStart}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 active:scale-95"
              >
                <Play className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={handleReset}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition hover:bg-gray-200 active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {isExpired && (
        <div className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-center text-xs font-bold text-red-700">
          ⏰ Reassessment is due — re-evaluate PRAM score now
        </div>
      )}
    </div>
  );
}
