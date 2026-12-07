import React from 'react';
import { BookOpen, Home, MessageSquarePlus, Newspaper, Settings2 } from 'lucide-react';
import { UIStrings } from '../i18n/translations';

interface Props {
  strings: UIStrings['nav'];
  viewMode: 'public' | 'cms';
  activeSection: string;
  onSelectPublicSection: (sectionId: string) => void;
  onOpenCMS: () => void;
}

export const MobileTabBar: React.FC<Props> = ({
  strings,
  viewMode,
  activeSection,
  onSelectPublicSection,
  onOpenCMS,
}) => {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-t border-[#E5DFD3]"
    >
      <div className="grid grid-cols-5 items-center h-[58px]">
        <button
          type="button"
          onClick={() => onSelectPublicSection('inici')}
          className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
            viewMode === 'public' && activeSection === 'inici' ? 'text-[#9A3412]' : 'text-[#57534E]'
          }`}
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5 truncate max-w-[64px]">{strings.home}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPublicSection('guies')}
          className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
            viewMode === 'public' && activeSection === 'guies' ? 'text-[#9A3412]' : 'text-[#57534E]'
          }`}
        >
          <BookOpen className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5 truncate max-w-[64px]">{strings.guides}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPublicSection('novetats')}
          className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
            viewMode === 'public' && activeSection === 'novetats' ? 'text-[#9A3412]' : 'text-[#57534E]'
          }`}
        >
          <Newspaper className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5 truncate max-w-[64px]">{strings.news}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPublicSection('consultes')}
          className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
            viewMode === 'public' && activeSection === 'consultes' ? 'text-[#9A3412]' : 'text-[#57534E]'
          }`}
        >
          <MessageSquarePlus className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5 truncate max-w-[64px]">{strings.inquiry}</span>
        </button>

        <button
          type="button"
          onClick={onOpenCMS}
          className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
            viewMode === 'cms' ? 'text-[#9A3412]' : 'text-[#57534E]'
          }`}
        >
          <Settings2 className="w-5 h-5" aria-hidden="true" />
          <span className="mt-0.5 truncate max-w-[64px]">CMS</span>
        </button>
      </div>
    </nav>
  );
};
