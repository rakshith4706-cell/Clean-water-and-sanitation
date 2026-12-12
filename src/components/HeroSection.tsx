import { ArrowDown, Droplets } from 'lucide-react';
import heroFlowingWater from '../assets/images/hero_flowing_water_1797057049854.jpg';
import { HERO_METRICS } from '../data/waterData';

const HERO_IMAGE = heroFlowingWater;

export function HeroSection() {
  return (
    <section id="home" className="relative bg-white">
      {/* Main Hero Banner with flowing water backdrop */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#062238]">
        <img
          src={HERO_IMAGE}
          alt="Crystal clear clean water flowing through a sunlit mountain stream"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured contrast scrim for WCAG AAA/AA text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051B2E]/90 via-[#072B47]/75 to-[#0B3C61]/40"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#BAE6FD] mb-4">
              United Nations Sustainable Development Goal 6 · Clean Water &amp; Sanitation
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
              Clean Water is a Basic Need, Not a Luxury.
            </h1>

            <p className="mt-5 text-lg sm:text-xl font-medium text-[#E0F2FE] max-w-xl leading-relaxed">
              Safe Water, Healthy Life, Better Future.
            </p>

            <p className="mt-4 text-sm sm:text-base text-sky-100/90 max-w-xl leading-relaxed">
              Discover why safe drinking water, hygienic sanitation, and everyday conservation habits protect human health, empower communities, and preserve freshwater for future generations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#what-is-sdg6"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0EA5E9] text-white text-sm sm:text-base font-semibold transition-all duration-150 shadow-sm hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#062238] focus-visible:ring-[#38BDF8]"
              >
                <span>Explore More</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#take-action"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#062238] focus-visible:ring-white"
              >
                <Droplets className="w-4 h-4 text-[#7DD3FC]" />
                <span>Save Water Today</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column SDG 6 fact strip directly below the hero */}
      <div className="border-b border-sky-100 bg-[#EFF8FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_METRICS.map((metric) => (
              <div key={metric.value} className="flex flex-col justify-between">
                <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0369A1]">
                  {metric.value}
                </span>
                <p className="mt-1.5 text-sm text-[#33546D] leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
