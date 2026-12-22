import React, { useMemo, useState } from 'react';
import { Copy, Check, Printer, RotateCcw, AlertCircle, Info, Droplets } from 'lucide-react';
import {
  ACTIVITY_OPTIONS,
  CALCULATOR_PRESETS,
  CLIMATE_OPTIONS,
  DEFAULT_INPUT,
  SWEAT_OPTIONS,
  calculateHydration,
  convertWeight,
  formatSummaryText,
  validateInput,
  type ActivityLevel,
  type CalculatorInput,
  type ClimateLevel,
  type CreatinePhase,
  type SweatLevel,
  type WeightUnit,
} from '../lib/calculator';

interface CalculatorProps {
  onNavigate?: (path: string) => void;
}

export const Calculator: React.FC<CalculatorProps> = () => {
  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT);
  const [rawWeight, setRawWeight] = useState<string>(String(DEFAULT_INPUT.weight));
  const [rawDose, setRawDose] = useState<string>(String(DEFAULT_INPUT.doseG));
  const [rawMinutes, setRawMinutes] = useState<string>(String(DEFAULT_INPUT.workoutMinutes));
  const [copied, setCopied] = useState(false);
  const [showFormula, setShowFormula] = useState(false);
  const [activePreset, setActivePreset] = useState<string>('standard-lifter');

  const errors = useMemo(() => validateInput(input), [input]);
  const hasErrors = Object.keys(errors).length > 0;
  const result = useMemo(() => (hasErrors ? null : calculateHydration(input)), [input, hasErrors]);

  const handleUnitChange = (nextUnit: WeightUnit) => {
    if (nextUnit === input.unit) return;
    const converted = convertWeight(input.weight, input.unit, nextUnit);
    setInput((prev) => ({ ...prev, unit: nextUnit, weight: converted }));
    setRawWeight(Number.isFinite(converted) ? String(converted) : '');
    setActivePreset('');
  };

  const handlePhaseChange = (phase: CreatinePhase) => {
    let nextDose = input.doseG;
    if (phase === 'loading' && input.doseG <= 10) {
      nextDose = 20;
    } else if (phase === 'maintenance' && input.doseG >= 15) {
      nextDose = 5;
    }
    setInput((prev) => ({ ...prev, phase, doseG: nextDose }));
    setRawDose(String(nextDose));
    setActivePreset('');
  };

  const handlePreset = (presetId: string) => {
    const preset = CALCULATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setInput(preset.input);
    setRawWeight(String(preset.input.weight));
    setRawDose(String(preset.input.doseG));
    setRawMinutes(String(preset.input.workoutMinutes));
    setActivePreset(preset.id);
  };

  const handleReset = () => {
    setInput(DEFAULT_INPUT);
    setRawWeight(String(DEFAULT_INPUT.weight));
    setRawDose(String(DEFAULT_INPUT.doseG));
    setRawMinutes(String(DEFAULT_INPUT.workoutMinutes));
    setActivePreset('standard-lifter');
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = formatSummaryText(input, result);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="calculator" aria-label="Creatine water intake calculator" className="scroll-mt-20">
      {/* Quick Presets */}
      <div className="mb-5 no-print">
        <p className="text-xs font-medium text-[#4A5C6E] mb-2">Quick presets</p>
        <div className="flex flex-wrap gap-2">
          {CALCULATOR_PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePreset(preset.id)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  isActive
                    ? 'bg-[#0F5C73] text-white border-[#0F5C73]'
                    : 'bg-white text-[#0E1A26] border-[#D9E2EC] hover:border-[#0F5C73] hover:text-[#0F5C73]'
                }`}
              >
                {preset.name}
                <span className={`ml-1.5 font-mono text-[11px] ${isActive ? 'text-[#CFE9F0]' : 'text-[#627D98]'}`}>
                  {preset.summary}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Inputs */}
        <div className="lg:col-span-5 bg-white border border-[#D9E2EC] rounded-xl p-5 sm:p-6 print-surface">
          <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E6EDF3]">
            <h2 className="text-base font-semibold text-[#0E1A26]">Your profile &amp; dosing</h2>
            <button
              type="button"
              onClick={handleReset}
              className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5C6E] hover:text-[#0F5C73] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="space-y-5">
            {/* Bodyweight + Unit toggle */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="calc-weight" className="text-sm font-medium text-[#0E1A26]">
                  Bodyweight
                </label>
                <div
                  role="group"
                  aria-label="Bodyweight unit"
                  className="inline-flex p-0.5 bg-[#EFF4F8] border border-[#D9E2EC] rounded-lg"
                >
                  {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => handleUnitChange(u)}
                      aria-pressed={input.unit === u}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors min-w-[44px] min-h-[32px] cursor-pointer ${
                        input.unit === u
                          ? 'bg-white text-[#0F5C73] shadow-xs'
                          : 'text-[#4A5C6E] hover:text-[#0E1A26]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <input
                  id="calc-weight"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min={input.unit === 'kg' ? 30 : 66}
                  max={input.unit === 'kg' ? 250 : 551}
                  value={rawWeight}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRawWeight(val);
                    setActivePreset('');
                    setInput((prev) => ({ ...prev, weight: val === '' ? NaN : parseFloat(val) }));
                  }}
                  aria-invalid={Boolean(errors.weight)}
                  aria-describedby={errors.weight ? 'err-weight' : undefined}
                  className={`w-full rounded-lg border px-3.5 py-2.5 pr-12 font-mono text-base text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] ${
                    errors.weight ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#0F5C73]'
                  }`}
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs font-medium text-[#627D98] pointer-events-none">
                  {input.unit}
                </span>
              </div>
              {errors.weight && (
                <p id="err-weight" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.weight}
                </p>
              )}
            </div>

            {/* Phase Selector: Maintenance vs Loading */}
            <div>
              <span className="block text-sm font-medium text-[#0E1A26] mb-1.5">Creatine phase</span>
              <div
                role="group"
                aria-label="Creatine phase"
                className="grid grid-cols-2 gap-1 p-1 bg-[#EFF4F8] border border-[#D9E2EC] rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => handlePhaseChange('maintenance')}
                  aria-pressed={input.phase === 'maintenance'}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors min-h-[40px] cursor-pointer ${
                    input.phase === 'maintenance'
                      ? 'bg-white text-[#0F5C73] shadow-xs'
                      : 'text-[#4A5C6E] hover:text-[#0E1A26]'
                  }`}
                >
                  Maintenance (3–5 g)
                </button>
                <button
                  type="button"
                  onClick={() => handlePhaseChange('loading')}
                  aria-pressed={input.phase === 'loading'}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors min-h-[40px] cursor-pointer ${
                    input.phase === 'loading'
                      ? 'bg-white text-[#0F5C73] shadow-xs'
                      : 'text-[#4A5C6E] hover:text-[#0E1A26]'
                  }`}
                >
                  Loading (~20 g)
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[#4A5C6E] leading-relaxed">
                {input.phase === 'loading'
                  ? 'Loading is commonly ~20 g/day split into 4 servings for 5–7 days (general info, not medical advice).'
                  : 'Maintenance label guidance is commonly 3–5 g/day (general info, not medical advice).'}
              </p>
            </div>

            {/* Creatine Dose (g/day) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="calc-dose" className="text-sm font-medium text-[#0E1A26]">
                  Daily creatine dose
                </label>
                <span className="font-mono text-xs text-[#627D98]">Label guide: 3–5 g/day</span>
              </div>
              <div className="relative">
                <input
                  id="calc-dose"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min={1}
                  max={30}
                  value={rawDose}
                  onChange={(e) => {
                    const val = e.target.value;
                    setRawDose(val);
                    setActivePreset('');
                    setInput((prev) => ({ ...prev, doseG: val === '' ? NaN : parseFloat(val) }));
                  }}
                  aria-invalid={Boolean(errors.doseG)}
                  aria-describedby={errors.doseG ? 'err-dose' : undefined}
                  className={`w-full rounded-lg border px-3.5 py-2.5 pr-16 font-mono text-base text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] ${
                    errors.doseG ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#0F5C73]'
                  }`}
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs font-medium text-[#627D98] pointer-events-none">
                  g / day
                </span>
              </div>
              {errors.doseG && (
                <p id="err-dose" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {errors.doseG}
                </p>
              )}
            </div>

            {/* Activity Level */}
            <div>
              <label htmlFor="calc-activity" className="block text-sm font-medium text-[#0E1A26] mb-1.5">
                Daily activity level
              </label>
              <select
                id="calc-activity"
                value={input.activity}
                onChange={(e) => {
                  setActivePreset('');
                  setInput((prev) => ({ ...prev, activity: e.target.value as ActivityLevel }));
                }}
                className="w-full rounded-lg border border-[#CBD5E1] focus:border-[#0F5C73] px-3.5 py-2.5 text-sm text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] cursor-pointer"
              >
                {ACTIVITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} — {opt.description} (+{opt.ml} mL)
                  </option>
                ))}
              </select>
            </div>

            {/* Heat / Climate */}
            <div>
              <label htmlFor="calc-climate" className="block text-sm font-medium text-[#0E1A26] mb-1.5">
                Heat &amp; climate
              </label>
              <select
                id="calc-climate"
                value={input.climate}
                onChange={(e) => {
                  setActivePreset('');
                  setInput((prev) => ({ ...prev, climate: e.target.value as ClimateLevel }));
                }}
                className="w-full rounded-lg border border-[#CBD5E1] focus:border-[#0F5C73] px-3.5 py-2.5 text-sm text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] cursor-pointer"
              >
                {CLIMATE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} — {opt.description} (+{opt.ml} mL)
                  </option>
                ))}
              </select>
            </div>

            {/* Workout Duration & Sweat Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-minutes" className="block text-sm font-medium text-[#0E1A26] mb-1.5">
                  Workout duration
                </label>
                <div className="relative">
                  <input
                    id="calc-minutes"
                    type="number"
                    inputMode="numeric"
                    step="5"
                    min={0}
                    max={300}
                    value={rawMinutes}
                    onChange={(e) => {
                      const val = e.target.value;
                      setRawMinutes(val);
                      setActivePreset('');
                      setInput((prev) => ({ ...prev, workoutMinutes: val === '' ? NaN : parseFloat(val) }));
                    }}
                    aria-invalid={Boolean(errors.workoutMinutes)}
                    aria-describedby={errors.workoutMinutes ? 'err-minutes' : undefined}
                    className={`w-full rounded-lg border px-3.5 py-2.5 pr-12 font-mono text-base text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] ${
                      errors.workoutMinutes ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#0F5C73]'
                    }`}
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs font-medium text-[#627D98] pointer-events-none">
                    min
                  </span>
                </div>
                {errors.workoutMinutes && (
                  <p id="err-minutes" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {errors.workoutMinutes}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="calc-sweat" className="block text-sm font-medium text-[#0E1A26] mb-1.5">
                  Sweat level
                </label>
                <select
                  id="calc-sweat"
                  value={input.sweatLevel}
                  onChange={(e) => {
                    setActivePreset('');
                    setInput((prev) => ({ ...prev, sweatLevel: e.target.value as SweatLevel }));
                  }}
                  className="w-full rounded-lg border border-[#CBD5E1] focus:border-[#0F5C73] px-3 py-2.5 text-sm text-[#0E1A26] bg-[#F7FAFC] focus:bg-white transition-colors min-h-[44px] cursor-pointer"
                >
                  {SWEAT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label} ({opt.mlPerMin} mL/min)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Outputs */}
        <div className="lg:col-span-7 space-y-5">
          {!result ? (
            <div className="bg-white border border-[#D9E2EC] rounded-xl p-8 text-center">
              <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#0E1A26] mb-1">Check your input values</h3>
              <p className="text-sm text-[#4A5C6E]">
                Correct the highlighted fields on the left to display your live daily hydration estimate.
              </p>
            </div>
          ) : (
            <>
              {/* Primary Estimate Card */}
              <div className="bg-white border border-[#D9E2EC] rounded-xl p-5 sm:p-6 print-surface">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E6EDF3]">
                  <div>
                    <p className="text-xs font-medium text-[#4A5C6E] mb-1">
                      Estimated daily water with {input.doseG} g creatine
                    </p>
                    <div className="flex items-baseline gap-2.5 flex-wrap" aria-live="polite">
                      <span className="font-mono text-4xl sm:text-5xl font-semibold text-[#0E1A26] tabular-nums tracking-tight">
                        {result.liters.toFixed(2)}
                      </span>
                      <span className="font-mono text-base font-medium text-[#0F5C73]">L / day</span>
                      <span className="font-mono text-sm text-[#4A5C6E]">
                        ({result.totalMl.toLocaleString('en-US')} mL)
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#4A5C6E]">
                      Typical low–high range:{' '}
                      <span className="font-mono font-medium text-[#0E1A26]">
                        {result.litersLow.toFixed(2)}–{result.litersHigh.toFixed(2)} L
                      </span>{' '}
                      <span className="font-mono text-xs text-[#627D98]">
                        ({result.totalLowMl.toLocaleString('en-US')}–{result.totalHighMl.toLocaleString('en-US')} mL)
                      </span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F5C73] text-white hover:bg-[#0B4657] transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy plan
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white text-[#0E1A26] border border-[#D9E2EC] hover:border-[#0F5C73] hover:text-[#0F5C73] transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      Print
                    </button>
                  </div>
                </div>

                {/* Conversion strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-[#E6EDF3]">
                  <div>
                    <p className="text-xs text-[#4A5C6E] mb-0.5">Fluid ounces (US)</p>
                    <p className="font-mono text-lg font-semibold text-[#0E1A26] tabular-nums">
                      {result.flOz} <span className="text-xs font-normal text-[#627D98]">fl oz</span>
                    </p>
                    <p className="font-mono text-[11px] text-[#627D98]">
                      {result.flOzLow}–{result.flOzHigh} oz
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5C6E] mb-0.5">US cups (240 mL)</p>
                    <p className="font-mono text-lg font-semibold text-[#0E1A26] tabular-nums">
                      {result.cups} <span className="text-xs font-normal text-[#627D98]">cups</span>
                    </p>
                    <p className="font-mono text-[11px] text-[#627D98]">Total fluids</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5C6E] mb-0.5">500 mL bottles</p>
                    <p className="font-mono text-lg font-semibold text-[#0E1A26] tabular-nums">
                      {result.bottles500Whole}{' '}
                      <span className="text-xs font-normal text-[#627D98]">bottles</span>
                    </p>
                    <p className="font-mono text-[11px] text-[#627D98]">
                      Exact: {result.bottles500Exact}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5C6E] mb-0.5">Water per serving</p>
                    <p className="font-mono text-lg font-semibold text-[#0F5C73] tabular-nums">
                      {result.servingLowMl}–{result.servingHighMl}{' '}
                      <span className="text-xs font-normal text-[#627D98]">mL</span>
                    </p>
                    <p className="font-mono text-[11px] text-[#627D98]">
                      {result.servings} × {result.gramsPerServing} g dose
                    </p>
                  </div>
                </div>

                {/* Safety / Phase Note */}
                {result.safetyNote && (
                  <div className="mt-4 p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FCD34D] text-xs text-[#78350F] flex gap-2.5 leading-relaxed">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                    <p>{result.safetyNote}</p>
                  </div>
                )}

                {/* Transparent Breakdown Bar + Ledger */}
                <div className="pt-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-[#0E1A26]">Transparent breakdown</h3>
                    <button
                      type="button"
                      onClick={() => setShowFormula((s) => !s)}
                      className="no-print text-xs font-medium text-[#0F5C73] hover:underline cursor-pointer"
                    >
                      {showFormula ? 'Hide formula' : 'View formula'}
                    </button>
                  </div>

                  {/* Proportional Stacked Bar */}
                  <div
                    className="w-full h-3 rounded-full overflow-hidden flex bg-[#EFF4F8] mb-4"
                    role="img"
                    aria-label="Proportional breakdown of estimated daily water intake"
                  >
                    {result.breakdown.map((item) =>
                      item.ml > 0 ? (
                        <div
                          key={item.id}
                          style={{ width: `${Math.max(item.percent, 1)}%`, backgroundColor: item.hex }}
                          title={`${item.label}: ${item.ml} mL (${item.percent}%)`}
                        />
                      ) : null
                    )}
                  </div>

                  <dl className="divide-y divide-[#EFF4F8] text-sm">
                    {result.breakdown.map((item) => (
                      <div key={item.id} className="py-2.5 flex items-center justify-between gap-4">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-sm shrink-0 mt-1.5"
                            style={{ backgroundColor: item.hex }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <dt className="font-medium text-[#0E1A26]">{item.label}</dt>
                            <dd className="text-xs text-[#4A5C6E]">{item.detail}</dd>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono font-semibold text-[#0E1A26] tabular-nums">
                            {item.ml.toLocaleString('en-US')} mL
                          </span>
                          <span className="block font-mono text-[11px] text-[#627D98] tabular-nums">
                            {item.percent}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </dl>

                  {showFormula && (
                    <div className="mt-4 p-4 rounded-lg bg-[#F7FAFC] border border-[#D9E2EC] text-xs text-[#334E68] space-y-2 leading-relaxed">
                      <p className="font-semibold text-[#0E1A26]">Methodology &amp; formula</p>
                      <p className="font-mono text-[11px] sm:text-xs bg-white border border-[#E6EDF3] rounded-md p-2.5 overflow-x-auto">
                        Total (mL) = (weight_kg × 33) + activity + climate + (workout_min × sweat_rate) + (dose_g × 60)
                      </p>
                      <p>
                        The low–high range uses <span className="font-mono">30 mL/kg</span> with{' '}
                        <span className="font-mono">48 mL/g</span> (~240 mL per 5 g) on the low end and{' '}
                        <span className="font-mono">35 mL/kg</span> with{' '}
                        <span className="font-mono">70 mL/g</span> (~350 mL per 5 g) on the high end, rounded to the nearest 50 mL.
                        Baseline estimates align with common adult hydration reference bands (~30–35 mL/kg/day) and include total fluids
                        from water, other drinks, and moisture in food. Always adjust to thirst, urine color (pale yellow), and medical guidance.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Practical Drinking Schedule */}
              <div className="bg-white border border-[#D9E2EC] rounded-xl p-5 sm:p-6 print-surface">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E6EDF3]">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-[#0F5C73]" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-[#0E1A26]">Suggested daily drinking schedule</h3>
                  </div>
                  <span className="font-mono text-xs text-[#4A5C6E]">
                    Sums to {result.totalMl.toLocaleString('en-US')} mL
                  </span>
                </div>

                <ol className="divide-y divide-[#EFF4F8]">
                  {result.schedule.map((slot) => (
                    <li
                      key={slot.id}
                      className={`py-3 flex items-start justify-between gap-4 ${
                        slot.includesDose ? 'bg-[#F0F8FA] -mx-3 px-3 rounded-lg my-0.5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="font-mono text-xs font-medium text-[#627D98] w-11 shrink-0 pt-0.5 tabular-nums">
                          {slot.time}
                        </span>
                        <div className="min-w-0">
                          <p className={`text-sm font-medium ${slot.includesDose ? 'text-[#0F5C73]' : 'text-[#0E1A26]'}`}>
                            {slot.label}
                          </p>
                          <p className="text-xs text-[#4A5C6E]">{slot.note}</p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#0E1A26] shrink-0 tabular-nums pt-0.5">
                        {slot.ml} mL
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="mt-4 pt-3 border-t border-[#E6EDF3] text-xs text-[#4A5C6E] leading-relaxed">
                  Educational estimate only — not medical advice. Consult a qualified healthcare professional before using creatine,
                  especially if you have kidney issues, take medication, or are pregnant/nursing. Follow your product label.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
