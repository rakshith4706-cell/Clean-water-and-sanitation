import { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowRight,
  CheckCircle2,
  CloudRain,
  Droplets,
  Flame,
  Hand,
  Leaf,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CHALLENGES_LIST,
  HEALTH_DISEASES,
  IMPORTANCE_CARDS,
  PRACTICAL_SOLUTIONS,
} from '../data/waterData';
import cleanWaterImg from '../assets/images/clean_water_drinking_1797057048384.jpg';
import jalJeevanImg from '../assets/images/jal_jeevan_tap_water_1797057051720.jpg';
import rainwaterImg from '../assets/images/rainwater_harvesting_1797057049593.jpg';
import swachhBharatImg from '../assets/images/swachh_bharat_cleanliness_1797057050362.jpg';
import { MediaFrame } from './MediaFrame';

const CLEAN_WATER_IMG = cleanWaterImg;
const RAINWATER_IMG = rainwaterImg;
const JAL_JEEVAN_IMG = jalJeevanImg;
const SWACHH_BHARAT_IMG = swachhBharatImg;

function ImportanceIcon({ name }: { name: 'droplets' | 'sparkles' | 'shield' | 'leaf' }) {
  const cls = 'w-6 h-6 text-[#0284C7]';
  switch (name) {
    case 'droplets':
      return <Droplets className={cls} strokeWidth={1.8} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.8} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.8} />;
    case 'leaf':
      return <Leaf className={cls} strokeWidth={1.8} />;
  }
}

function SolutionIcon({ name }: { name: 'flame' | 'archive' | 'hand' | 'check' | 'trash' | 'cloud' }) {
  const cls = 'w-5 h-5 text-[#0284C7]';
  switch (name) {
    case 'flame':
      return <Flame className={cls} strokeWidth={1.8} />;
    case 'archive':
      return <Archive className={cls} strokeWidth={1.8} />;
    case 'hand':
      return <Hand className={cls} strokeWidth={1.8} />;
    case 'check':
      return <CheckCircle2 className={cls} strokeWidth={1.8} />;
    case 'trash':
      return <Trash2 className={cls} strokeWidth={1.8} />;
    case 'cloud':
      return <CloudRain className={cls} strokeWidth={1.8} />;
  }
}

export function EducationSections() {
  const [activeChallengeId, setActiveChallengeId] = useState(CHALLENGES_LIST[0].id);
  const [activeCycleStep, setActiveCycleStep] = useState<'in' | 'use' | 'out'>('in');
  const [selectedSolutionId, setSelectedSolutionId] = useState(PRACTICAL_SOLUTIONS[0].id);

  const activeChallenge =
    CHALLENGES_LIST.find((c) => c.id === activeChallengeId) ?? CHALLENGES_LIST[0];
  const selectedSolution =
    PRACTICAL_SOLUTIONS.find((s) => s.id === selectedSolutionId) ?? PRACTICAL_SOLUTIONS[0];

  return (
    <>
      {/* 01. WHAT IS CLEAN WATER AND SANITATION? */}
      <section id="what-is-sdg6" className="py-16 lg:py-24 bg-white border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                  01. Core Foundations
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
                  What is Clean Water and Sanitation?
                </h2>
                <p className="mt-4 text-base text-[#33546D] leading-relaxed max-w-2xl">
                  United Nations Sustainable Development Goal 6 calls for clean, accessible water and safe sanitation for every person on Earth. Both work together as a single protective system for human life.
                </p>
              </div>

              {/* Clean side-by-side definitions separated by whitespace and hairline borders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#F8FBFE] border border-sky-200/80">
                  <div className="flex items-center gap-2.5 text-[#0369A1] font-display font-semibold text-lg">
                    <Droplets className="w-5 h-5 text-[#0284C7] shrink-0" />
                    <h3>Clean Water</h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-[#33546D] leading-relaxed">
                    Clean water means water that is safe to drink without harmful germs, dirt, and chemicals. It is clear, free from odour, and safe for cooking and daily hygiene.
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-[#F8FBFE] border border-sky-200/80">
                  <div className="flex items-center gap-2.5 text-[#0369A1] font-display font-semibold text-lg">
                    <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0" />
                    <h3>Proper Sanitation</h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base text-[#33546D] leading-relaxed">
                    Sanitation means using clean toilets, disposing of waste properly, and maintaining clean surroundings so human waste never contaminates soil or drinking water.
                  </p>
                </div>
              </div>

              {/* Highlight Statement without thick left bar */}
              <div className="p-6 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#0369A1]">
                      Golden Principle of SDG 6
                    </p>
                    <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082F49] tracking-tight">
                      Safe Water In, Waste Safely Out.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-sky-200 shrink-0 self-start">
                    {(
                      [
                        { key: 'in', label: 'Water In' },
                        { key: 'use', label: 'Clean Use' },
                        { key: 'out', label: 'Waste Out' },
                      ] as const
                    ).map((step) => (
                      <button
                        key={step.key}
                        type="button"
                        onClick={() => setActiveCycleStep(step.key)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                          activeCycleStep === step.key
                            ? 'bg-[#0284C7] text-white'
                            : 'text-[#33546D] hover:bg-sky-50'
                        }`}
                      >
                        {step.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive SVG / Diagram stage */}
                <div className="mt-5 pt-4 border-t border-sky-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div
                    className={`p-3 rounded-lg transition-colors ${
                      activeCycleStep === 'in'
                        ? 'bg-white border border-[#0284C7]'
                        : 'bg-white/60 border border-transparent'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#0284C7]">1. Safe Water In</p>
                    <p className="mt-1 text-xs text-[#33546D]">
                      Protected taps, filtered or boiled water stored in covered clean vessels.
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-lg transition-colors ${
                      activeCycleStep === 'use'
                        ? 'bg-white border border-[#0284C7]'
                        : 'bg-white/60 border border-transparent'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#0284C7]">2. Hygienic Daily Use</p>
                    <p className="mt-1 text-xs text-[#33546D]">
                      Handwashing with soap, safe cooking, and mindful water conservation.
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-lg transition-colors ${
                      activeCycleStep === 'out'
                        ? 'bg-white border border-[#0284C7]'
                        : 'bg-white/60 border border-transparent'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#0284C7]">3. Waste Safely Out</p>
                    <p className="mt-1 text-xs text-[#33546D]">
                      Clean toilets, sealed drainage, waste sorting, and wastewater treatment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <MediaFrame
                src={CLEAN_WATER_IMG}
                alt="Pure crystal clear drinking water pouring into a clear glass in natural sunlight"
                fallbackTitle="Pure Drinking Water"
                className="w-full h-72 sm:h-80 lg:h-full rounded-2xl border border-sky-100 shadow-sm"
              />
              <p className="mt-2.5 text-xs text-[#4A6B82]">
                Fig. 1 · Safe drinking water must be free from microbes, suspended dirt, and chemical pollutants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02. IMPORTANCE OF CLEAN WATER */}
      <section id="importance" className="py-16 lg:py-24 bg-[#F8FBFE] border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              02. Why It Matters
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
              Importance of Clean Water
            </h2>
            <p className="mt-3 text-base text-[#33546D] leading-relaxed">
              Every aspect of human dignity, public health, and environmental balance relies on clean, dependable freshwater.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPORTANCE_CARDS.map((card) => (
              <article
                key={card.id}
                className="group p-6 rounded-xl bg-white border border-sky-200/80 hover:border-[#0284C7] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#EFF8FC] border border-sky-100 flex items-center justify-center group-hover:bg-[#E0F2FE] transition-colors">
                    <ImportanceIcon name={card.iconName} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#082F49]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#33546D] leading-relaxed">
                    {card.summary}
                  </p>
                </div>
                <p className="mt-4 pt-4 border-t border-sky-100 text-xs text-[#4A6B82] leading-relaxed">
                  {card.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. PROBLEMS AND CHALLENGES */}
      <section id="challenges" className="py-16 lg:py-24 bg-white border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                03. Global &amp; Local Barriers
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
                Problems and Challenges
              </h2>
              <p className="mt-3 text-base text-[#33546D] leading-relaxed">
                Select any challenge below to examine what causes water stress and unsafe sanitation in villages, towns, and cities.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive 5-item challenge selector list */}
            <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Water and sanitation challenges">
              {CHALLENGES_LIST.map((item) => {
                const isActive = item.id === activeChallenge.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveChallengeId(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                      isActive
                        ? 'bg-[#082F49] border-[#082F49] text-white'
                        : 'bg-[#F8FBFE] border-sky-200/80 text-[#082F49] hover:border-[#0284C7] hover:bg-[#EFF8FC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-xs ${
                          isActive ? 'text-[#7DD3FC]' : 'text-[#0284C7]'
                        }`}
                      >
                        {item.index} · {item.scope}
                      </span>
                      <p className="mt-0.5 font-display text-base sm:text-lg font-semibold truncate">
                        {item.title}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-[#7DD3FC] translate-x-0.5' : 'text-[#4A6B82]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active challenge detail stage */}
            <div
              role="tabpanel"
              className="lg:col-span-7 p-7 sm:p-9 rounded-2xl bg-[#EFF8FC] border border-sky-200"
            >
              <p className="font-mono text-xs font-medium text-[#0369A1]">
                Challenge {activeChallenge.index} · {activeChallenge.scope}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#082F49]">
                {activeChallenge.title}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                    What Happens
                  </h4>
                  <p className="mt-1.5 text-base text-[#0B253A] leading-relaxed">
                    {activeChallenge.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-sky-200/80">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
                    Community Impact
                  </h4>
                  <p className="mt-1.5 text-base text-[#33546D] leading-relaxed">
                    {activeChallenge.impact}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-sky-200/80 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#0369A1]">Key Fact</p>
                    <p className="mt-0.5 text-sm font-medium text-[#082F49]">
                      {activeChallenge.keyFact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. HEALTH IMPACTS */}
      <section id="health" className="py-16 lg:py-24 bg-[#082F49] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7DD3FC] uppercase">
              04. Public Health Connection
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Health Impacts of Unsafe Water
            </h2>
            <p className="mt-3 text-base text-sky-100/90 leading-relaxed">
              Dirty water and poor sanitation carry harmful microbes straight into households, causing preventable illnesses—especially among children.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_DISEASES.map((disease) => (
              <article
                key={disease.id}
                className="p-6 rounded-xl bg-[#0C3B5B] border border-sky-700/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FDE68A]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Waterborne Disease Risk</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {disease.name}
                  </h3>
                  <p className="mt-3 text-sm text-sky-100/90 leading-relaxed">
                    <span className="font-semibold text-white">Cause: </span>
                    {disease.cause}
                  </p>
                  <p className="mt-2.5 text-sm text-sky-100/85 leading-relaxed">
                    <span className="font-semibold text-white">Health Effect: </span>
                    {disease.impact}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-sky-700/60">
                  <div className="flex items-start gap-2 text-xs text-[#BAE6FD]">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Prevention:</strong> {disease.prevention}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Three Essential Hygiene Pillars */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#062438] border border-sky-700/60">
            <h3 className="font-display text-xl font-semibold text-white">
              Three Daily Defences That Stop Waterborne Disease
            </h3>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3.5">
                <Droplets className="w-5 h-5 text-[#38BDF8] shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white text-base">Clean Drinking Water</h4>
                  <p className="mt-1 text-sm text-sky-100/85 leading-relaxed">
                    Boil, filter, or treat questionable water before drinking or preparing infant meals.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Hand className="w-5 h-5 text-[#38BDF8] shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white text-base">Handwashing with Soap</h4>
                  <p className="mt-1 text-sm text-sky-100/85 leading-relaxed">
                    Washing hands with soap for 20 seconds slashes diarrhoeal illness by up to 40%.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white text-base">Proper Sanitation</h4>
                  <p className="mt-1 text-sm text-sky-100/85 leading-relaxed">
                    Using clean, enclosed toilets prevents bacteria from reaching drinking wells and food.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. PRACTICAL SOLUTIONS */}
      <section id="solutions" className="py-16 lg:py-24 bg-[#F8FBFE] border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                05. Proven Practices
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
                Practical Solutions Everyone Can Apply
              </h2>
              <p className="mt-3 text-base text-[#33546D] leading-relaxed">
                Clean water safety begins at the household and campus level. Click any solution card to view step-by-step practice guidance.
              </p>

              <div className="mt-6">
                <MediaFrame
                  src={RAINWATER_IMG}
                  alt="Modern community rainwater harvesting and sand filtration system in a sunlit green courtyard"
                  fallbackTitle="Rainwater Harvesting & Filtration"
                  className="w-full h-64 sm:h-72 rounded-2xl border border-sky-200/80 shadow-sm"
                />
                <p className="mt-2.5 text-xs text-[#4A6B82]">
                  Fig. 2 · Rooftop rainwater harvesting combined with gravel-sand filtration replenishes local water reserves.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRACTICAL_SOLUTIONS.map((sol) => {
                  const isSelected = sol.id === selectedSolution.id;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => setSelectedSolutionId(sol.id)}
                      className={`text-left p-5 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        isSelected
                          ? 'bg-white border-[#0284C7] shadow-sm'
                          : 'bg-white border-sky-200/80 hover:border-[#0284C7]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-lg bg-[#EFF8FC] flex items-center justify-center">
                          <SolutionIcon name={sol.iconName} />
                        </div>
                        <span className="font-mono text-xs text-[#4A6B82]">{sol.index}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-[#082F49]">
                        {sol.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#33546D] leading-relaxed">
                        {sol.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Solution Action Guide */}
              <div className="p-6 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD]">
                <p className="text-xs font-semibold text-[#0369A1]">
                  Step-by-Step Guide · {selectedSolution.index}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold text-[#082F49]">
                  {selectedSolution.title}
                </h4>
                <p className="mt-2 text-sm sm:text-base text-[#0B253A] leading-relaxed">
                  {selectedSolution.howTo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. GOVERNMENT INITIATIVES IN INDIA */}
      <section id="initiatives" className="py-16 lg:py-24 bg-white border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              06. National Action in India
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
              Government Initiatives Driving SDG 6
            </h2>
            <p className="mt-3 text-base text-[#33546D] leading-relaxed">
              Large-scale public missions are transforming rural water supply and community sanitation across India.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Jal Jeevan Mission */}
            <article className="rounded-2xl bg-[#F8FBFE] border border-sky-200/80 overflow-hidden flex flex-col">
              <MediaFrame
                src={JAL_JEEVAN_IMG}
                alt="Clean tap water flowing into a stainless vessel at a sunlit rural Indian home under Jal Jeevan Mission"
                fallbackTitle="Jal Jeevan Mission"
                className="w-full h-64 sm:h-72"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    Har Ghar Jal · Rural Tap Water Mission
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#082F49]">
                    Jal Jeevan Mission
                  </h3>
                  <p className="mt-3 text-base text-[#33546D] leading-relaxed">
                    Dedicated to providing safe and adequate drinking water through individual functional household tap connections to every rural home in India.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#0B253A]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>Eliminates long daily walks to fetch water, saving time for education and livelihoods.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>Promotes village-level water quality testing, greywater reuse, and source sustainability.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Swachh Bharat Mission */}
            <article className="rounded-2xl bg-[#F8FBFE] border border-sky-200/80 overflow-hidden flex flex-col">
              <MediaFrame
                src={SWACHH_BHARAT_IMG}
                alt="Spotless community sanitation complex and handwashing stations surrounded by greenery under Swachh Bharat Mission"
                fallbackTitle="Swachh Bharat Mission"
                className="w-full h-64 sm:h-72"
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    Clean India · Sanitation &amp; Hygiene Mission
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#082F49]">
                    Swachh Bharat Mission
                  </h3>
                  <p className="mt-3 text-base text-[#33546D] leading-relaxed">
                    Focused on improving sanitation, achieving Open Defecation Free communities, building clean toilets, and strengthening scientific solid and liquid waste management.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#0B253A]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>Expands safe household, school, and public toilet infrastructure with running water.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>Drives waste segregation, plastic reduction, and community-led cleanliness awareness.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
