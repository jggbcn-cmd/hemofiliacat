import React, { useState } from 'react';
import { ArrowRight, Bell, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { LocaleCode, NewsItem, PushAnnouncement } from '../types/cms';
import { EditorialImage } from './EditorialImage';

interface Props {
  news: NewsItem[];
  announcements: PushAnnouncement[];
  locale: LocaleCode;
  strings: UIStrings['news'];
}

export const NewsSection: React.FC<Props> = ({ news, announcements, locale, strings }) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const featuredItem = news.find((n) => n.featured) || news[0];
  const secondaryItems = news.filter((n) => n.id !== featuredItem?.id);

  return (
    <section id="novetats" className="py-14 lg:py-20 border-b border-[#E5DFD3] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E5DFD3]">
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

        {/* Tier 1: Lead Story */}
        {featuredItem && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-10 border-b border-[#E5DFD3]">
            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E5DFD3] bg-[#F3EFE7] min-h-[260px]">
              <EditorialImage
                imageKey={featuredItem.imageKey}
                alt={(featuredItem.translations[locale] || featuredItem.translations.ca).title}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-1">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-medium text-[#9A3412]">{strings.featuredLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{strings.categories[featuredItem.category]}</span>
                  <span aria-hidden="true">·</span>
                  <time className="font-mono tabular-nums">{featuredItem.publishedDate}</time>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                  {(featuredItem.translations[locale] || featuredItem.translations.ca).title}
                </h3>

                <p className="mt-4 text-base text-[#57534E] leading-relaxed">
                  {(featuredItem.translations[locale] || featuredItem.translations.ca).excerpt}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setSelectedNews(featuredItem)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1C1917] text-white text-sm font-medium hover:bg-[#292524] transition-colors"
                >
                  <span>{strings.readMore}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tier 2 & 3: Secondary News Grid + Recent Push Announcements Feed */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {secondaryItems.map((item) => {
              const content = item.translations[locale] || item.translations.ca;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between bg-[#FBF9F5] border border-[#E5DFD3] rounded-xl overflow-hidden"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F3EFE7] border-b border-[#E5DFD3] overflow-hidden">
                      <EditorialImage
                        imageKey={item.imageKey}
                        alt={content.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-medium text-[#9A3412]">
                          {strings.categories[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time className="font-mono tabular-nums">{item.publishedDate}</time>
                      </div>
                      <h4 className="mt-2 font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                        {content.title}
                      </h4>
                      <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                        {content.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => setSelectedNews(item)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#9A3412] hover:text-[#7C2D12] transition-colors"
                    >
                      <span>{strings.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Push Announcements Archive */}
          <aside className="lg:col-span-4 bg-[#FBF9F5] border border-[#E5DFD3] rounded-xl p-6">
            <div className="flex items-center gap-2 pb-4 border-b border-[#E5DFD3]">
              <Bell className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                {strings.alertsFeedTitle}
              </h3>
            </div>

            {announcements.length === 0 ? (
              <p className="mt-4 text-sm text-[#57534E] leading-relaxed">
                {strings.alertsFeedEmpty}
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E5DFD3]">
                {announcements.slice(0, 6).map((alert) => (
                  <li key={alert.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-xs font-mono text-[#78716C] uppercase">
                      {alert.targetLanguage === 'all' ? 'CA · ES · EN · FR · DE' : alert.targetLanguage}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1C1917]">{alert.title}</p>
                    <p className="mt-1 text-xs text-[#57534E] leading-relaxed">{alert.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#E5DFD3] shadow-2xl overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5DFD3] bg-[#FBF9F5]">
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <span className="font-medium text-[#9A3412]">
                  {strings.categories[selectedNews.category]}
                </span>
                <span aria-hidden="true">·</span>
                <time className="font-mono tabular-nums">{selectedNews.publishedDate}</time>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-[#EFE9DD] text-[#1C1917]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[78vh] overflow-y-auto">
              <h3
                id="news-modal-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug"
              >
                {(selectedNews.translations[locale] || selectedNews.translations.ca).title}
              </h3>

              <div className="mt-5 rounded-xl overflow-hidden border border-[#E5DFD3] aspect-[16/9] bg-[#F3EFE7]">
                <EditorialImage
                  imageKey={selectedNews.imageKey}
                  alt={(selectedNews.translations[locale] || selectedNews.translations.ca).title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#292524]">
                {(selectedNews.translations[locale] || selectedNews.translations.ca).body
                  .split('\n\n')
                  .map((p, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {p}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
