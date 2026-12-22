import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../components/Link';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-10">
      <header className="space-y-3 pb-6 border-b border-[#DCE5EE]">
        <p className="text-xs font-medium text-[#0F5C73]">About</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1A26]">
          About Creatine Water Calculator
        </h1>
        <p className="text-base text-[#4A5C6E] leading-relaxed">
          A straightforward, transparent hydration estimator built to replace confusing gym rumors with practical daily ranges.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0E1A26]">Why we built this tool</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          People starting creatine monohydrate often encounter conflicting advice online—from telling everyone to force a
          gallon of extra water each day to claiming caffeine completely ruins supplementation. Creatine Water Calculator
          cuts through that noise with a fast, free, client-side calculator and concise educational guides grounded in
          practical hydration math.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0E1A26]">Methodology summary</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          Every calculation runs directly in your browser using an open, inspectable formula rather than a black-box score:
        </p>
        <div className="bg-white border border-[#D9E2EC] rounded-xl p-5 space-y-3 text-sm text-[#334E68] leading-relaxed">
          <p className="font-mono text-xs sm:text-sm text-[#0E1A26] bg-[#F7FAFC] border border-[#E6EDF3] rounded-lg p-3 overflow-x-auto">
            Daily Total (mL) = (weight_kg × 33) + activity + climate + (workout_min × sweat_rate) + (dose_g × 60)
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong>Base fluid (~30–35 mL/kg):</strong> uses 30 mL/kg for the low estimate, 33 mL/kg for the midpoint,
              and 35 mL/kg for the upper estimate.
            </li>
            <li>
              <strong>Activity &amp; climate adjustments:</strong> modest additive buffers for non-exercise movement
              (0–750 mL) and ambient heat/humidity (0–700 mL).
            </li>
            <li>
              <strong>Workout &amp; sweat replacement:</strong> scales workout duration (minutes) by an estimated sweat rate
              of 6 to 16 mL/min (~360 to 960 mL/hr).
            </li>
            <li>
              <strong>Creatine mixing &amp; buffer:</strong> assumes ~240–350 mL per ~5 g serving (~48–70 mL/g, midpoint
              60 mL/g), splitting higher loading doses into multiple comfortable servings.
            </li>
          </ul>
        </div>
        <p className="text-sm text-[#4A5C6E] leading-relaxed">
          Total fluid estimates include water from drinking water, other beverages, and moisture contained in food—not just
          plain water alone. Individual hydration needs vary significantly with health status, diet, altitude, and medications.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0E1A26]">Editorial standards &amp; privacy</h2>
        <p className="text-base text-[#243B53] leading-[1.75]">
          We do not require accounts, do not collect or transmit calculator inputs to any server, and do not sell dietary
          supplements. All guides avoid exaggerated claims and clearly remind readers to follow product labels and consult
          qualified healthcare professionals when appropriate.
        </p>
      </section>

      <DisclaimerBanner />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors min-h-[44px]"
        >
          Use the calculator
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          to="/contact"
          onNavigate={onNavigate}
          className="text-sm font-semibold text-[#0F5C73] hover:underline underline-offset-4"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
};
