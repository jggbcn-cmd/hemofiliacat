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
import { CareToolsSection } from './components/CareToolsSection';
import { MobileTabBar } from './components/MobileTabBar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SEED_ARTICLES, SEED_NEWS } from './data/seedContent';
import { auth } from './firebase';
import { usePushNotifications } from './hooks/usePushNotifications';
import { UI_TRANSLATIONS } from './i18n/translations';
import {
  fetchPublishedArticles,
  fetchPublishedNews,
  fetchPushAnnouncements,
} from './services/firestoreService';
import { Article, LocaleCode, NewsItem, PushAnnouncement } from './types/cms';

const STORAGE_LANG_KEY = 'hemofilia_cat_lang';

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
  const [viewMode, setViewMode] = useState<'public' | 'cms'>('public');
  const [activeSection, setActiveSection] = useState<string>('inici');

  const [articles, setArticles] = useState<Article[]>(SEED_ARTICLES);
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS);
  const [announcements, setAnnouncements] = useState<PushAnnouncement[]>([]);
  const [loadingPublic, setLoadingPublic] = useState<boolean>(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);

  const strings = UI_TRANSLATIONS[locale];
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

  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTogglePush = () => {
    if (pushState === 'subscribed') {
      void unsubscribe();
    } else {
      void subscribe();
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917] pb-16 md:pb-0">
        <Header
          strings={strings.nav}
          viewMode={viewMode}
          onToggleView={setViewMode}
          onNavigateSection={navigateToSection}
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
          {viewMode === 'cms' ? (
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
              onBackToPublic={() => setViewMode('public')}
            />
          ) : (
            <>
              <HeroSection strings={strings.hero} onNavigate={navigateToSection} />
              <GuidesSection
                articles={articles}
                locale={locale}
                strings={strings.guides}
                loading={loadingPublic}
              />
              <CareToolsSection locale={locale} />
              <NewsSection
                news={news}
                announcements={announcements}
                locale={locale}
                strings={strings.news}
              />
              <PatientInquirySection locale={locale} strings={strings.inquiry} />
            </>
          )}
        </main>

        <footer className="bg-[#F3EFE7] border-t border-[#E5DFD3] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-serif text-base font-semibold text-[#1C1917]">
                {strings.footer.entity}
              </p>
              <p className="text-xs text-[#57534E] mt-0.5">{strings.footer.foundation}</p>
            </div>
            <div className="text-xs text-[#57534E] md:text-right space-y-1">
              <p>{strings.footer.rights}</p>
              <p className="text-[#78716C]">{strings.footer.sourceNote}</p>
            </div>
          </div>
        </footer>

        <MobileTabBar
          strings={strings.nav}
          viewMode={viewMode}
          activeSection={activeSection}
          onSelectPublicSection={(id) => {
            if (viewMode !== 'public') {
              setViewMode('public');
              setTimeout(() => navigateToSection(id), 60);
            } else {
              navigateToSection(id);
            }
          }}
          onOpenCMS={() => setViewMode('cms')}
        />

        <OfflineIndicator label={strings.utility.offlineBadge} />
      </div>
    </ErrorBoundary>
  );
}
