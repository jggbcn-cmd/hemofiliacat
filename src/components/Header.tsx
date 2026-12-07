import React from 'react';
import { UIStrings } from '../i18n/translations';

interface Props {
  strings: UIStrings['nav'];
  viewMode: 'public' | 'cms';
  onToggleView: (mode: 'public' | 'cms') => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<Props> = ({
  strings,
  viewMode,
  onToggleView,
  onNavigateSection,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (viewMode !== 'public') {
      onToggleView('public');
      setTimeout(() => onNavigateSection(sectionId), 60);
    } else {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#inici"
          onClick={(e) => handleNavClick(e, 'inici')}
          className="font-serif text-lg md:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
        >
          Hemofília.cat
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#inici"
            onClick={(e) => handleNavClick(e, 'inici')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.home}
          </a>
          <a
            href="#guies"
            onClick={(e) => handleNavClick(e, 'guies')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.guides}
          </a>
          <a
            href="#serveis"
            onClick={(e) => handleNavClick(e, 'serveis')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.services}
          </a>
          <a
            href="#novetats"
            onClick={(e) => handleNavClick(e, 'novetats')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.news}
          </a>
          <a
            href="#consultes"
            onClick={(e) => handleNavClick(e, 'consultes')}
            className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {strings.inquiry}
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onToggleView(viewMode === 'cms' ? 'public' : 'cms')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-xs font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            {viewMode === 'cms' ? strings.home : strings.cms}
          </button>
        </div>
      </div>
    </header>
  );
};
