import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Clock, MapPin } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { PortalHubStrings } from '../i18n/toolsTranslations';
import { Article, ArticleCategory, LocaleCode } from '../types/cms';
import { EditorialImage } from './EditorialImage';

interface Props {
  articles: Article[];
  locale: LocaleCode;
  strings: UIStrings['guides'];
  portalStrings: PortalHubStrings;
  loading: boolean;
  initialArticleId?: string | null;
  onClearInitialArticle?: () => void;
  onLocateHospital?: (query: string) => void;
}

const CATEGORIES: Array<'all' | ArticleCategory> = [
  'all',
  'disease',
  'carriers',
  'treatment',
  'services',
];

const XUEC_CENTERS = [
  {
    name: 'Hospital de la Santa Creu i Sant Pau',
    city: 'Barcelona · Adults',
    query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona',
  },
  {
    name: "Hospital Universitari Vall d'Hebron",
    city: 'Barcelona · Adults i pediatria',
    query: 'Hospital Universitari Vall d Hebron Barcelona',
  },
  {
    name: 'Hospital Sant Joan de Déu',
    city: 'Esplugues de Llobregat · Pediatria',
    query: 'Hospital Sant Joan de Déu Esplugues de Llobregat',
  },
];

export const GuidesSection: React.FC<Props> = ({
  articles,
  locale,
  strings,
  portalStrings,
  loading,
  initialArticleId,
  onClearInitialArticle,
  onLocateHospital,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>('all');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (!initialArticleId) return;
    const match = articles.find((a) => a.id === initialArticleId);
    if (match) {
      setActiveArticle(match);
    }
    onClearInitialArticle?.();
  }, [initialArticleId, articles, onClearInitialArticle]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  if (activeArticle) {
    const content = activeArticle.translations[locale] || activeArticle.translations.ca;
    return (
      <section className="py-10 lg:py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{strings.backToList}</span>
          </button>

          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            <div className="pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-teal-700">
                  {strings.categories[activeArticle.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeArticle.readTimeMin} {strings.minRead}
                </span>
              </div>
              <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
                {content.title}
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                {content.summary}
              </p>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border border-slate-200 aspect-[16/9] bg-slate-100">
              <EditorialImage
                imageKey={activeArticle.imageKey}
                alt={content.title}
                className="w-full h-full object-cover"
              />
            </div>

            <article className="mt-8 max-w-prose space-y-5 text-[16px] leading-[1.75] text-slate-700">
              {content.body.split('\n\n').map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </article>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-teal-700">
              {strings.kicker}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {strings.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {strings.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label={strings.kicker}
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'all' ? strings.all : strings.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-2xl border border-slate-200 bg-white animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article, idx) => {
              const content = article.translations[locale] || article.translations.ca;
              const indexStr = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={article.id}
                  className="flex flex-col justify-between bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-teal-700/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                      <EditorialImage
                        imageKey={article.imageKey}
                        alt={content.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono tabular-nums text-teal-700 font-semibold">
                          {indexStr}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-700">
                          {strings.categories[article.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {article.readTimeMin} {strings.minRead}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-xl font-bold text-slate-900 leading-snug">
                        {content.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {content.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                    >
                      <span>{strings.readArticle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Linked Reference XUEC Hospitals — every center jumps straight to Maps Locator */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-teal-700">
              <Building2 className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-900">
                {strings.referenceCentersTitle}
              </h2>
            </div>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {strings.referenceCentersDesc}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {XUEC_CENTERS.map((hospital) => (
              <button
                key={hospital.name}
                type="button"
                onClick={() => onLocateHospital?.(hospital.query)}
                className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors group"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {hospital.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">{hospital.city}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 whitespace-nowrap shrink-0">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{portalStrings.locateHospitalAction}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
