import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Building2 } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { Article, ArticleCategory, LocaleCode } from '../types/cms';
import { EditorialImage } from './EditorialImage';

interface Props {
  articles: Article[];
  locale: LocaleCode;
  strings: UIStrings['guides'];
  loading: boolean;
}

const CATEGORIES: Array<'all' | ArticleCategory> = [
  'all',
  'disease',
  'carriers',
  'treatment',
  'services',
];

export const GuidesSection: React.FC<Props> = ({ articles, locale, strings, loading }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>('all');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const serviceArticles = useMemo(
    () => articles.filter((a) => a.category === 'services' || a.category === 'carriers'),
    [articles]
  );

  if (activeArticle) {
    const content = activeArticle.translations[locale] || activeArticle.translations.ca;
    return (
      <section id="guies" className="py-14 lg:py-20 border-b border-[#E5DFD3] bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-medium text-[#1C1917] hover:bg-[#F3EFE7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{strings.backToList}</span>
          </button>

          <div className="mt-8 pb-6 border-b border-[#E5DFD3]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
              <span className="font-medium text-[#9A3412]">
                {strings.categories[activeArticle.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {activeArticle.readTimeMin} {strings.minRead}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              {content.title}
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-relaxed max-w-2xl">
              {content.summary}
            </p>
          </div>

          <div className="mt-8 rounded-xl overflow-hidden border border-[#E5DFD3] aspect-[16/9] bg-[#F3EFE7]">
            <EditorialImage
              imageKey={activeArticle.imageKey}
              alt={content.title}
              className="w-full h-full object-cover"
            />
          </div>

          <article className="mt-8 max-w-prose space-y-5 text-[16px] leading-[1.75] text-[#292524]">
            {content.body.split('\n\n').map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'whitespace-pre-line first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#9A3412]'
                    : 'whitespace-pre-line'
                }
              >
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>
    );
  }

  return (
    <section id="guies" className="py-14 lg:py-20 border-b border-[#E5DFD3] bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD3]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#9A3412]">
              {strings.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {strings.title}
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-relaxed">
              {strings.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label={strings.kicker}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9DD] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'all' ? strings.all : strings.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl border border-[#E5DFD3] bg-white animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article, idx) => {
              const content = article.translations[locale] || article.translations.ca;
              const indexStr = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={article.id}
                  className="flex flex-col justify-between bg-white border border-[#E5DFD3] rounded-xl overflow-hidden hover:border-[#C5BBA8] transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F3EFE7] border-b border-[#E5DFD3] overflow-hidden">
                      <EditorialImage
                        imageKey={article.imageKey}
                        alt={content.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-mono tabular-nums text-[#9A3412] font-medium">
                          {indexStr}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{strings.categories[article.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {article.readTimeMin} {strings.minRead}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                        {content.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                        {content.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#9A3412] hover:text-[#7C2D12] transition-colors"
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

        {/* Services & Reference Hospitals Directory */}
        <div
          id="serveis"
          className="mt-14 pt-12 border-t border-[#E5DFD3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#1E3A8A]">
              <Building2 className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                {strings.referenceCentersTitle}
              </h3>
            </div>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              {strings.referenceCentersDesc}
            </p>
            <a
              href="#eines"
              className="mt-5 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#1C1917] text-[#FBF9F5] text-xs font-medium hover:bg-[#292524] transition-colors"
            >
              <span>XUEC · Maps &amp; Assistent</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E5DFD3] bg-white border border-[#E5DFD3] rounded-xl">
            {serviceArticles.map((item) => {
              const content = item.translations[locale] || item.translations.ca;
              return (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#9A3412] font-medium">
                      {strings.categories[item.category]}
                    </p>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
                      {content.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#57534E] max-w-xl">
                      {content.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(item)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {strings.readArticle}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
