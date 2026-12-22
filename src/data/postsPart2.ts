import type { BlogPost } from './blogTypes';

export const POSTS_PART_2: BlogPost[] = [
  {
    slug: 'hydration-for-strength-training',
    title: 'Hydration for Strength Training: Practical Daily Targets',
    metaTitle: 'Hydration for Strength Training on Creatine',
    description:
      'How pre-, intra-, and post-workout fluid pacing supports strength, bar speed, and recovery when supplementing with creatine.',
    category: 'Training & performance',
    publishedDate: '2026-03-19',
    updatedDate: '2026-12-10',
    readingTime: '6 min read',
    summary:
      'Even mild dehydration can blunt rep quality and focus. Here is how to structure water around heavy lifting sessions.',
    keyTakeaways: [
      'Starting a session hydrated is easier than trying to catch up mid-workout after thirst hits.',
      'During a 60-minute indoor lifting session, sipping roughly 350–700 mL depending on sweat rate covers most losses.',
      'Combine daily creatine consistency with sodium-containing meals after heavy, sweaty sessions to restore fluid balance.',
    ],
    sections: [
      {
        heading: 'Why lifters still need a hydration plan',
        paragraphs: [
          'Endurance runners think about sweat constantly, while strength athletes sometimes underestimate indoor fluid losses. Yet a 60–90 minute hypertrophy or powerlifting session in a warm gym can easily cause 0.5–1.2 L of sweat loss—and even a 2% dip in bodyweight from fluid loss can noticeably elevate perceived exertion and dull focus on compound lifts.',
          'When you add creatine to your routine, you are typically investing in better high-intensity rep output. Giving your muscles steady baseline fluids lets that investment show up in training quality.',
        ],
      },
      {
        heading: 'A three-window hydration framework',
        paragraphs: [
          'Instead of draining a 1 L bottle right before squats (which leaves you sloshing around during bracing), divide your workout fluids into three calm windows:',
        ],
        table: {
          headers: ['Window', 'Suggested Fluid', 'Goal'],
          rows: [
            ['1–2 hours before lifting', '350–500 mL', 'Enter the gym hydrated with pale yellow urine'],
            ['During workout (per 60 min)', '350–700 mL (sipped)', 'Offset ongoing sweat loss between working sets'],
            ['After workout (next 2 hours)', '500–750 mL + meal', 'Rehydrate gradually and pair with electrolytes'],
          ],
        },
      },
      {
        heading: 'Plain water vs. electrolytes for heavy sweaters',
        paragraphs: [
          'For typical 45–60 minute air-conditioned workouts, plain water paired with normal salted meals handles electrolyte replacement well. If you train for 90+ minutes, lift in a garage gym during summer, or notice white salt crusts on your shirt and cap, adding modest sodium (via food or an electrolyte mix) helps your body actually retain the water you drink.',
        ],
      },
      {
        heading: 'Estimating your personal sweat rate',
        paragraphs: [
          'If you want a more exact figure than a dropdown estimate, weigh yourself lightly clothed right before and right after a typical 60-minute workout, noting how much you drank during the session. Each 1 kg lost equals roughly 1 L of sweat loss—plus whatever volume you already drank mid-session. Plug that rate back into the calculator to refine your daily range.',
          'Always listen to your body and consult a healthcare professional if you experience dizziness, faintness, or persistent cramping during exercise.',
        ],
      },
    ],
    relatedSlugs: [
      'creatine-in-hot-weather',
      'water-per-day-by-bodyweight',
      'best-time-to-take-creatine',
    ],
  },
  {
    slug: 'creatine-in-hot-weather',
    title: 'Taking Creatine in Hot Weather: Safety & Hydration Tips',
    metaTitle: 'Taking Creatine in Hot Weather: Safe Hydration Guide',
    description:
      'Can you take creatine during summer heat or humid workouts? Review the research on thermoregulation, sweat loss, and safe fluid pacing.',
    category: 'Training & performance',
    publishedDate: '2026-04-08',
    updatedDate: '2026-12-10',
    readingTime: '6 min read',
    summary:
      'Evidence-aligned guidance on adjusting daily water, electrolytes, and creatine dosing when training in heat and humidity.',
    keyTakeaways: [
      'Controlled research does not show that creatine causes dehydration or heat stroke in well-hydrated adults.',
      'Heat and humidity can easily add 400–700+ mL/day on top of workout sweat losses—use the climate selector in the calculator.',
      'Replace sodium alongside water during heavy summer sweating, and avoid chugging plain water rapidly.',
    ],
    sections: [
      {
        heading: 'Does creatine increase heat illness risk?',
        paragraphs: [
          'For years, rumors warned athletes to stop taking creatine in summer out of fear of dehydration and cramping. When researchers directly tested well-hydrated athletes exercising in warm conditions, creatine did not impair thermoregulation or raise cramping rates. In fact, by increasing intracellular water storage, creatine sometimes supported total body fluid stability.',
          'That said, heat itself is genuinely demanding—with or without creatine. Underestimating sweat losses in hot, humid conditions is the real risk.',
        ],
      },
      {
        heading: 'How much extra fluid hot weather adds',
        paragraphs: [
          'Sweat does not cool you effectively until it evaporates, so humid air often drives heavier sweating without obvious relief. Our calculator adjusts baseline hydration upward by roughly 400 mL for warm days (25–30 °C / 77–86 °F) and 700 mL for hot or humid days (>30 °C / 86 °F), before adding workout-minute sweat replacement.',
        ],
        table: {
          headers: ['Condition', 'Ambient Adjustment', 'Extra Focus'],
          rows: [
            ['Cool / AC indoor (<15 °C)', '+0 mL', 'Standard baseline + session sips'],
            ['Moderate (15–24 °C)', '+150 mL', 'Keep a refillable bottle nearby'],
            ['Warm (25–30 °C)', '+400 mL', 'Pre-hydrate 2 hours before outdoor training'],
            ['Hot / humid (>30 °C)', '+700 mL', 'Add dietary sodium/electrolytes & shade breaks'],
          ],
        },
      },
      {
        heading: 'Avoid overcorrecting with plain water alone',
        paragraphs: [
          'When sweat drips for over an hour, you lose both water and sodium. Replacing large sweat losses exclusively with huge volumes of plain water can dilute blood sodium (exercise-associated hyponatremia). Pair your summer water plan with salted meals, broth, fruit, or a balanced electrolyte beverage.',
        ],
      },
      {
        heading: 'Consider maintenance over loading during heat waves',
        paragraphs: [
          'If you plan to start creatine during peak summer heat, skipping a 20 g loading week and simply taking 3–5 g/day maintenance keeps hydration planning predictable and digestion comfortable. Seek medical advice immediately if you notice heat-illness warning signs like confusion, stopped sweating, throbbing headache, or nausea.',
        ],
      },
    ],
    relatedSlugs: [
      'hydration-for-strength-training',
      'creatine-hydration-myths-debunked',
      'creatine-loading-phase-hydration',
    ],
  },
  {
    slug: 'creatine-beginners-guide',
    title: 'Creatine Beginner’s Guide: Dosing, Water & Expectations',
    metaTitle: 'Creatine Beginner’s Guide: Dose, Water & First 30 Days',
    description:
      'Starting creatine for the first time? Learn which form to pick, how much to take, how much water to drink, and what to expect in week 1 to week 4.',
    category: 'Hydration basics',
    publishedDate: '2026-04-27',
    updatedDate: '2026-12-10',
    readingTime: '7 min read',
    summary:
      'A practical, hype-free roadmap covering your first 30 days on creatine monohydrate, including mixing and daily hydration.',
    keyTakeaways: [
      'Plain creatine monohydrate (especially micronized) is the most studied, affordable, and reliable form.',
      'Start with 3–5 g/day mixed into ~240–350 mL of water—loading is optional.',
      'Expect gradual strength/rep improvements over weeks 2–4, not an overnight stimulant effect.',
    ],
    sections: [
      {
        heading: 'Step 1: Choose a straightforward form',
        paragraphs: [
          'Supplement shelves are crowded with buffered, liquid, ester, and gummy variations, yet plain creatine monohydrate remains the gold standard used in the vast majority of published studies. Look for a third-party tested brand with minimal or zero fillers. Micronized powder mixes more smoothly in cold or room-temperature water.',
        ],
      },
      {
        heading: 'Step 2: Pick your starting dose (no loading needed)',
        paragraphs: [
          'For beginners, taking 3–5 g once per day every day is simple, inexpensive, and easy on the stomach. Smaller adults often do well near 3 g; larger or heavily muscled adults typically choose 5 g. Always follow the serving guidance printed on your label.',
        ],
      },
      {
        heading: 'Step 3: Build a realistic water habit',
        paragraphs: [
          'Stir your scoop into roughly 240–350 mL of water (or a shake) and drink your normal bodyweight-adjusted total across the rest of the day. Use our homepage calculator to turn your bodyweight, climate, and training length into a simple 500 mL bottle count.',
        ],
      },
      {
        heading: 'What your first 30 days typically look like',
        paragraphs: [
          'Knowing what is normal helps prevent second-guessing when the scale moves slightly early on:',
        ],
        table: {
          headers: ['Timeline', 'Typical Experience'],
          rows: [
            ['Days 1–7', 'Little noticeable gym change yet; mild GI adjustments only if under-mixed or overdosed'],
            ['Weeks 1–2', 'Intracellular water may add ~0.5–1.5 kg on the scale; muscles can feel slightly fuller'],
            ['Weeks 3–4', 'Stores near full saturation; occasional extra 1–2 reps on hard sets and steadier recovery'],
            ['Month 2+', 'Routine maintenance—consistency and solid training/sleep do the heavy lifting'],
          ],
        },
      },
      {
        heading: 'Safety reminder before you start',
        paragraphs: [
          'Creatine is well studied in healthy adults, but this guide is educational information only—not medical advice. If you have any kidney or liver condition, take regular medication, are pregnant or nursing, or are under 18, consult a qualified healthcare professional before starting.',
        ],
      },
    ],
    relatedSlugs: [
      'how-much-water-with-creatine',
      '3g-vs-5g-creatine-maintenance',
      'best-time-to-take-creatine',
    ],
  },
  {
    slug: 'water-per-day-by-bodyweight',
    title: 'Water Per Day by Bodyweight Chart (With Creatine)',
    metaTitle: 'Water Per Day by Bodyweight Chart (With Creatine)',
    description:
      'Quick reference table showing estimated daily water intake from 50 kg (110 lb) to 120 kg (265 lb) taking 3–5 g of creatine daily.',
    category: 'Reference charts',
    publishedDate: '2026-05-15',
    updatedDate: '2026-12-10',
    readingTime: '5 min read',
    summary:
      'A printable reference table in liters, milliliters, US fl oz, and 500 mL bottles across common bodyweights.',
    keyTakeaways: [
      'Baseline daily fluid scales with bodyweight at roughly 30–35 mL/kg (0.45–0.55 fl oz/lb) before training and heat.',
      'A 5 g creatine allowance adds roughly 240–350 mL (~1 glass) per day in our estimate.',
      'Active training days add ~350–960 mL/hour depending on sweat rate, so use the calculator for custom days.',
    ],
    sections: [
      {
        heading: 'Baseline fluid chart (rest day vs. training day)',
        paragraphs: [
          'The chart below assumes a standard 5 g/day maintenance creatine dose. The “Rest / light day” column uses cool/moderate weather and minimal exercise. The “60 min workout day” column adds moderate daily activity (+350 mL), moderate climate (+150 mL), and 60 minutes of moderate sweat (+540 mL). Values are rounded to the nearest 50 mL.',
        ],
        table: {
          headers: ['Bodyweight', 'Rest / Light Day', '60 min Workout Day', 'Workout Day (fl oz / 500 mL bottles)'],
          rows: [
            ['50 kg (110 lb)', '1.95 L (1,950 mL)', '3.00 L (3,000 mL)', '101 fl oz · 6 bottles'],
            ['60 kg (132 lb)', '2.30 L (2,300 mL)', '3.30 L (3,300 mL)', '112 fl oz · 7 bottles'],
            ['70 kg (154 lb)', '2.60 L (2,600 mL)', '3.65 L (3,650 mL)', '123 fl oz · 8 bottles'],
            ['75 kg (165 lb)', '2.80 L (2,800 mL)', '3.80 L (3,800 mL)', '128 fl oz · 8 bottles'],
            ['80 kg (176 lb)', '2.95 L (2,950 mL)', '4.00 L (4,000 mL)', '135 fl oz · 8 bottles'],
            ['90 kg (198 lb)', '3.25 L (3,250 mL)', '4.30 L (4,300 mL)', '145 fl oz · 9 bottles'],
            ['100 kg (220 lb)', '3.60 L (3,600 mL)', '4.65 L (4,650 mL)', '157 fl oz · 10 bottles'],
            ['110 kg (243 lb)', '3.95 L (3,950 mL)', '4.95 L (4,950 mL)', '167 fl oz · 10 bottles'],
            ['120 kg (265 lb)', '4.25 L (4,250 mL)', '5.30 L (5,300 mL)', '179 fl oz · 11 bottles'],
          ],
        },
      },
      {
        heading: 'Remember: total fluids include food and drinks',
        paragraphs: [
          'Do not panic if a row reads 3.8 L or 4.3 L. General nutrition reference totals count fluids from all beverages (water, milk, shakes, tea, moderate coffee) plus water trapped in foods like vegetables, fruit, rice, oats, and soups—which commonly supply about 15–25% of your daily intake.',
        ],
      },
      {
        heading: 'Adjusting for your real day',
        paragraphs: [
          'If you live in a hot climate, work a physical job, or sweat heavily during 90-minute sessions, jump back to the interactive calculator to customize every variable and generate a printable drinking schedule.',
        ],
      },
    ],
    relatedSlugs: [
      'how-much-water-with-creatine',
      'hydration-for-strength-training',
      '3g-vs-5g-creatine-maintenance',
    ],
  },
  {
    slug: 'creatine-hydration-myths-debunked',
    title: 'Creatine Hydration Myths Debunked: Facts vs. Gym Rumors',
    metaTitle: 'Creatine Hydration Myths Debunked (Facts vs Myths)',
    description:
      'Separating real sports nutrition facts from gym rumors about creatine dehydration, gallons of water, cramping, caffeine, and kidney stress.',
    category: 'Research & myths',
    publishedDate: '2026-06-03',
    updatedDate: '2026-12-10',
    readingTime: '6 min read',
    summary:
      'Clearing up the six most repeated hydration myths around creatine so you can stay safely hydrated without extremes.',
    keyTakeaways: [
      'You do not need 1–2 gallons of extra plain water on top of normal intake just to take 3–5 g of creatine.',
      'Evidence does not link creatine to muscle cramping or dehydration in well-hydrated adults.',
      'Creatine raises creatinine on blood tests slightly because creatinine is a normal breakdown product—always inform your doctor before lab work.',
    ],
    sections: [
      {
        heading: 'Myth 1: “Creatine dehydrates you unless you drink a gallon extra”',
        paragraphs: [
          'Because creatine shifts a modest amount of water inside muscle cells, people assumed it robbed the rest of the body of fluid. In practice, healthy adults drinking according to bodyweight, activity, and thirst maintain normal blood volume without extreme over-drinking. Chugging extra gallons only sends you to the restroom more often and can dilute electrolytes.',
        ],
      },
      {
        heading: 'Myth 2: “Creatine always causes cramps”',
        paragraphs: [
          'Multiple trials tracking athletes across hot and intense training seasons have found equal or lower cramping rates among creatine users who stayed reasonably hydrated. When cramps do occur, inadequate electrolytes, fatigue, poor sleep, or unaccustomed workload are far more common culprits.',
        ],
      },
      {
        heading: 'Myth 3: “Elevated creatinine means creatine wrecked your kidneys”',
        paragraphs: [
          'Creatinine is simply the benign waste molecule produced when creatine breaks down naturally. Supplementing with creatine can bump blood creatinine slightly—sometimes triggering a false alarm on routine lab panels. In healthy adults with normal kidney function, research shows standard doses do not harm kidneys. Still, anyone with pre-existing kidney disease or taking nephrotoxic medications should consult a doctor first, and always let your clinician know if you take creatine before bloodwork.',
        ],
      },
      {
        heading: 'Myth 4: “Coffee completely cancels creatine out”',
        paragraphs: [
          'An early 1990s study suggested very high doses of caffeine might blunt acute performance effects when combined with creatine loading. However, decades of subsequent research and practical athlete data indicate that moderate daily coffee does not undo long-term muscle creatine saturation. If coffee plus creatine upsets your stomach, simply take them at different times of day.',
        ],
      },
      {
        heading: 'Myth 5: “You must cycle off creatine every 8 weeks”',
        paragraphs: [
          'There is no strong physiological requirement for healthy adults to cycle off 3–5 g/day maintenance creatine, because supplementing does not shut down long-term natural production permanently. Follow your product label and review supplements with your doctor during routine checkups.',
        ],
      },
    ],
    relatedSlugs: [
      'how-much-water-with-creatine',
      'creatine-bloating-and-water-retention',
      'creatine-in-hot-weather',
    ],
  },
];
