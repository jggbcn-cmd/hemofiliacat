import React from 'react';
import { UIStrings } from '../i18n/translations';
import { PortalHubStrings } from '../i18n/toolsTranslations';
import { PortalView } from '../types/cms';

interface Props {
  strings: UIStrings['nav'];
  portalStrings: PortalHubStrings;
  activeView: PortalView;
  onSelectView: (view: PortalView) => void;
}

const VIEW_HASHES: Record<PortalView, string> = {
  home: '#inici',
  guides: '#guies',
  tools: '#eines',
  news: '#novetats',
  inquiry: '#consultes',
  cms: '#cms',
};

export const Header: React.FC<Props> = ({
  strings,
  portalStrings,
  activeView,
  onSelectView,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, view: PortalView) => {
    e.preventDefault();
    onSelectView(view);
  };

  const navItems: Array<{ view: PortalView; label: string }> = [
    { view: 'home', label: strings.home },
    { view: 'guides', label: portalStrings.navGuides },
    { view: 'tools', label: portalStrings.navTools },
    { view: 'news', label: strings.news },
    { view: 'inquiry', label: strings.inquiry },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href={VIEW_HASHES.home}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-lg md:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Hemofília<span className="text-teal-700">.cat</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <a
                key={item.view}
                href={VIEW_HASHES[item.view]}
                onClick={(e) => handleLinkClick(e, item.view)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  isActive
                    ? 'text-teal-700 font-semibold underline underline-offset-8 decoration-2'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CMS portal action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onSelectView(activeView === 'cms' ? 'home' : 'cms')}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              activeView === 'cms'
                ? 'bg-teal-700 text-white hover:bg-teal-800'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {activeView === 'cms' ? strings.home : strings.cms}
          </button>
        </div>
      </div>
    </header>
  );
};
