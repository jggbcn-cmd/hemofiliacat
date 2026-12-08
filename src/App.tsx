import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { UtilityRibbon } from './components/UtilityRibbon';
import { HeroSection } from './components/HeroSection';
import { GuidesSection } from './components/GuidesSection';
import { NewsSection } from './components/NewsSection';
import { PatientInquirySection } from './components/PatientInquirySection';
import { CMSDashboard } from './components/CMSDashboard';
import { CareToolsSection, CareToolTab } from './components/CareToolsSection';
import { MobileTabBar } from './components/MobileTabBar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SEED_ARTICLES, SEED_NEWS } from './data/seedContent';
import { auth } from './firebase';
import { usePushNotifications } from './hooks/usePushNotifications';
import { UI_TRANSLATIONS } from './i18n/translations';
import { TOOLS_TRANSLATIONS } from './i18n/toolsTranslations';
import {
  fetchPublishedArticles,
  fetchPublishedNews,
  fetchPushAnnouncements,
} from './services/firestoreService';
import { Article, LocaleCode, NewsItem, PortalView, PushAnnouncement } from './types/cms';

const STORAGE_LANG_KEY = 'hemofilia_cat_lang';

const VIEW_TO_HASH: Record<PortalView, string> = {
  home: '#inici',
  guides: '#guies',
  tools: '#eines',
  news: '#novetats',
  inquiry: '#consultes',
  cms: '#cms',
};

function hashToView(rawHash: string): PortalView {
  const clean = rawHash.replace(/^\/?#?/, '').toLowerCase();
  if (clean === 'guies' || clean === 'serveis') return 'guides';
  if (clean === 'eines') return 'tools';
  if (clean === 'novetats') return 'news';
  if (clean === 'consultes') return 'inquiry';
  if (clean === 'cms') return 'cms';
  return 'home';
}

function getInitialLocale(): LocaleCode {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'ca' || saved === 'es' || saved === 'en' || saved === 'fr' || saved === 'de') {
      return saved;
    }
  } catch {
    // ignore storage restrictions
  }
  return 'ca';
}

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>(getInitialLocale);
  const [portalView, setPortalView] = useState<PortalView>(() =>
    typeof window !== 'undefined' ? hashToView(window.location.hash) : 'home'
  );

  const [pendingArticleId, setPendingArticleId] = useState<string | null>(null);
  const [pendingNewsId, setPendingNewsId] = useState<string | null>(null);
  const [requestedToolsTab, setRequestedToolsTab] = useState<CareToolTab | null>(null);
  const [requestedMapsQuery, setRequestedMapsQuery] = useState<{
    query: string;
    nonce: number;
  } | null>(null);

  const [articles, setArticles] = useState<Article[]>(SEED_ARTICLES);
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS);
  const [announcements, setAnnouncements] = useState<PushAnnouncement[]>([]);
  const [loadingPublic, setLoadingPublic] = useState<boolean>(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  const strings = UI_TRANSLATIONS[locale];
  const portalStrings = TOOLS_TRANSLATIONS[locale].portal;
  const {
    pushState,
    busy: pushBusy,
    subscriberCount,
    subscribe,
    unsubscribe,
    refreshStats,
  } = usePushNotifications(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    const onHashChange = () => {
      setPortalView(hashToView(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadPublicContent = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const [remoteArticles, remoteNews, remoteAnnouncements] = await Promise.all([
        fetchPublishedArticles().catch(() => []),
        fetchPublishedNews().catch(() => []),
        fetchPushAnnouncements().catch(() => []),
      ]);

      setArticles(remoteArticles.length > 0 ? remoteArticles : SEED_ARTICLES);
      setNews(remoteNews.length > 0 ? remoteNews : SEED_NEWS);
      setAnnouncements(remoteAnnouncements);
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  const selectPortalView = useCallback((view: PortalView) => {
    setPortalView(view);
    const targetHash = VIEW_TO_HASH[view];
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGuide = useCallback(
    (articleId: string) => {
      setPendingArticleId(articleId);
      selectPortalView('guides');
    },
    [selectPortalView]
  );

  const handleOpenNews = useCallback(
    (newsId: string) => {
      setPendingNewsId(newsId);
      selectPortalView('news');
    },
    [selectPortalView]
  );

  const handleLocateInMaps = useCallback(
    (query: string) => {
      setRequestedToolsTab('maps');
      setRequestedMapsQuery({ query, nonce: Date.now() });
      selectPortalView('tools');
    },
    [selectPortalView]
  );

  const handleNavigateFromHashUrl = useCallback(
    (url: string) => {
      const hashPart = url.includes('#') ? url.slice(url.indexOf('#')) : url;
      selectPortalView(hashToView(hashPart));
    },
    [selectPortalView]
  );

  const handleTogglePush = () => {
    if (pushState === 'subscribed') {
      void unsubscribe();
    } else {
      void subscribe();
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-16 md:pb-0">
        <Header
          strings={strings.nav}
          portalStrings={portalStrings}
          activeView={portalView}
          onSelectView={selectPortalView}
        />

        <UtilityRibbon
          locale={locale}
          onChangeLocale={setLocale}
          strings={strings.utility}
          pushState={pushState}
          pushBusy={pushBusy}
          onTogglePush={handleTogglePush}
        />

        <main className="flex-1">
          {portalView === 'cms' && (
            <CMSDashboard
              user={user}
              authReady={authReady}
              locale={locale}
              strings={strings.cms}
              inquiryStrings={strings.inquiry}
              guideStrings={strings.guides}
              newsStrings={strings.news}
              subscriberCount={subscriberCount}
              onRefreshPublic={loadPublicContent}
              onRefreshPushStats={refreshStats}
              onBackToPublic={() => selectPortalView('home')}
            />
          )}

          {portalView === 'home' && (
            <HeroSection
              strings={strings.hero}
              portalStrings={portalStrings}
              guidesStrings={strings.guides}
              newsStrings={strings.news}
              locale={locale}
              articles={articles}
              news={news}
              onNavigate={selectPortalView}
              onOpenGuide={handleOpenGuide}
              onOpenNews={handleOpenNews}
            />
          )}

          {portalView === 'guides' && (
            <GuidesSection
              articles={articles}
              locale={locale}
              strings={strings.guides}
              portalStrings={portalStrings}
              loading={loadingPublic}
              initialArticleId={pendingArticleId}
              onClearInitialArticle={() => setPendingArticleId(null)}
              onLocateHospital={handleLocateInMaps}
            />
          )}

          {portalView === 'tools' && (
            <CareToolsSection
              locale={locale}
              requestedTab={requestedToolsTab}
              requestedMapsQuery={requestedMapsQuery}
            />
          )}

          {portalView === 'news' && (
            <NewsSection
              news={news}
              announcements={announcements}
              locale={locale}
              strings={strings.news}
              initialNewsId={pendingNewsId}
              onClearInitialNews={() => setPendingNewsId(null)}
              onNavigateHash={handleNavigateFromHashUrl}
            />
          )}

          {portalView === 'inquiry' && (
            <PatientInquirySection
              locale={locale}
              strings={strings.inquiry}
              portalStrings={portalStrings}
              onLocateOffice={() =>
                handleLocateInMaps('Via Laietana 57 Barcelona Associacio Catalana Hemofilia')
              }
            />
          )}
        </main>

        <footer className="bg-white border-t border-slate-200 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-display text-base font-bold text-slate-900">
                {strings.footer.entity}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{strings.footer.foundation}</p>
            </div>

            <nav aria-label={portalStrings.footerNavTitle} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <button type="button" onClick={() => selectPortalView('home')} className="hover:text-teal-700 transition-colors">
                {strings.nav.home}
              </button>
              <button type="button" onClick={() => selectPortalView('guides')} className="hover:text-teal-700 transition-colors">
                {portalStrings.navGuides}
              </button>
              <button type="button" onClick={() => selectPortalView('tools')} className="hover:text-teal-700 transition-colors">
                {portalStrings.navTools}
              </button>
              <button type="button" onClick={() => selectPortalView('news')} className="hover:text-teal-700 transition-colors">
                {strings.nav.news}
              </button>
              <button type="button" onClick={() => selectPortalView('inquiry')} className="hover:text-teal-700 transition-colors">
                {strings.nav.inquiry}
              </button>
              <button type="button" onClick={() => selectPortalView('cms')} className="hover:text-teal-700 transition-colors">
                {strings.nav.cms}
              </button>
            </nav>

            <div className="text-xs text-slate-500 lg:text-right space-y-1">
              <p>{strings.footer.rights}</p>
              <p className="text-slate-400">{strings.footer.sourceNote}</p>
            </div>
          </div>
        </footer>

        <MobileTabBar
          strings={strings.nav}
          portalStrings={portalStrings}
          activeView={portalView}
          onSelectView={selectPortalView}
        />

        <OfflineIndicator label={strings.utility.offlineBadge} />
      </div>
    </ErrorBoundary>
  );
}
