export interface FAQItem {
  question: string;
  answer: string;
}

export interface MythFactItem {
  myth: string;
  fact: string;
}

export interface TimingGuideItem {
  title: string;
  summary: string;
  detail: string;
}

export const TIMING_GUIDANCE: TimingGuideItem[] = [
  {
    title: 'Consistency beats clock-watching',
    summary: 'Take creatine every day, including rest days.',
    detail:
      'Creatine works by gradually saturating muscle phosphocreatine stores over days and weeks—not as an acute stimulant. Picking a reliable daily cue matters far more than hitting a narrow window.',
  },
  {
    title: 'Any time of day works',
    summary: 'Morning, pre-workout, post-workout, or evening.',
    detail:
      'Some small studies hint at a slight edge for post-workout timing, while others find no meaningful difference between before and after training. Choose the slot you will remember consistently.',
  },
  {
    title: 'Pair with water or a meal',
    summary: 'Mix in ~240–350 mL of water per ~5 g serving.',
    detail:
      'Taking creatine alongside carbohydrates, protein, or a regular meal can slightly assist uptake and is often gentler on the stomach—especially if you notice bloating on an empty stomach.',
  },
];

export const MYTHS_VS_FACTS: MythFactItem[] = [
  {
    myth: 'You must drink 1–2 gallons (4–7.5 L) of extra water just because you take 5 g of creatine.',
    fact: 'Most people taking 3–5 g/day do not need extreme water volumes. Meeting your normal bodyweight and workout hydration baseline plus a steady 240–350 mL glass with your dose is sufficient for most healthy adults.',
  },
  {
    myth: 'Creatine causes dehydration and muscle cramps during hot workouts.',
    fact: 'Sports nutrition research consistently finds that creatine does not increase cramping or heat illness in well-hydrated athletes—and intracellular water retention may actually help maintain fluid balance.',
  },
  {
    myth: 'Creatine bloating is unavoidable fat gain.',
    fact: 'Early scale weight increases of ~0.5–1.5 kg typically come from water drawn inside muscle cells (intracellular water), not fat. Stomach bloating is most often tied to taking large single doses with too little water.',
  },
  {
    myth: 'You cannot take creatine without a 20 g loading phase.',
    fact: 'Loading (~20 g/day split into 4 servings for 5–7 days) only speeds up muscle saturation. Taking 3–5 g/day from day one reaches the same saturation level in roughly 3–4 weeks with fewer digestive side effects.',
  },
  {
    myth: 'Coffee completely cancels out creatine.',
    fact: 'While high doses of caffeine and creatine may cause mild GI discomfort together in some people, moderate daily coffee does not negate long-term muscle creatine saturation. Just keep your daily fluid intake balanced.',
  },
  {
    myth: 'More than 5 g/day means better results for everyone.',
    fact: 'Once muscle stores are saturated, excess creatine is excreted in urine as creatinine. Larger, more muscular athletes occasionally sit near the upper end (~5 g/day), while smaller individuals often maintain well on ~3 g/day.',
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'How much water should I drink with 5 g of creatine?',
    answer:
      'Mix a standard 5 g serving with roughly 240–350 mL (8–12 fl oz) of water, or stir it into a protein shake or smoothie. Over the full day, your total fluid intake should reflect your bodyweight (roughly 30–35 mL/kg baseline) plus adjustments for daily activity, heat, workout duration, sweat loss, and the water used to dissolve creatine.',
  },
  {
    question: 'Do I need to drink extra water on creatine?',
    answer:
      'Slightly more mindful hydration is sensible, especially during the first 1–2 weeks or during a loading phase, because creatine draws water into muscle cells. Rather than forcing gallons at once, aim for your calculated daily total spread steadily from wake-up to evening and monitor urine color (pale straw yellow is a practical general cue).',
  },
  {
    question: 'How much water should I drink during a creatine loading phase?',
    answer:
      'A common loading approach is roughly 20 g/day split into four 5 g servings for 5–7 days (general info, not medical advice—follow your label). Mix each 5 g serving in 240–350 mL of water (adding ~1,000–1,400 mL across the four servings) on top of your normal bodyweight and workout fluid needs. Splitting doses with meals helps reduce digestive upset.',
  },
  {
    question: 'Does water from food, coffee, or tea count toward my daily total?',
    answer:
      'Yes, general hydration benchmarks include fluids from beverages such as water, milk, tea, and moderate coffee, plus moisture-rich foods like fruit, vegetables, yogurt, and soup (which often contribute around 20% of daily fluid intake). The calculator gives your full daily fluid target so you can plan your bottles realistically.',
  },
  {
    question: 'Should I take 3 g or 5 g of creatine per day for maintenance?',
    answer:
      'Most product labels list 3–5 g/day for maintenance. Smaller individuals or those who eat plenty of red meat and fish often saturate well near 3 g/day, while larger or highly active adults typically use around 5 g/day. Always follow the directions on your product label.',
  },
  {
    question: 'Can drinking too much water with creatine be harmful?',
    answer:
      'Yes. Drinking excessive plain water very quickly (for example, several liters in an hour) can dilute blood sodium levels and lead to hyponatremia. Space your calculated target evenly across waking hours, replace electrolytes if you sweat heavily, and stop forcing fluids if you feel uncomfortably full.',
  },
  {
    question: 'Why did my scale weight go up after starting creatine?',
    answer:
      'A modest weight bump of about 0.5–1.5 kg (1–3 lb) during the first week or two is common because creatine pulls water into muscle tissue where it is stored. That is intracellular hydration rather than fat gain, and it typically stabilizes once saturation is reached.',
  },
  {
    question: 'Should I take creatine with warm water or cold water?',
    answer:
      'Creatine monohydrate dissolves faster in lukewarm or room-temperature water than in ice-cold water. If you prefer cold drinks, stir thoroughly, use a shaker bottle, or micronized creatine monohydrate so fewer grains settle at the bottom of the glass.',
  },
  {
    question: 'Who should consult a doctor before taking creatine?',
    answer:
      'This calculator provides general educational estimates only, not medical advice. Consult a qualified healthcare professional before using creatine or changing fluid intake if you have kidney or liver conditions, take prescription medications (especially those affecting fluid balance), are pregnant or nursing, or are under 18.',
  },
];
