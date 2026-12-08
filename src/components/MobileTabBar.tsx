import React from 'react';
import { BookOpen, Home, MessageSquarePlus, Newspaper, Sparkles } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { PortalHubStrings } from '../i18n/toolsTranslations';
import { PortalView } from '../types/cms';

interface Props {
  strings: UIStrings['nav'];
  portalStrings: PortalHubStrings;
  activeView: PortalView;
  onSelectView: (view: PortalView) => void;
}

export const MobileTabBar: React.FC<Props> = ({
  strings,
  portalStrings,
  activeView,
  onSelectView,
}) => {
  const tabs: Array<{ view: PortalView; label: string; icon: React.ReactNode }> = [
    { view: 'home', label: strings.home, icon: <Home className="w-5 h-5" aria-hidden="true" /> },
    { view: 'guides', label: portalStrings.navGuides, icon: <BookOpen className="w-5 h-5" aria-hidden="true" /> },
    { view: 'tools', label: portalStrings.navTools, icon: <Sparkles className="w-5 h-5" aria-hidden="true" /> },
    { view: 'news', label: strings.news, icon: <Newspaper className="w-5 h-5" aria-hidden="true" /> },
    { view: 'inquiry', label: strings.inquiry, icon: <MessageSquarePlus className="w-5 h-5" aria-hidden="true" /> },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200"
    >
      <div className="grid grid-cols-5 items-center h-[60px]">
        {tabs.map((tab) => {
          const active = activeView === tab.view;
          return (
            <button
              key={tab.view}
              type="button"
              onClick={() => onSelectView(tab.view)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-semibold transition-colors ${
                active ? 'text-teal-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span className="mt-0.5 truncate max-w-[68px]">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
