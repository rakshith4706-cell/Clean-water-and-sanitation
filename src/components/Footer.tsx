import { Droplets } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#062238] text-sky-100 border-t border-sky-900">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-sky-800/80">
          <div className="md:col-span-6">
            <div className="flex items-center gap-2 text-white font-display text-lg font-bold">
              <Droplets className="w-5 h-5 text-[#38BDF8]" />
              <span>PureFlow SDG 6</span>
            </div>
            <p className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Every Drop Counts. Every Action Matters.
            </p>
            <p className="mt-3 text-sm text-sky-200/85 max-w-md leading-relaxed">
              Dedicated to advancing United Nations Sustainable Development Goal 6 — ensuring availability and sustainable management of clean water and sanitation for all.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-display font-semibold text-white">Explore</h3>
            <ul className="space-y-2 text-sky-200/85">
              <li>
                <a href="#what-is-sdg6" className="hover:text-white transition-colors">
                  What is Clean Water?
                </a>
              </li>
              <li>
                <a href="#importance" className="hover:text-white transition-colors">
                  Importance of Water
                </a>
              </li>
              <li>
                <a href="#challenges" className="hover:text-white transition-colors">
                  Problems &amp; Challenges
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-white transition-colors">
                  Health Impacts
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-display font-semibold text-white">Action &amp; Programs</h3>
            <ul className="space-y-2 text-sky-200/85">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Practical Solutions
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-white transition-colors">
                  India Initiatives
                </a>
              </li>
              <li>
                <a href="#interactive-tools" className="hover:text-white transition-colors">
                  Quiz &amp; Drop Counter
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sky-300/80">
          <p>
            United Nations Sustainable Development Goal 6 · Clean Water and Sanitation Awareness
          </p>
          <p>Safe Water, Healthy Life, Better Future.</p>
        </div>
      </div>
    </footer>
  );
}
