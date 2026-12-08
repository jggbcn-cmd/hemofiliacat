import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  MessageSquarePlus,
  Newspaper,
  Sparkles,
} from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { PortalHubStrings } from '../i18n/toolsTranslations';
import { Article, LocaleCode, NewsItem, PortalView } from '../types/cms';
import { EditorialImage } from './EditorialImage';

interface Props {
  strings: UIStrings['hero'];
  portalStrings: PortalHubStrings;
  guidesStrings: UIStrings['guides'];
  newsStrings: UIStrings['news'];
  locale: LocaleCode;
  articles: Article[];
  news: NewsItem[];
  onNavigate: (view: PortalView) => void;
  onOpenGuide: (articleId: string) => void;
  onOpenNews: (newsId: string) => void;
}

export const HeroSection: React.FC<Props> = ({
  strings,
  portalStrings,
  guidesStrings,
  newsStrings,
  locale,
  articles,
  news,
  onNavigate,
  onOpenGuide,
  onOpenNews,
}) => {
  const directoryCards: Array<{
    view: PortalView;
    title: string;
    desc: string;
    action: string;
    icon: React.ReactNode;
  }> = [
    {
      view: 'guides',
      title: portalStrings.directoryCards.guidesTitle,
      desc: portalStrings.directoryCards.guidesDesc,
      action: portalStrings.directoryCards.guidesAction,
      icon: <BookOpen className="w-5 h-5 text-teal-700" aria-hidden="true" />,
    },
    {
      view: 'tools',
      title: portalStrings.directoryCards.toolsTitle,
      desc: portalStrings.directoryCards.toolsDesc,
      action: portalStrings.directoryCards.toolsAction,
      icon: <Sparkles className="w-5 h-5 text-teal-700" aria-hidden="true" />,
    },
    {
      view: 'news',
      title: portalStrings.directoryCards.newsTitle,
      desc: portalStrings.directoryCards.newsDesc,
      action: portalStrings.directoryCards.newsAction,
      icon: <Newspaper className="w-5 h-5 text-teal-700" aria-hidden="true" />,
    },
    {
      view: 'inquiry',
      title: portalStrings.directoryCards.inquiryTitle,
      desc: portalStrings.directoryCards.inquiryDesc,
      action: portalStrings.directoryCards.inquiryAction,
      icon: <MessageSquarePlus className="w-5 h-5 text-teal-700" aria-hidden="true" />,
    },
  ];

  const featuredGuides = articles.slice(0, 2);
  const latestNews = news.slice(0, 2);

  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-14">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-teal-700">
                {strings.kicker}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-bold text-slate-900 max-w-2xl">
                {strings.title}
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-[60ch]">
                {strings.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('inquiry')}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 shadow-sm"
              >
                <span>{strings.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('guides')}
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                {strings.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[260px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-200 shadow-sm">
              <EditorialImage
                imageKey="hero_care"
                alt={strings.imageCaption}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Portal Directory Cards — every card navigates directly */}
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            {portalStrings.directoryHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {directoryCards.map((card) => (
              <button
                key={card.view}
                type="button"
                onClick={() => onNavigate(card.view)}
                className="group text-left flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-700/60 hover:shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <div>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-teal-50 border border-teal-100">
                    {card.icon}
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {card.desc}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  <span>{card.action}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Clickable Content Shortcuts (Featured Guides + Latest News) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-slate-200">
          {/* Featured Guides Shortcuts */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {portalStrings.latestGuidesTitle}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('guides')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
              >
                <span>{portalStrings.openAll}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3">
              {featuredGuides.map((article) => {
                const tr = article.translations[locale] || article.translations.ca;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onOpenGuide(article.id)}
                    className="w-full text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700/60 hover:shadow-sm transition-all flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="font-semibold text-teal-700">
                          {guidesStrings.categories[article.category]}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {article.readTimeMin} {guidesStrings.minRead}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 line-clamp-1">
                        {tr.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 line-clamp-2">{tr.summary}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Latest News Shortcuts */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {portalStrings.latestNewsTitle}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
              >
                <span>{portalStrings.openAll}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-3">
              {latestNews.map((item) => {
                const tr = item.translations[locale] || item.translations.ca;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenNews(item.id)}
                    className="w-full text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700/60 hover:shadow-sm transition-all flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="font-semibold text-blue-700">
                          {newsStrings.categories[item.category]}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Calendar className="w-3 h-3" aria-hidden="true" />
                          {item.publishedDate}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 line-clamp-1">
                        {tr.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 line-clamp-2">{tr.excerpt}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
