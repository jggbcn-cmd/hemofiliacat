import React from 'react';
import { ArrowRight } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';

interface Props {
  strings: UIStrings['hero'];
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<Props> = ({ strings, onNavigate }) => {
  return (
    <section id="inici" className="border-b border-[#E5DFD3] bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Lead Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#9A3412]">
                {strings.kicker}
              </p>
              <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold text-[#1C1917] max-w-2xl">
                {strings.title}
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#57534E] max-w-[60ch]">
                {strings.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('consultes')}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#9A3412] text-white text-sm font-medium hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                <span>{strings.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('guies')}
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-lg border border-[#D6CEBE] bg-white text-[#1C1917] text-sm font-medium hover:bg-[#F3EFE7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                {strings.secondaryCta}
              </button>
            </div>
          </div>

          {/* Documentary Editorial Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#E5DFD3] bg-[#F3EFE7]">
              <EditorialImage
                imageKey="hero_care"
                alt={strings.imageCaption}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs font-serif italic text-[#78716C]">
              {strings.imageCaption}
            </p>
          </div>
        </div>

        {/* Full-width 4-Column Institutional Strip */}
        <div className="mt-12 pt-8 border-t border-[#E5DFD3] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
              {strings.stats.yearsValue}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {strings.stats.yearsLabel}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
              {strings.stats.languagesValue}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {strings.stats.languagesLabel}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
              {strings.stats.hospitalsValue}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {strings.stats.hospitalsLabel}
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
              {strings.stats.pwaValue}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {strings.stats.pwaLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
