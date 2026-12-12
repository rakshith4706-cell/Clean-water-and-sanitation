export interface ImportanceItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  iconName: 'droplets' | 'sparkles' | 'shield' | 'leaf';
}

export interface ChallengeItem {
  id: string;
  index: string;
  title: string;
  scope: string;
  description: string;
  impact: string;
  keyFact: string;
}

export interface DiseaseItem {
  id: string;
  name: string;
  cause: string;
  impact: string;
  prevention: string;
}

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  howTo: string;
  iconName: 'flame' | 'archive' | 'hand' | 'check' | 'trash' | 'cloud';
}

export interface ActionPillar {
  id: string;
  title: string;
  context: string;
  litresSaved: number;
  steps: string[];
}

export interface WaterTip {
  id: string;
  category: 'Home' | 'Campus' | 'Community';
  title: string;
  description: string;
  litresSaved: string;
}

export interface ChecklistHabit {
  id: string;
  label: string;
  litresPerDay: number;
  category: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const HERO_METRICS = [
  {
    value: '2.2B',
    label: 'People worldwide still lack safely managed drinking water',
  },
  {
    value: '3.5B',
    label: 'People live without safely managed sanitation facilities',
  },
  {
    value: '20 sec',
    label: 'Handwashing with soap cuts diarrhoeal disease risk sharply',
  },
  {
    value: 'SDG 6',
    label: 'UN target: Clean water and sanitation for all by 2030',
  },
];

export const IMPORTANCE_CARDS: ImportanceItem[] = [
  {
    id: 'drinking-cooking',
    title: 'Drinking and Cooking',
    summary: 'Safe, pure water is essential for hydration, nutrition, and preparing hygienic daily meals.',
    detail: 'Clean water keeps cells hydrated, supports digestion, and prevents kitchen contamination when washing vegetables, grains, and utensils.',
    iconName: 'droplets',
  },
  {
    id: 'personal-hygiene',
    title: 'Personal Hygiene',
    summary: 'Regular bathing, brushing, and handwashing depend on reliable access to uncontaminated water.',
    detail: 'Washing hands with soap and clean water at critical times removes invisible pathogens before they enter the body.',
    iconName: 'sparkles',
  },
  {
    id: 'preventing-diseases',
    title: 'Preventing Diseases',
    summary: 'Safe water breaks the transmission cycle of dangerous waterborne infections in communities.',
    detail: 'When drinking sources are protected from sewage and runoff, outbreaks of diarrhoea, cholera, and typhoid decline dramatically.',
    iconName: 'shield',
  },
  {
    id: 'healthy-environment',
    title: 'Maintaining a Healthy Environment',
    summary: 'Clean rivers, ponds, and properly managed wastewater sustain ecosystems and groundwater.',
    detail: 'Treating greywater and preventing industrial or household dumping keeps aquatic habitats alive and aquifers safe.',
    iconName: 'leaf',
  },
];

export const CHALLENGES_LIST: ChallengeItem[] = [
  {
    id: 'water-pollution',
    index: '01',
    title: 'Water Pollution',
    scope: 'Rivers, Lakes & Groundwater',
    description: 'Untreated industrial effluents, agricultural pesticides, plastic waste, and domestic sewage enter freshwater bodies.',
    impact: 'Degrades aquatic ecosystems and turns local rivers toxic for communities living downstream.',
    keyFact: 'Over 80% of global wastewater returns to nature without adequate treatment.',
  },
  {
    id: 'lack-of-toilets',
    index: '02',
    title: 'Lack of Proper Toilets',
    scope: 'Public Spaces & Vulnerable Areas',
    description: 'Insufficient, poorly maintained, or inaccessible toilets force unsafe sanitation practices and undermine dignity.',
    impact: 'Increases disease spread, compromises student attendance, and creates safety risks especially for women and children.',
    keyFact: 'Safe toilet access paired with handwashing reduces community infection rates.',
  },
  {
    id: 'contaminated-sources',
    index: '03',
    title: 'Contaminated Water Sources',
    scope: 'Wells, Handpumps & Tanks',
    description: 'Leaking septic pits, unlined drains, and uncovered storage tanks allow harmful bacteria and heavy metals to seep in.',
    impact: 'Clear-looking water can still carry invisible microbes, arsenic, fluoride, or nitrates.',
    keyFact: 'Microbial contamination is the leading cause of acute waterborne illness.',
  },
  {
    id: 'water-wastage',
    index: '04',
    title: 'Water Wastage',
    scope: 'Homes, Campuses & Distribution',
    description: 'Leaving taps open while brushing, overflowing overhead tanks, and unrepaired leaking pipes waste thousands of litres daily.',
    impact: 'Strains municipal treatment plants and leaves tail-end households with low or zero water pressure.',
    keyFact: 'A single dripping tap can waste more than 15 litres of clean water every day.',
  },
  {
    id: 'water-scarcity',
    index: '05',
    title: 'Water Scarcity in Villages and Cities',
    scope: 'Rural & Urban Regions',
    description: 'Over-extraction of groundwater, erratic rainfall, and concrete surfaces preventing recharge cause severe seasonal shortages.',
    impact: 'Families spend hours fetching water, and urban neighbourhoods depend on expensive water tankers during summer.',
    keyFact: 'Rainwater harvesting and aquifer recharge help stabilize local water tables.',
  },
];

export const HEALTH_DISEASES: DiseaseItem[] = [
  {
    id: 'diarrhoea',
    name: 'Diarrhoea',
    cause: 'Ingesting water or food contaminated by faecal bacteria, viruses, or parasites.',
    impact: 'Causes rapid dehydration and malnutrition, posing severe danger to young children and older adults.',
    prevention: 'Drink boiled or filtered water and wash hands with soap before eating and after using the toilet.',
  },
  {
    id: 'cholera',
    name: 'Cholera',
    cause: 'Caused by Vibrio cholerae bacteria spreading rapidly through sewage-tainted drinking water.',
    impact: 'Leads to severe acute watery dehydration within hours if untreated, triggering community outbreaks.',
    prevention: 'Use chlorinated, boiled, or safely filtered water and ensure sealed, hygienic toilet waste disposal.',
  },
  {
    id: 'typhoid',
    name: 'Typhoid',
    cause: 'Triggered by Salmonella Typhi bacteria transmitted through contaminated water and unwashed raw foods.',
    impact: 'Results in prolonged high fever, weakness, abdominal pain, and weeks of lost school or work.',
    prevention: 'Store drinking water in clean covered vessels, wash produce thoroughly, and maintain clean toilets.',
  },
];

export const PRACTICAL_SOLUTIONS: SolutionItem[] = [
  {
    id: 'filter-boil',
    index: '01',
    title: 'Filter or Boil Drinking Water',
    summary: 'Eliminate harmful germs, suspended dirt, and microbes before drinking.',
    howTo: 'Bring clear water to a rolling boil for at least 1 minute (3 minutes at high altitude) or use a certified ceramic, UV, or activated-carbon filter.',
    iconName: 'flame',
  },
  {
    id: 'clean-covered',
    index: '02',
    title: 'Store Water in Clean, Covered Containers',
    summary: 'Protect purified water from dust, insects, and unclean hands.',
    howTo: 'Scrub storage vessels weekly, keep a tight-fitting lid closed at all times, and pour using a tap or long-handled ladle instead of dipping cups.',
    iconName: 'archive',
  },
  {
    id: 'wash-hands',
    index: '03',
    title: 'Wash Hands with Soap',
    summary: 'Break the chain of infectious germs in 20 seconds of proper scrubbing.',
    howTo: 'Lather palms, backs of hands, between fingers, and under nails with soap before meals, before cooking, and after using the washroom.',
    iconName: 'hand',
  },
  {
    id: 'clean-toilets',
    index: '04',
    title: 'Use Clean Toilets',
    summary: 'Safely isolate human waste away from soil, wells, and living spaces.',
    howTo: 'Always use sanitary toilets, flush adequately without wasting water, and keep toilet bowls, floors, and handles clean after every use.',
    iconName: 'check',
  },
  {
    id: 'dispose-waste',
    index: '05',
    title: 'Dispose of Waste Properly',
    summary: 'Prevent blocked drains and polluted streams by segregating waste.',
    howTo: 'Never throw plastics, sanitary waste, medicines, or cooking oil into sinks, toilets, or open water channels; compost wet waste separately.',
    iconName: 'trash',
  },
  {
    id: 'rainwater-harvesting',
    index: '06',
    title: 'Practice Rainwater Harvesting',
    summary: 'Capture monsoon rain from rooftops to recharge groundwater or store for non-potable use.',
    howTo: 'Install leaf screens and first-flush diverters on roof downpipes, channeling clean rainwater into covered storage tanks or recharge pits.',
    iconName: 'cloud',
  },
];

export const ACTION_PILLARS: ActionPillar[] = [
  {
    id: 'home',
    title: 'Save Water at Home',
    context: 'Daily household routines offer the fastest savings.',
    litresSaved: 35,
    steps: [
      'Turn off the tap while brushing teeth, shaving, or soaping hands.',
      'Use a bucket and mug instead of a running hose for washing vehicles or courtyards.',
      'Install low-flow aerators on kitchen and bathroom faucets and fix dripping taps promptly.',
      'Reuse clean rinse water from washing vegetables or RO reject water for watering garden plants and mopping.',
    ],
  },
  {
    id: 'college',
    title: 'Keep College Washrooms Clean',
    context: 'Shared campus facilities stay hygienic when every student takes responsibility.',
    litresSaved: 20,
    steps: [
      'Always flush properly after use and close tap handles firmly before leaving.',
      'Dispose of tissue paper and sanitary waste strictly in covered bins—never inside sinks or toilets.',
      'Report broken taps, leaking flush valves, or clogged drains immediately to campus maintenance.',
      'Organize monthly student hygiene checks and place clear water-saving reminders near washbasins.',
    ],
  },
  {
    id: 'wastage',
    title: 'Avoid Wasting Water',
    context: 'Eliminate invisible everyday leaks and mindless overuse.',
    litresSaved: 25,
    steps: [
      'Run washing machines and dishwashers only with full loads.',
      'Take mindful 5-minute showers instead of long baths.',
      'Serve only as much drinking water as you intend to finish; pour leftover clean glass water onto plants.',
      'Install automatic float valves on rooftop storage tanks to prevent overflow.',
    ],
  },
  {
    id: 'public-sources',
    title: 'Keep Public Water Sources Clean',
    context: 'Community wells, lakes, handpumps, and drinking kiosks belong to everyone.',
    litresSaved: 30,
    steps: [
      'Never wash clothes, vehicles, or dump garbage near rivers, lakes, or public handpumps.',
      'Keep drainage channels around community water points clear so stagnant water cannot pool.',
      'Close public drinking-water taps completely after refilling bottles.',
      'Join local lake, riverfront, or pond cleanup drives during weekends.',
    ],
  },
  {
    id: 'awareness',
    title: 'Spread Awareness in the Community',
    context: 'Collective knowledge turns individual habits into lasting cultural change.',
    litresSaved: 40,
    steps: [
      'Conduct short school or neighbourhood workshops on handwashing and safe water storage.',
      'Share verified SDG 6 conservation guides with family members and local housing societies.',
      'Encourage rooftop rainwater harvesting in residential buildings and college campuses.',
      'Support youth clubs leading cleanliness and sanitation drives in nearby communities.',
    ],
  },
];

export const WATER_TIPS: WaterTip[] = [
  {
    id: 'tip-1',
    category: 'Home',
    title: 'Turn off the tap while brushing',
    description: 'Keeping the faucet closed during the two minutes of brushing saves up to 12 litres per person each morning and night.',
    litresSaved: '24 L / day',
  },
  {
    id: 'tip-2',
    category: 'Home',
    title: 'Install a faucet aerator',
    description: 'A simple mesh aerator mixes air into the water stream, reducing tap flow rate by 40–50% without losing rinsing pressure.',
    litresSaved: '30 L / day',
  },
  {
    id: 'tip-3',
    category: 'Home',
    title: 'Reuse vegetable wash water',
    description: 'Wash fruits and vegetables in a bowl rather than under a running tap, then pour the nutrient-rich water onto potted plants.',
    litresSaved: '10 L / day',
  },
  {
    id: 'tip-4',
    category: 'Campus',
    title: 'Report leaking campus taps immediately',
    description: 'A slow drip at 1 drop per second wastes over 20 litres daily. Flagging leaks early protects shared college water reserves.',
    litresSaved: '20+ L / day',
  },
  {
    id: 'tip-5',
    category: 'Campus',
    title: 'Keep washroom drains clear',
    description: 'Throwing wrappers or paper into washbasins causes backups and unhygienic flooding. Use waste bins every single time.',
    litresSaved: 'Hygienic Campus',
  },
  {
    id: 'tip-6',
    category: 'Campus',
    title: 'Carry a reusable water bottle',
    description: 'Refilling your own bottle prevents half-finished disposable bottles from being thrown away and reduces plastic water pollution.',
    litresSaved: '2 L + zero plastic',
  },
  {
    id: 'tip-7',
    category: 'Community',
    title: 'Check overhead tank float valves',
    description: 'Overflowing rooftop tanks waste hundreds of litres in minutes. Check float switches monthly across apartments and hostels.',
    litresSaved: '150+ L / overflow',
  },
  {
    id: 'tip-8',
    category: 'Community',
    title: 'Build a simple roof rainwater pit',
    description: 'Directing clean roof rainwater through a gravel-and-sand pit replenishes local borewells and prevents urban street flooding.',
    litresSaved: '1,000+ L / storm',
  },
  {
    id: 'tip-9',
    category: 'Community',
    title: 'Wash hands for 20 seconds with soap',
    description: 'Wet hands, turn off the tap while scrubbing with soap for 20 seconds, then rinse—staying germ-free while saving water.',
    litresSaved: '6 L / wash',
  },
];

export const DAILY_CHECKLIST: ChecklistHabit[] = [
  { id: 'c1', label: 'Turned off the tap while brushing and soaping hands', litresPerDay: 18, category: 'Home' },
  { id: 'c2', label: 'Drank only filtered, boiled, or safely treated water', litresPerDay: 5, category: 'Health' },
  { id: 'c3', label: 'Kept drinking water stored in a clean, covered container', litresPerDay: 4, category: 'Hygiene' },
  { id: 'c4', label: 'Washed hands with soap before meals and after toilet use', litresPerDay: 6, category: 'Health' },
  { id: 'c5', label: 'Used a bucket or full-load wash instead of running water', litresPerDay: 25, category: 'Home' },
  { id: 'c6', label: 'Left public or college washrooms clean with taps shut tight', litresPerDay: 12, category: 'Campus' },
  { id: 'c7', label: 'Disposed of solid waste in bins rather than sinks or drains', litresPerDay: 10, category: 'Community' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What does United Nations Sustainable Development Goal 6 (SDG 6) focus on?',
    options: [
      'Clean Water and Sanitation for all',
      'Affordable Solar and Wind Energy',
      'Zero Hunger and Crop Subsidies',
      'Life Below Marine Oceans Only',
    ],
    correctIndex: 0,
    explanation: 'SDG 6 aims to ensure availability and sustainable management of water and sanitation for everyone by 2030.',
  },
  {
    id: 2,
    question: 'Which statement best captures the core principle of water and sanitation safety?',
    options: [
      'Clear water is always free of bacteria',
      'Safe Water In, Waste Safely Out',
      'Boil water only during winter months',
      'Open drains carry waste safely away',
    ],
    correctIndex: 1,
    explanation: '"Safe Water In, Waste Safely Out" means ensuring clean drinking water enters the body while human and household waste is safely contained and treated.',
  },
  {
    id: 3,
    question: 'Which trio of diseases is commonly spread by contaminated water and poor sanitation?',
    options: [
      'Asthma, diabetes, and scurvy',
      'Diarrhoea, cholera, and typhoid',
      'Myopia, arthritis, and anaemia',
      'Migraine, eczema, and rickets',
    ],
    correctIndex: 1,
    explanation: 'Diarrhoea, cholera, and typhoid are classic waterborne diseases caused by bacteria, viruses, or parasites in unsafe water.',
  },
  {
    id: 4,
    question: 'What is the primary goal of India’s Jal Jeevan Mission?',
    options: [
      'Building highways near riverbanks',
      'Providing functional tap water connections to rural households',
      'Exporting bottled mineral water',
      'Constructing ocean desalination plants only',
    ],
    correctIndex: 1,
    explanation: 'Launched in 2019, Jal Jeevan Mission focuses on providing safe and adequate drinking water through individual household tap connections across rural India.',
  },
  {
    id: 5,
    question: 'How should purified drinking water be stored at home to keep it safe?',
    options: [
      'In an open bucket near the kitchen floor',
      'In a clean, covered container using a tap or clean long-handled ladle',
      'In any unwashed plastic drum outdoors',
      'By dipping bare hands with a small cup',
    ],
    correctIndex: 1,
    explanation: 'Covered containers with taps or long-handled ladles prevent germs from hands, dust, and insects from re-contaminating clean water.',
  },
  {
    id: 6,
    question: 'Which practice directly helps recharge depleted groundwater in homes and campuses?',
    options: [
      'Leaving taps running while brushing',
      'Paving over every open soil surface',
      'Practicing rooftop rainwater harvesting',
      'Pouring household waste into storm drains',
    ],
    correctIndex: 2,
    explanation: 'Rainwater harvesting captures rooftop rainwater through filters and directs it into storage tanks or underground recharge pits.',
  },
];
