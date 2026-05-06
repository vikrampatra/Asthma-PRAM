import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100">
            <ShieldCheck className="h-4 w-4 text-gray-500" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold leading-relaxed text-gray-600">
              This tool is intended for use by healthcare professionals. Clinical decisions must be
              based on full patient assessment and emergency judgment.
            </p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              The PRAM score is a validated clinical tool for children ages 1–17 with acute asthma
              exacerbations. It should not replace clinical judgment or be used as the sole basis
              for treatment decisions. Always consider the full clinical context.
            </p>
            <div className="flex items-center gap-1 pt-1">
              <p className="text-[11px] font-bold text-gray-500">
                An ISAAS initiative by Dr. Vikram Patra
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
