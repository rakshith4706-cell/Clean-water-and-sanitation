import { useState } from 'react';
import { Check, Droplets, HandHeart } from 'lucide-react';
import { ACTION_PILLARS } from '../data/waterData';

interface TakeActionSectionProps {
  committedIds: string[];
  onToggleCommit: (pillarId: string, litres: number) => void;
}

export function TakeActionSection({
  committedIds,
  onToggleCommit,
}: TakeActionSectionProps) {
  const [selectedId, setSelectedId] = useState(ACTION_PILLARS[0].id);

  const selectedPillar =
    ACTION_PILLARS.find((p) => p.id === selectedId) ?? ACTION_PILLARS[0];
  const isCommitted = committedIds.includes(selectedPillar.id);

  return (
    <section id="take-action" className="py-16 lg:py-24 bg-[#EFF8FC] border-b border-sky-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              07. Save Water – Take Action
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
              Small Daily Habits, Shared Impact
            </h2>
            <p className="mt-3 text-base text-[#33546D] leading-relaxed">
              Choose an action area below to inspect practical steps and pledge your commitment to the live water-drop counter.
            </p>
          </div>

          <p className="font-mono tabular-nums text-sm font-medium text-[#0369A1] shrink-0">
            {committedIds.length} of {ACTION_PILLARS.length} pledges active
          </p>
        </div>

        {/* Interactive 5-pillar horizontal/wrapped tab selector */}
        <div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          role="tablist"
          aria-label="Action areas"
        >
          {ACTION_PILLARS.map((pillar) => {
            const active = pillar.id === selectedPillar.id;
            const pledged = committedIds.includes(pillar.id);
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(pillar.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-150 flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                  active
                    ? 'bg-[#0284C7] border-[#0284C7] text-white shadow-sm'
                    : 'bg-white border-sky-200/80 text-[#082F49] hover:border-[#0284C7]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono tabular-nums text-xs ${
                      active ? 'text-[#E0F2FE]' : 'text-[#0284C7]'
                    }`}
                  >
                    +{pillar.litresSaved} L/day
                  </span>
                  {pledged && (
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-white' : 'text-[#059669]'
                      }`}
                      aria-label="Pledged"
                    />
                  )}
                </div>
                <p className="font-display font-semibold text-sm sm:text-base leading-snug">
                  {pillar.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Action Card */}
        <div
          role="tabpanel"
          className="mt-6 p-6 sm:p-8 rounded-2xl bg-white border border-sky-200/90"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-sky-100">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#082F49]">
                {selectedPillar.title}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#33546D]">
                {selectedPillar.context}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onToggleCommit(selectedPillar.id, selectedPillar.litresSaved)
              }
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7] ${
                isCommitted
                  ? 'bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC] hover:bg-[#BAE6FD]'
                  : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
              }`}
            >
              {isCommitted ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Committed (+{selectedPillar.litresSaved} L logged)</span>
                </>
              ) : (
                <>
                  <HandHeart className="w-4 h-4" />
                  <span>Commit to This Action (+{selectedPillar.litresSaved} L)</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedPillar.steps.map((step, index) => (
              <div
                key={step}
                className="p-4 rounded-xl bg-[#F8FBFE] border border-sky-100 flex items-start gap-3"
              >
                <span className="font-mono text-xs font-semibold text-[#0284C7] mt-0.5 shrink-0">
                  0{index + 1}
                </span>
                <p className="text-sm text-[#0B253A] leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-[#4A6B82]">
            <Droplets className="w-4 h-4 text-[#0284C7] shrink-0" />
            <span>
              Committing adds estimated daily savings directly to your interactive Water-Drop Counter below.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
