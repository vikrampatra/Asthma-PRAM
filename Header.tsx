import { Activity, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
}

export default function Header({ onReset }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white shadow-lg">
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Activity className="h-6 w-6 text-blue-200" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight sm:text-xl">
                Pediatric Respiratory Assessment Measure
              </h1>
              <p className="mt-0.5 text-sm font-medium text-blue-200">
                Acute Asthma Severity Scoring Tool
              </p>
              <p className="mt-1 text-xs text-blue-300">
                Ages 1–17 · Validated 12-point scale
              </p>
              <p className="mt-1 text-[11px] font-medium text-blue-200/80">
                An ISAAS initiative by Dr. Vikram Patra
              </p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95"
            title="Reset all inputs"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
}
