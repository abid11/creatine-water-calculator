import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface DisclaimerBannerProps {
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ compact = false }) => {
  return (
    <aside
      aria-label="Educational medical disclaimer"
      className={`rounded-xl bg-[#F0F6F8] border border-[#CFE0E8] text-[#243B53] ${
        compact ? 'p-3.5 text-xs' : 'p-4 sm:p-5 text-sm'
      } leading-relaxed`}
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-[#0F5C73] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-[#0E1A26]">Educational information only — not medical advice.</strong>{' '}
          This calculator and accompanying guides provide general hydration estimates for healthy adults and do not replace
          personalized advice from a qualified healthcare professional. Consult your doctor before using creatine or changing
          fluid intake—especially if you have kidney issues, take medication, or are pregnant or nursing. Always follow your
          product label.
        </p>
      </div>
    </aside>
  );
};
