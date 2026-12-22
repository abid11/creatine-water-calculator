export type WeightUnit = 'kg' | 'lb';
export type CreatinePhase = 'maintenance' | 'loading';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'intense';
export type ClimateLevel = 'cool' | 'moderate' | 'warm' | 'hot';
export type SweatLevel = 'low' | 'moderate' | 'high' | 'heavy';

export interface CalculatorInput {
  weight: number;
  unit: WeightUnit;
  doseG: number;
  phase: CreatinePhase;
  activity: ActivityLevel;
  climate: ClimateLevel;
  workoutMinutes: number;
  sweatLevel: SweatLevel;
}

export interface ValidationErrors {
  weight?: string;
  doseG?: string;
  workoutMinutes?: string;
}

export interface BreakdownItem {
  id: 'base' | 'activity' | 'climate' | 'workout' | 'creatine';
  label: string;
  detail: string;
  ml: number;
  percent: number;
  colorClass: string;
  hex: string;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  label: string;
  note: string;
  ml: number;
  includesDose: boolean;
  doseGrams?: number;
}

export interface CalculationResult {
  weightKg: number;
  baseLowMl: number;
  baseMidMl: number;
  baseHighMl: number;
  activityMl: number;
  climateMl: number;
  workoutSweatMl: number;
  creatineLowMl: number;
  creatineMidMl: number;
  creatineHighMl: number;
  totalLowMl: number;
  totalMl: number;
  totalHighMl: number;
  liters: number;
  litersLow: number;
  litersHigh: number;
  flOz: number;
  flOzLow: number;
  flOzHigh: number;
  cups: number;
  bottles500Exact: number;
  bottles500Whole: number;
  servings: number;
  gramsPerServing: number;
  servingLowMl: number;
  servingMidMl: number;
  servingHighMl: number;
  breakdown: BreakdownItem[];
  schedule: ScheduleSlot[];
  safetyNote: string | null;
}

export interface CalculatorPreset {
  id: string;
  name: string;
  summary: string;
  input: CalculatorInput;
}

export const KG_TO_LB = 2.20462262;
export const ML_PER_FL_OZ = 29.5735;
export const ML_PER_CUP = 240;

export const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string; description: string; ml: number }[] = [
  { value: 'sedentary', label: 'Sedentary', description: 'Desk work, minimal daily walking', ml: 0 },
  { value: 'light', label: 'Light', description: 'Regular walks, 3–5k steps/day', ml: 200 },
  { value: 'moderate', label: 'Moderate', description: 'On your feet occasionally, 6–9k steps', ml: 350 },
  { value: 'active', label: 'Active', description: 'Physical job or 10k+ steps/day', ml: 550 },
  { value: 'intense', label: 'Very active', description: 'Hard manual work or two-a-day training', ml: 750 },
];

export const CLIMATE_OPTIONS: { value: ClimateLevel; label: string; description: string; ml: number }[] = [
  { value: 'cool', label: 'Cool', description: 'Under 15 °C / 59 °F, indoor AC', ml: 0 },
  { value: 'moderate', label: 'Moderate', description: '15–24 °C / 59–75 °F', ml: 150 },
  { value: 'warm', label: 'Warm', description: '25–30 °C / 77–86 °F', ml: 400 },
  { value: 'hot', label: 'Hot or humid', description: 'Over 30 °C / 86 °F or high humidity', ml: 700 },
];

export const SWEAT_OPTIONS: { value: SweatLevel; label: string; description: string; mlPerMin: number }[] = [
  { value: 'low', label: 'Low', description: 'Minimal sweat (~360 mL/hr)', mlPerMin: 6 },
  { value: 'moderate', label: 'Moderate', description: 'Noticeable sheen (~540 mL/hr)', mlPerMin: 9 },
  { value: 'high', label: 'High', description: 'Steady dripping (~720 mL/hr)', mlPerMin: 12 },
  { value: 'heavy', label: 'Heavy', description: 'Soaked shirt / salty (~960 mL/hr)', mlPerMin: 16 },
];

export const DEFAULT_INPUT: CalculatorInput = {
  weight: 75,
  unit: 'kg',
  doseG: 5,
  phase: 'maintenance',
  activity: 'moderate',
  climate: 'moderate',
  workoutMinutes: 60,
  sweatLevel: 'moderate',
};

export const CALCULATOR_PRESETS: CalculatorPreset[] = [
  {
    id: 'standard-lifter',
    name: 'Standard lifter',
    summary: '75 kg · 5 g maintenance',
    input: {
      weight: 75,
      unit: 'kg',
      doseG: 5,
      phase: 'maintenance',
      activity: 'moderate',
      climate: 'moderate',
      workoutMinutes: 60,
      sweatLevel: 'moderate',
    },
  },
  {
    id: 'light-active',
    name: 'Light & consistent',
    summary: '58 kg · 3 g maintenance',
    input: {
      weight: 58,
      unit: 'kg',
      doseG: 3,
      phase: 'maintenance',
      activity: 'light',
      climate: 'moderate',
      workoutMinutes: 45,
      sweatLevel: 'low',
    },
  },
  {
    id: 'loading-phase',
    name: 'Loading week',
    summary: '80 kg · 20 g (4 × 5 g)',
    input: {
      weight: 80,
      unit: 'kg',
      doseG: 20,
      phase: 'loading',
      activity: 'moderate',
      climate: 'moderate',
      workoutMinutes: 60,
      sweatLevel: 'moderate',
    },
  },
  {
    id: 'hot-summer',
    name: 'Hot weather training',
    summary: '82 kg · 5 g · warm/high sweat',
    input: {
      weight: 82,
      unit: 'kg',
      doseG: 5,
      phase: 'maintenance',
      activity: 'active',
      climate: 'hot',
      workoutMinutes: 75,
      sweatLevel: 'high',
    },
  },
  {
    id: 'heavy-athlete',
    name: 'Strength athlete',
    summary: '100 kg · 5 g · 90 min session',
    input: {
      weight: 100,
      unit: 'kg',
      doseG: 5,
      phase: 'maintenance',
      activity: 'active',
      climate: 'warm',
      workoutMinutes: 90,
      sweatLevel: 'high',
    },
  },
];

export function roundToNearest(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export function convertWeight(value: number, from: WeightUnit, to: WeightUnit): number {
  if (from === to || !Number.isFinite(value)) return value;
  const converted = from === 'kg' ? value * KG_TO_LB : value / KG_TO_LB;
  return Math.round(converted * 10) / 10;
}

export function validateInput(input: CalculatorInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const minW = input.unit === 'kg' ? 30 : 66;
  const maxW = input.unit === 'kg' ? 250 : 551;

  if (!Number.isFinite(input.weight) || input.weight < minW || input.weight > maxW) {
    errors.weight = `Enter a bodyweight between ${minW} and ${maxW} ${input.unit}.`;
  }

  if (!Number.isFinite(input.doseG) || input.doseG < 1 || input.doseG > 30) {
    errors.doseG = 'Enter a daily creatine dose between 1 g and 30 g.';
  }

  if (!Number.isFinite(input.workoutMinutes) || input.workoutMinutes < 0 || input.workoutMinutes > 300) {
    errors.workoutMinutes = 'Enter a workout duration between 0 and 300 minutes.';
  }

  return errors;
}

export function calculateHydration(input: CalculatorInput): CalculationResult {
  const weightKg = input.unit === 'lb' ? input.weight / KG_TO_LB : input.weight;
  const safeDose = Math.max(1, Math.min(30, input.doseG));
  const safeMinutes = Math.max(0, Math.min(300, input.workoutMinutes));

  const baseLowMl = Math.round(weightKg * 30);
  const baseMidMl = Math.round(weightKg * 33);
  const baseHighMl = Math.round(weightKg * 35);

  const activityObj = ACTIVITY_OPTIONS.find((a) => a.value === input.activity) ?? ACTIVITY_OPTIONS[2];
  const climateObj = CLIMATE_OPTIONS.find((c) => c.value === input.climate) ?? CLIMATE_OPTIONS[1];
  const sweatObj = SWEAT_OPTIONS.find((s) => s.value === input.sweatLevel) ?? SWEAT_OPTIONS[1];

  const activityMl = activityObj.ml;
  const climateMl = climateObj.ml;
  const workoutSweatMl = Math.round(safeMinutes * sweatObj.mlPerMin);

  // Creatine dosing & mixing guidance: ~240–350 mL per ~5 g serving
  let servings = 1;
  if (input.phase === 'loading') {
    servings = safeDose >= 12 ? 4 : safeDose >= 8 ? 3 : safeDose >= 6 ? 2 : 1;
  } else {
    servings = safeDose >= 12 ? 3 : safeDose >= 8 ? 2 : 1;
  }

  const gramsPerServing = Math.round((safeDose / servings) * 10) / 10;

  // Low/mid/high creatine daily allowance (~48 to 70 mL per g, midpoint 60 mL/g)
  const creatineLowMl = Math.round(safeDose * 48);
  const creatineMidMl = Math.round(safeDose * 60);
  const creatineHighMl = Math.round(safeDose * 70);

  // Per-serving mixing glass size (exact 240–350 mL when serving = 5 g)
  const rawServingLow = (gramsPerServing / 5) * 240;
  const rawServingHigh = (gramsPerServing / 5) * 350;
  const servingLowMl = Math.min(500, Math.max(200, roundToNearest(rawServingLow, 10)));
  const servingHighMl = Math.min(600, Math.max(250, roundToNearest(rawServingHigh, 10)));
  const servingMidMl = roundToNearest((servingLowMl + servingHighMl) / 2, 10);

  const rawTotalLow = baseLowMl + activityMl + climateMl + workoutSweatMl + creatineLowMl;
  const rawTotalMid = baseMidMl + activityMl + climateMl + workoutSweatMl + creatineMidMl;
  const rawTotalHigh = baseHighMl + activityMl + climateMl + workoutSweatMl + creatineHighMl;

  const totalLowMl = roundToNearest(rawTotalLow, 50);
  const totalMl = roundToNearest(rawTotalMid, 50);
  const totalHighMl = roundToNearest(rawTotalHigh, 50);

  const liters = Math.round((totalMl / 1000) * 100) / 100;
  const litersLow = Math.round((totalLowMl / 1000) * 100) / 100;
  const litersHigh = Math.round((totalHighMl / 1000) * 100) / 100;

  const flOz = Math.round(totalMl / ML_PER_FL_OZ);
  const flOzLow = Math.round(totalLowMl / ML_PER_FL_OZ);
  const flOzHigh = Math.round(totalHighMl / ML_PER_FL_OZ);

  const cups = Math.round((totalMl / ML_PER_CUP) * 10) / 10;
  const bottles500Exact = Math.round((totalMl / 500) * 10) / 10;
  const bottles500Whole = Math.ceil(totalMl / 500);

  const rawBreakdownSum = baseMidMl + activityMl + climateMl + workoutSweatMl + creatineMidMl;
  const pct = (val: number) => (rawBreakdownSum > 0 ? Math.round((val / rawBreakdownSum) * 1000) / 10 : 0);

  const breakdown: BreakdownItem[] = [
    {
      id: 'base',
      label: 'Baseline bodyweight fluid',
      detail: `${weightKg.toFixed(1)} kg × 33 mL/kg (range 30–35 mL/kg)`,
      ml: baseMidMl,
      percent: pct(baseMidMl),
      colorClass: 'bg-[#0F5C73]',
      hex: '#0F5C73',
    },
    {
      id: 'workout',
      label: 'Workout & sweat replacement',
      detail: `${safeMinutes} min × ${sweatObj.mlPerMin} mL/min (${sweatObj.label.toLowerCase()} sweat)`,
      ml: workoutSweatMl,
      percent: pct(workoutSweatMl),
      colorClass: 'bg-[#2B7A9B]',
      hex: '#2B7A9B',
    },
    {
      id: 'creatine',
      label: 'Creatine mixing & osmotic buffer',
      detail: `${safeDose} g × 60 mL/g (${servings} ${servings === 1 ? 'serving' : 'servings'} of ${gramsPerServing} g)`,
      ml: creatineMidMl,
      percent: pct(creatineMidMl),
      colorClass: 'bg-[#5FA5B8]',
      hex: '#5FA5B8',
    },
    {
      id: 'climate',
      label: 'Climate & heat adjustment',
      detail: `${climateObj.label} (${climateObj.description})`,
      ml: climateMl,
      percent: pct(climateMl),
      colorClass: 'bg-[#94A3B8]',
      hex: '#94A3B8',
    },
    {
      id: 'activity',
      label: 'Daily activity baseline',
      detail: `${activityObj.label} (${activityObj.description})`,
      ml: activityMl,
      percent: pct(activityMl),
      colorClass: 'bg-[#CBD5E1]',
      hex: '#CBD5E1',
    },
  ];

  // Build exact-summing practical daily schedule
  const schedule = buildSchedule(totalMl, input.phase, servings, gramsPerServing, servingMidMl, workoutSweatMl, safeMinutes);

  let safetyNote: string | null = null;
  if (totalMl >= 6000) {
    safetyNote =
      'Your estimate exceeds 6.0 L/day because of high bodyweight, heat, sweat, or loading volume. Spread fluids evenly across waking hours, include electrolytes (sodium/potassium) from food or drinks, avoid drinking more than ~1 L per hour, and consult a healthcare professional if unsure.';
  } else if (input.phase === 'loading' && safeDose >= 15) {
    safetyNote =
      'During a loading phase (commonly ~20 g/day split across 4 servings for 5–7 days), spacing water and doses with meals helps reduce stomach discomfort. Loading is optional—3–5 g/day reaches saturation in roughly 3–4 weeks.';
  }

  return {
    weightKg,
    baseLowMl,
    baseMidMl,
    baseHighMl,
    activityMl,
    climateMl,
    workoutSweatMl,
    creatineLowMl,
    creatineMidMl,
    creatineHighMl,
    totalLowMl,
    totalMl,
    totalHighMl,
    liters,
    litersLow,
    litersHigh,
    flOz,
    flOzLow,
    flOzHigh,
    cups,
    bottles500Exact,
    bottles500Whole,
    servings,
    gramsPerServing,
    servingLowMl,
    servingMidMl,
    servingHighMl,
    breakdown,
    schedule,
    safetyNote,
  };
}

function buildSchedule(
  totalMl: number,
  phase: CreatinePhase,
  servings: number,
  gramsPerServing: number,
  servingMidMl: number,
  workoutSweatMl: number,
  workoutMinutes: number
): ScheduleSlot[] {
  const slots: ScheduleSlot[] = [];

  if (phase === 'loading' && servings >= 4) {
    // 6-slot schedule with 4 evenly spaced creatine servings
    const doseMl = Math.min(400, Math.max(250, servingMidMl));
    const remaining = Math.max(400, totalMl - doseMl * 4);
    const wakeMl = roundToNearest(remaining * 0.25, 50);
    const workoutMl = workoutMinutes > 0 ? roundToNearest(Math.min(remaining * 0.45, Math.max(workoutSweatMl, remaining * 0.3)), 50) : roundToNearest(remaining * 0.3, 50);
    const eveningMl = Math.max(150, totalMl - (wakeMl + doseMl * 4 + workoutMl));

    slots.push(
      { id: 'wake', time: '07:00', label: 'Wake up', note: 'Start the day hydrated before coffee', ml: wakeMl, includesDose: false },
      { id: 'dose1', time: '08:30', label: `Serving 1 (${gramsPerServing} g)`, note: 'With breakfast & full glass of water', ml: doseMl, includesDose: true, doseGrams: gramsPerServing },
      { id: 'dose2', time: '12:30', label: `Serving 2 (${gramsPerServing} g)`, note: 'With lunch to aid comfort', ml: doseMl, includesDose: true, doseGrams: gramsPerServing },
      {
        id: 'workout',
        time: '15:30',
        label: workoutMinutes > 0 ? 'Training window' : 'Mid-afternoon water',
        note: workoutMinutes > 0 ? `Sip during & after ${workoutMinutes} min workout` : 'Steady sipping between meals',
        ml: workoutMl,
        includesDose: false,
      },
      { id: 'dose3', time: '17:30', label: `Serving 3 (${gramsPerServing} g)`, note: 'Post-workout shake or snack', ml: doseMl, includesDose: true, doseGrams: gramsPerServing },
      { id: 'dose4', time: '20:00', label: `Serving 4 (${gramsPerServing} g)`, note: 'With dinner', ml: doseMl, includesDose: true, doseGrams: gramsPerServing },
      { id: 'evening', time: '21:30', label: 'Evening taper', note: 'Light sips as needed for thirst', ml: eveningMl, includesDose: false }
    );
  } else if (servings >= 2) {
    const doseMl = Math.min(400, Math.max(250, servingMidMl));
    const remaining = Math.max(400, totalMl - doseMl * servings);
    const wakeMl = roundToNearest(remaining * 0.25, 50);
    const workoutMl = roundToNearest(remaining * 0.4, 50);
    const afternoonMl = roundToNearest(remaining * 0.2, 50);
    const eveningMl = Math.max(150, totalMl - (wakeMl + doseMl * servings + workoutMl + afternoonMl));

    slots.push(
      { id: 'wake', time: '07:00', label: 'Wake up', note: 'Rehydrate after sleep', ml: wakeMl, includesDose: false },
      { id: 'dose1', time: '09:00', label: `Serving 1 (${gramsPerServing} g)`, note: 'Dissolve fully with morning meal', ml: doseMl, includesDose: true, doseGrams: gramsPerServing },
      {
        id: 'workout',
        time: '13:00',
        label: workoutMinutes > 0 ? 'Training window' : 'Midday hydration',
        note: workoutMinutes > 0 ? `Sip across ${workoutMinutes} min session` : 'Steady fluids with lunch',
        ml: workoutMl,
        includesDose: false,
      }
    );

    if (servings === 3) {
      slots.push({ id: 'dose2', time: '16:00', label: `Serving 2 (${gramsPerServing} g)`, note: 'Afternoon dose with snack', ml: doseMl, includesDose: true, doseGrams: gramsPerServing });
      slots.push({ id: 'dose3', time: '19:00', label: `Serving 3 (${gramsPerServing} g)`, note: 'With dinner', ml: doseMl, includesDose: true, doseGrams: gramsPerServing });
    } else {
      slots.push({ id: 'afternoon', time: '16:00', label: 'Afternoon', note: 'Maintain pale yellow urine color', ml: afternoonMl, includesDose: false });
      slots.push({ id: 'dose2', time: '18:30', label: `Serving 2 (${gramsPerServing} g)`, note: 'With dinner', ml: doseMl, includesDose: true, doseGrams: gramsPerServing });
    }

    slots.push({ id: 'evening', time: '21:00', label: 'Evening taper', note: 'Sip lightly so sleep is uninterrupted', ml: eveningMl, includesDose: false });
  } else {
    // Standard single daily maintenance serving
    const wakeMl = roundToNearest(totalMl * 0.14, 50);
    const morningMl = roundToNearest(totalMl * 0.16, 50);
    const preWorkoutMl = roundToNearest(totalMl * 0.14, 50);
    const duringPostMl = workoutMinutes > 0
      ? roundToNearest(Math.max(servingMidMl, totalMl * 0.24), 50)
      : roundToNearest(Math.max(servingMidMl, totalMl * 0.2), 50);
    const afternoonMl = roundToNearest(totalMl * 0.18, 50);
    const eveningMl = totalMl - (wakeMl + morningMl + preWorkoutMl + duringPostMl + afternoonMl);

    // Ensure non-negative evening slot
    const finalAfternoon = eveningMl < 150 ? Math.max(150, afternoonMl + (eveningMl - 150)) : afternoonMl;
    const finalEvening = totalMl - (wakeMl + morningMl + preWorkoutMl + duringPostMl + finalAfternoon);

    slots.push(
      { id: 'wake', time: '07:00', label: 'Wake up', note: 'First glass to offset overnight loss', ml: wakeMl, includesDose: false },
      { id: 'morning', time: '10:00', label: 'Mid-morning', note: 'Steady intake alongside breakfast or coffee', ml: morningMl, includesDose: false },
      {
        id: 'pre',
        time: '12:30',
        label: workoutMinutes > 0 ? 'Pre-workout / Lunch' : 'Lunchtime',
        note: workoutMinutes > 0 ? 'Top up fluid levels 1–2 hours before training' : 'Pair water with your midday meal',
        ml: preWorkoutMl,
        includesDose: false,
      },
      {
        id: 'dose',
        time: '15:30',
        label: `Post-workout · ${gramsPerServing} g creatine`,
        note: `Mix in ${servingMidMl} mL+ (consistent daily timing matters most)`,
        ml: duringPostMl,
        includesDose: true,
        doseGrams: gramsPerServing,
      },
      { id: 'afternoon', time: '18:30', label: 'Dinner & evening', note: 'Balance fluids with electrolytes from food', ml: finalAfternoon, includesDose: false },
      { id: 'evening', time: '21:00', label: 'Wind-down', note: 'Light sips to thirst before bed', ml: Math.max(0, finalEvening), includesDose: false }
    );
  }

  return slots.filter((s) => s.ml > 0);
}

export function formatMl(ml: number): string {
  return `${ml.toLocaleString('en-US')} mL`;
}

export function formatSummaryText(input: CalculatorInput, result: CalculationResult): string {
  const phaseLabel = input.phase === 'loading' ? 'Loading phase' : 'Maintenance phase';
  const lines = [
    'Creatine Water Calculator — Daily Hydration Estimate',
    `Inputs: ${input.weight} ${input.unit} (${result.weightKg.toFixed(1)} kg) | ${input.doseG} g/day (${phaseLabel}) | Activity: ${input.activity} | Climate: ${input.climate} | Workout: ${input.workoutMinutes} min | Sweat: ${input.sweatLevel}`,
    '',
    `Estimated Daily Total: ${result.totalMl.toLocaleString('en-US')} mL (${result.liters.toFixed(2)} L / ${result.flOz} fl oz / ${result.cups} cups)`,
    `Suggested Range: ${result.totalLowMl.toLocaleString('en-US')}–${result.totalHighMl.toLocaleString('en-US')} mL (${result.litersLow.toFixed(2)}–${result.litersHigh.toFixed(2)} L)`,
    `Water per Creatine Serving (${result.servings} × ${result.gramsPerServing} g): ${result.servingLowMl}–${result.servingHighMl} mL`,
    `500 mL Bottles: ${result.bottles500Exact} (${result.bottles500Whole} bottles)`,
    '',
    'Breakdown:',
    ...result.breakdown.map((b) => `- ${b.label}: ${b.ml.toLocaleString('en-US')} mL (${b.percent}%)`),
    '',
    'Schedule:',
    ...result.schedule.map((s) => `- ${s.time} ${s.label}: ${s.ml.toLocaleString('en-US')} mL`),
    '',
    'Disclaimer: Educational estimate only — not medical advice. Consult a qualified healthcare professional if you have kidney conditions, take medication, or are pregnant/nursing. Always follow the product label.',
    'Source: https://creatine-water-calculator.vercel.app/',
  ];
  return lines.join('\n');
}
