import React, { useCallback, useEffect, useState } from 'react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  AlertTriangle,
  Bell,
  BookOpen,
  Check,
  Database,
  Edit3,
  Inbox,
  Loader2,
  LogIn,
  LogOut,
  Newspaper,
  Plus,
  Send,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, googleProvider } from '../firebase';
import { TOOLS_TRANSLATIONS } from '../i18n/toolsTranslations';
import { UIStrings } from '../i18n/translations';
import {
  deleteArticle,
  deleteNewsItem,
  fetchAllArticlesAdmin,
  fetchAllNewsAdmin,
  fetchInquiriesAdmin,
  fetchPushAnnouncements,
  recordPushAnnouncement,
  saveArticle,
  saveNewsItem,
  seedInitialContentToFirestore,
  updateInquiryStatus,
} from '../services/firestoreService';
import {
  Article,
  ArticleCategory,
  ImageKey,
  InquiryStatus,
  LocaleCode,
  NewsCategory,
  NewsItem,
  PatientInquiry,
  PushAnnouncement,
  SUPPORTED_LOCALES,
  TriageDecisionResult,
} from '../types/cms';

interface Props {
  user: User | null;
  authReady: boolean;
  locale: LocaleCode;
  strings: UIStrings['cms'];
  inquiryStrings: UIStrings['inquiry'];
  guideStrings: UIStrings['guides'];
  newsStrings: UIStrings['news'];
  subscriberCount: number;
  onRefreshPublic: () => Promise<void>;
  onRefreshPushStats: () => Promise<void>;
  onBackToPublic: () => void;
}

type CMSTab = 'articles' | 'news' | 'inquiries' | 'push';

const IMAGE_KEYS: ImageKey[] = [
  'hero_care',
  'genetics_lab',
  'family_camp',
  'physiotherapy',
  'symposium',
];

function createEmptyArticle(): Article {
  const emptyLoc = { title: '', summary: '', body: '' };
  return {
    id: `guide-${Date.now()}`,
    slug: `guia-${Date.now()}`,
    category: 'disease',
    order: 10,
    published: true,
    imageKey: 'genetics_lab',
    readTimeMin: 4,
    authorId: auth.currentUser?.uid || '',
    translations: {
      ca: { ...emptyLoc },
      es: { ...emptyLoc },
      en: { ...emptyLoc },
      fr: { ...emptyLoc },
      de: { ...emptyLoc },
    },
  };
}

function createEmptyNews(): NewsItem {
  const emptyLoc = { title: '', excerpt: '', body: '' };
  return {
    id: `news-${Date.now()}`,
    category: 'event',
    featured: false,
    published: true,
    publishedDate: new Date().toISOString().slice(0, 10),
    imageKey: 'symposium',
    authorId: auth.currentUser?.uid || '',
    translations: {
      ca: { ...emptyLoc },
      es: { ...emptyLoc },
      en: { ...emptyLoc },
      fr: { ...emptyLoc },
      de: { ...emptyLoc },
    },
  };
}

export const CMSDashboard: React.FC<Props> = ({
  user,
  authReady,
  locale,
  strings,
  inquiryStrings,
  guideStrings,
  newsStrings,
  subscriberCount,
  onRefreshPublic,
  onRefreshPushStats,
  onBackToPublic,
}) => {
  const isAdmin = Boolean(
    user && user.email === BOOTSTRAPPED_ADMIN_EMAIL && user.emailVerified
  );

  const [tab, setTab] = useState<CMSTab>('articles');
  const [articles, setArticles] = useState<Article[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [inquiries, setInquiries] = useState<PatientInquiry[]>([]);
  const [announcements, setAnnouncements] = useState<PushAnnouncement[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [articleLangTab, setArticleLangTab] = useState<LocaleCode>('ca');
  const [savingArticle, setSavingArticle] = useState(false);

  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [isNewNews, setIsNewNews] = useState(false);
  const [newsLangTab, setNewsLangTab] = useState<LocaleCode>('ca');
  const [savingNews, setSavingNews] = useState(false);
  const [pushOnPublish, setPushOnPublish] = useState(false);

  const [inquiryEdits, setInquiryEdits] = useState<
    Record<string, { status: InquiryStatus; adminNotes: string }>
  >({});

  const [pushTarget, setPushTarget] = useState<'all' | LocaleCode>('all');
  const [pushTitle, setPushTitle] = useState('');
  const [pushBody, setPushBody] = useState('');
  const [pushUrl, setPushUrl] = useState('/#novetats');
  const [sendingPush, setSendingPush] = useState(false);

  const [triageByInquiry, setTriageByInquiry] = useState<Record<string, TriageDecisionResult>>({});
  const [triageBusyId, setTriageBusyId] = useState<string | null>(null);
  const [triageErrorById, setTriageErrorById] = useState<Record<string, string>>({});

  const triageStrings = TOOLS_TRANSLATIONS[locale].triage;

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const [artList, newsList, inqList, annList] = await Promise.all([
        fetchAllArticlesAdmin(),
        fetchAllNewsAdmin(),
        fetchInquiriesAdmin(),
        fetchPushAnnouncements(),
      ]);
      setArticles(artList);
      setNews(newsList);
      setInquiries(inqList);
      setAnnouncements(annList);
      const editMap: Record<string, { status: InquiryStatus; adminNotes: string }> = {};
      for (const item of inqList) {
        editMap[item.id] = { status: item.status, adminNotes: item.adminNotes || '' };
      }
      setInquiryEdits(editMap);
    } catch (err) {
      console.error('Error loading CMS data:', err);
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Sign-in failed:', err);
    }
  };

  const handleSeedContent = async () => {
    setSeeding(true);
    setFeedback(null);
    try {
      await seedInitialContentToFirestore();
      await loadAdminData();
      await onRefreshPublic();
      setFeedback(strings.seedDone);
    } catch (err) {
      console.error('Seed failed:', err);
    } finally {
      setSeeding(false);
    }
  };

  const dispatchPush = async (
    title: string,
    body: string,
    targetLanguage: 'all' | LocaleCode,
    url: string
  ) => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;
    const token = await currentUser.getIdToken();
    const resp = await fetch('/api/push/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, body, targetLanguage, url }),
    });
    let sentCount = 0;
    if (resp.ok) {
      const result = (await resp.json()) as { sent?: number };
      sentCount = result.sent ?? 0;
    }
    await recordPushAnnouncement({
      targetLanguage,
      title,
      body,
      url,
      sentCount,
    });
    await onRefreshPushStats();
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    setSavingArticle(true);
    try {
      await saveArticle(editingArticle, isNewArticle);
      setEditingArticle(null);
      await loadAdminData();
      await onRefreshPublic();
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    await deleteArticle(id);
    await loadAdminData();
    await onRefreshPublic();
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNews) return;
    setSavingNews(true);
    try {
      await saveNewsItem(editingNews, isNewNews);
      if (pushOnPublish && editingNews.published) {
        const ca = editingNews.translations.ca;
        await dispatchPush(
          ca.title || 'Novetat a Hemofília.cat',
          ca.excerpt || 'Nova publicació disponible al portal.',
          'all',
          '/#novetats'
        );
      }
      setEditingNews(null);
      setPushOnPublish(false);
      await loadAdminData();
      await onRefreshPublic();
    } finally {
      setSavingNews(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    await deleteNewsItem(id);
    await loadAdminData();
    await onRefreshPublic();
  };

  const handleSaveInquiry = async (id: string) => {
    const draft = inquiryEdits[id];
    if (!draft) return;
    await updateInquiryStatus(id, draft.status, draft.adminNotes);
    await loadAdminData();
  };

  const handleAnalyzeInquiryTriage = async (inq: PatientInquiry) => {
    setTriageBusyId(inq.id);
    setTriageErrorById((prev) => {
      const next = { ...prev };
      delete next[inq.id];
      return next;
    });
    try {
      const resp = await fetch('/api/decisions/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: inq.message,
          selectedTopic: inq.topic,
          preferredLanguage: inq.language,
        }),
      });
      const data = (await resp.json()) as TriageDecisionResult & { error?: string };
      if (!resp.ok || !data.urgentClinical) {
        throw new Error(data.error || 'Triage evaluation failed.');
      }
      setTriageByInquiry((prev) => ({ ...prev, [inq.id]: data }));
    } catch (err: unknown) {
      setTriageErrorById((prev) => ({
        ...prev,
        [inq.id]: err instanceof Error ? err.message : 'Triage error.',
      }));
    } finally {
      setTriageBusyId(null);
    }
  };

  const handleSendPushForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pushTitle.trim().length < 2 || pushBody.trim().length < 4) return;
    setSendingPush(true);
    setFeedback(null);
    try {
      await dispatchPush(pushTitle, pushBody, pushTarget, pushUrl);
      setPushTitle('');
      setPushBody('');
      setFeedback(strings.pushSuccess);
      await loadAdminData();
      await onRefreshPublic();
    } finally {
      setSendingPush(false);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-[#57534E]">
        Carregant sessió...
      </div>
    );
  }

  if (!user) {
    return (
      <section className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white border border-[#E5DFD3] rounded-xl p-8 text-center">
          <p className="text-xs font-medium tracking-wider text-[#9A3412]">{strings.kicker}</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">{strings.title}</h1>
          <p className="mt-3 text-sm text-[#57534E] leading-relaxed">{strings.signInPrompt}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => void handleSignIn()}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#9A3412] text-white text-sm font-medium hover:bg-[#7C2D12] transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{strings.signInButton}</span>
            </button>
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
            >
              {strings.backToPublic}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white border border-[#E5DFD3] rounded-xl p-8 text-center">
          <p className="text-sm font-medium text-[#DC2626]">{strings.notAdminNotice}</p>
          <p className="mt-2 text-xs text-[#57534E] font-mono">{user.email}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => void signOut(auth)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#D6CEBE] text-sm font-medium text-[#1C1917]"
            >
              <LogOut className="w-4 h-4" />
              <span>{strings.signOutButton}</span>
            </button>
            <button
              type="button"
              onClick={onBackToPublic}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#1C1917] text-white text-sm font-medium"
            >
              {strings.backToPublic}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD3]">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#9A3412]">{strings.kicker}</p>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            {strings.title}
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">{strings.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={seeding}
            onClick={() => void handleSeedContent()}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] transition-colors"
          >
            <Database className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
            <span>{seeding ? strings.seeding : strings.seedButton}</span>
          </button>

          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{strings.signOutButton}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-4 px-4 py-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-medium text-[#065F46] flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-1 p-1 bg-[#EFE9DD] rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setTab('articles')}
          className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-md transition-colors ${
            tab === 'articles' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{strings.tabs.articles}</span>
          <span className="font-mono tabular-nums text-[#78716C]">({articles.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('news')}
          className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-md transition-colors ${
            tab === 'news' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          <Newspaper className="w-3.5 h-3.5" />
          <span>{strings.tabs.news}</span>
          <span className="font-mono tabular-nums text-[#78716C]">({news.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('inquiries')}
          className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-md transition-colors ${
            tab === 'inquiries' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          <Inbox className="w-3.5 h-3.5" />
          <span>{strings.tabs.inquiries}</span>
          <span className="font-mono tabular-nums text-[#78716C]">({inquiries.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('push')}
          className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-md transition-colors ${
            tab === 'push' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>{strings.tabs.push}</span>
        </button>
      </div>

      {loadingData ? (
        <div className="mt-8 h-48 rounded-xl border border-[#E5DFD3] bg-white animate-pulse" />
      ) : null}

      {!loadingData && tab === 'articles' && (
        <div className="mt-8">
          {editingArticle ? (
            <form
              onSubmit={(e) => void handleSaveArticle(e)}
              className="bg-white border border-[#E5DFD3] rounded-xl p-6 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.slug}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingArticle.slug}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, slug: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.category}
                  </label>
                  <select
                    value={editingArticle.category}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        category: e.target.value as ArticleCategory,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                  >
                    {(['disease', 'carriers', 'treatment', 'services'] as ArticleCategory[]).map(
                      (c) => (
                        <option key={c} value={c}>
                          {guideStrings.categories[c]}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.imageLabel}
                  </label>
                  <select
                    value={editingArticle.imageKey}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        imageKey: e.target.value as ImageKey,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                  >
                    {IMAGE_KEYS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.order}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={999}
                      value={editingArticle.order}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          order: Number(e.target.value),
                        })
                      }
                      className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-mono tabular-nums"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingArticle.published}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, published: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#9A3412]"
                    />
                    <span className="text-xs font-medium">{strings.published}</span>
                  </label>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 p-1 bg-[#EFE9DD] rounded-lg w-fit">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setArticleLangTab(loc.code)}
                      className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md ${
                        articleLangTab === loc.code
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {loc.label} · {loc.nativeName}
                    </button>
                  ))}
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.titleLabel} ({articleLangTab.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={editingArticle.translations[articleLangTab].title}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          translations: {
                            ...editingArticle.translations,
                            [articleLangTab]: {
                              ...editingArticle.translations[articleLangTab],
                              title: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full min-h-[42px] px-3.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.summaryLabel} ({articleLangTab.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      maxLength={400}
                      value={editingArticle.translations[articleLangTab].summary}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          translations: {
                            ...editingArticle.translations,
                            [articleLangTab]: {
                              ...editingArticle.translations[articleLangTab],
                              summary: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.bodyLabel} ({articleLangTab.toUpperCase()})
                    </label>
                    <textarea
                      rows={7}
                      maxLength={15000}
                      value={editingArticle.translations[articleLangTab].body}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          translations: {
                            ...editingArticle.translations,
                            [articleLangTab]: {
                              ...editingArticle.translations[articleLangTab],
                              body: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={savingArticle}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#9A3412] text-white text-sm font-medium hover:bg-[#7C2D12]"
                >
                  {savingArticle ? strings.saving : strings.save}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-white text-sm font-medium text-[#1C1917]"
                >
                  {strings.cancel}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setEditingArticle(createEmptyArticle());
                    setIsNewArticle(true);
                  }}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#9A3412] text-white text-xs font-medium hover:bg-[#7C2D12]"
                >
                  <Plus className="w-4 h-4" />
                  <span>{strings.newArticle}</span>
                </button>
              </div>

              <div className="bg-white border border-[#E5DFD3] rounded-xl divide-y divide-[#E5DFD3]">
                {articles.length === 0 ? (
                  <p className="p-6 text-sm text-[#57534E]">
                    Firestore encara no té guies importades. Prem «{strings.seedButton}» a dalt per començar.
                  </p>
                ) : (
                  articles.map((art) => (
                    <div
                      key={art.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-mono tabular-nums">#{art.order}</span>
                          <span>·</span>
                          <span>{guideStrings.categories[art.category]}</span>
                          <span>·</span>
                          <span
                            className={
                              art.published ? 'text-[#16A34A] font-medium' : 'text-[#D97706]'
                            }
                          >
                            {art.published ? strings.published : strings.draft}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
                          {art.translations[locale]?.title || art.translations.ca.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingArticle(art);
                            setIsNewArticle(false);
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{strings.edit}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteArticle(art.id)}
                          className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-[#E5DFD3] text-[#DC2626] hover:bg-[#FEF2F2]"
                          aria-label={strings.delete}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {!loadingData && tab === 'news' && (
        <div className="mt-8">
          {editingNews ? (
            <form
              onSubmit={(e) => void handleSaveNews(e)}
              className="bg-white border border-[#E5DFD3] rounded-xl p-6 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.category}
                  </label>
                  <select
                    value={editingNews.category}
                    onChange={(e) =>
                      setEditingNews({
                        ...editingNews,
                        category: e.target.value as NewsCategory,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                  >
                    {(['event', 'grants', 'community', 'research'] as NewsCategory[]).map((c) => (
                      <option key={c} value={c}>
                        {newsStrings.categories[c]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.publishedDate}
                  </label>
                  <input
                    type="date"
                    value={editingNews.publishedDate}
                    onChange={(e) =>
                      setEditingNews({ ...editingNews, publishedDate: e.target.value })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C1917] mb-1">
                    {strings.imageLabel}
                  </label>
                  <select
                    value={editingNews.imageKey}
                    onChange={(e) =>
                      setEditingNews({
                        ...editingNews,
                        imageKey: e.target.value as ImageKey,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                  >
                    {IMAGE_KEYS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end gap-4">
                  <label className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNews.featured}
                      onChange={(e) =>
                        setEditingNews({ ...editingNews, featured: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#9A3412]"
                    />
                    <span className="text-xs font-medium">{strings.featured}</span>
                  </label>
                  <label className="inline-flex items-center gap-2 min-h-[40px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingNews.published}
                      onChange={(e) =>
                        setEditingNews({ ...editingNews, published: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#9A3412]"
                    />
                    <span className="text-xs font-medium">{strings.published}</span>
                  </label>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 p-1 bg-[#EFE9DD] rounded-lg w-fit">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc.code}
                      type="button"
                      onClick={() => setNewsLangTab(loc.code)}
                      className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md ${
                        newsLangTab === loc.code
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {loc.label} · {loc.nativeName}
                    </button>
                  ))}
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.titleLabel} ({newsLangTab.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={editingNews.translations[newsLangTab].title}
                      onChange={(e) =>
                        setEditingNews({
                          ...editingNews,
                          translations: {
                            ...editingNews.translations,
                            [newsLangTab]: {
                              ...editingNews.translations[newsLangTab],
                              title: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full min-h-[42px] px-3.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.excerptLabel} ({newsLangTab.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      maxLength={400}
                      value={editingNews.translations[newsLangTab].excerpt}
                      onChange={(e) =>
                        setEditingNews({
                          ...editingNews,
                          translations: {
                            ...editingNews.translations,
                            [newsLangTab]: {
                              ...editingNews.translations[newsLangTab],
                              excerpt: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {strings.bodyLabel} ({newsLangTab.toUpperCase()})
                    </label>
                    <textarea
                      rows={6}
                      maxLength={15000}
                      value={editingNews.translations[newsLangTab].body}
                      onChange={(e) =>
                        setEditingNews({
                          ...editingNews,
                          translations: {
                            ...editingNews.translations,
                            [newsLangTab]: {
                              ...editingNews.translations[newsLangTab],
                              body: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pushOnPublish}
                  onChange={(e) => setPushOnPublish(e.target.checked)}
                  className="w-4 h-4 accent-[#1E3A8A]"
                />
                <span className="text-xs font-medium text-[#1C1917]">
                  {strings.sendPushOnPublish}
                </span>
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={savingNews}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#9A3412] text-white text-sm font-medium hover:bg-[#7C2D12]"
                >
                  {savingNews ? strings.saving : strings.save}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingNews(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D6CEBE] bg-white text-sm font-medium text-[#1C1917]"
                >
                  {strings.cancel}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setEditingNews(createEmptyNews());
                    setIsNewNews(true);
                  }}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#9A3412] text-white text-xs font-medium hover:bg-[#7C2D12]"
                >
                  <Plus className="w-4 h-4" />
                  <span>{strings.newNews}</span>
                </button>
              </div>

              <div className="bg-white border border-[#E5DFD3] rounded-xl divide-y divide-[#E5DFD3]">
                {news.length === 0 ? (
                  <p className="p-6 text-sm text-[#57534E]">
                    Firestore encara no té novetats importades. Prem «{strings.seedButton}» a dalt per començar.
                  </p>
                ) : (
                  news.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#57534E]">
                          <time className="font-mono tabular-nums">{item.publishedDate}</time>
                          <span>·</span>
                          <span>{newsStrings.categories[item.category]}</span>
                          <span>·</span>
                          <span
                            className={
                              item.published ? 'text-[#16A34A] font-medium' : 'text-[#D97706]'
                            }
                          >
                            {item.published ? strings.published : strings.draft}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
                          {item.translations[locale]?.title || item.translations.ca.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNews(item);
                            setIsNewNews(false);
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{strings.edit}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteNews(item.id)}
                          className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-[#E5DFD3] text-[#DC2626] hover:bg-[#FEF2F2]"
                          aria-label={strings.delete}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {!loadingData && tab === 'inquiries' && (
        <div className="mt-8 bg-white border border-[#E5DFD3] rounded-xl divide-y divide-[#E5DFD3]">
          {inquiries.length === 0 ? (
            <p className="p-8 text-sm text-[#57534E]">{strings.inquiriesEmpty}</p>
          ) : (
            inquiries.map((inq) => {
              const draft = inquiryEdits[inq.id] || {
                status: inq.status,
                adminNotes: inq.adminNotes || '',
              };
              return (
                <div key={inq.id} className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-[#1C1917]">{inq.fullName}</p>
                      <p className="text-xs text-[#57534E] font-mono">
                        {inq.email}
                        {inq.phone ? ` · ${inq.phone}` : ''} · {inq.language.toUpperCase()}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-medium text-[#9A3412]">
                        {inquiryStrings.topics[inq.topic]}
                      </span>
                      <button
                        type="button"
                        disabled={triageBusyId === inq.id}
                        onClick={() => void handleAnalyzeInquiryTriage(inq)}
                        className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] disabled:opacity-50"
                      >
                        {triageBusyId === inq.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9A3412]" />
                        ) : (
                          <SlidersHorizontal className="w-3.5 h-3.5 text-[#9A3412]" />
                        )}
                        <span>
                          {triageBusyId === inq.id
                            ? triageStrings.analyzing
                            : triageStrings.analyzeButton}
                        </span>
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-[#292524] leading-relaxed bg-[#FBF9F5] border border-[#E5DFD3] rounded-lg p-4 whitespace-pre-line">
                    {inq.message}
                  </p>

                  {triageErrorById[inq.id] && (
                    <p role="alert" className="text-xs font-medium text-[#DC2626]">
                      {triageErrorById[inq.id]}
                    </p>
                  )}

                  {triageByInquiry[inq.id] && (
                    <div className="rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-2.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#1C1917]">
                          {triageStrings.heading}
                        </span>
                        <span className="font-mono text-[#57534E] tabular-nums">
                          {triageStrings.priorityScoreLabel}:{' '}
                          {triageByInquiry[inq.id].priorityRubric.score.toFixed(2)} ·{' '}
                          {triageStrings.urgentProbLabel}:{' '}
                          {Math.round(triageByInquiry[inq.id].urgentClinical.probability * 100)}%
                        </span>
                      </div>
                      {triageByInquiry[inq.id].urgentClinical.flagged && (
                        <div className="flex items-center gap-2 text-[#991B1B] font-medium">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{triageStrings.urgentAlertTitle}</span>
                        </div>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[#57534E]">
                        <span>
                          {triageStrings.recommendedTopicLabel}:{' '}
                          <strong className="text-[#1C1917]">
                            {triageByInquiry[inq.id].recommendedTopic.choice}
                          </strong>{' '}
                          ({Math.round(triageByInquiry[inq.id].recommendedTopic.confidence * 100)}%)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const res = triageByInquiry[inq.id];
                            const summary = `[Triage: score ${res.priorityRubric.score.toFixed(
                              2
                            )}/3, topic=${res.recommendedTopic.choice}, urgent=${Math.round(
                              res.urgentClinical.probability * 100
                            )}%]`;
                            const merged = draft.adminNotes
                              ? `${draft.adminNotes} ${summary}`.slice(0, 1000)
                              : summary;
                            setInquiryEdits({
                              ...inquiryEdits,
                              [inq.id]: { ...draft, adminNotes: merged },
                            });
                          }}
                          className="text-[#9A3412] font-medium underline underline-offset-2"
                        >
                          {triageStrings.applyToNotesButton}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                    <div className="md:col-span-3">
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {strings.statusLabel}
                      </label>
                      <select
                        value={draft.status}
                        onChange={(e) =>
                          setInquiryEdits({
                            ...inquiryEdits,
                            [inq.id]: {
                              ...draft,
                              status: e.target.value as InquiryStatus,
                            },
                          })
                        }
                        className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                      >
                        {(['new', 'in_review', 'answered'] as InquiryStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {strings.statuses[st]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-6">
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {strings.adminNotesLabel}
                      </label>
                      <input
                        type="text"
                        maxLength={1000}
                        value={draft.adminNotes}
                        onChange={(e) =>
                          setInquiryEdits({
                            ...inquiryEdits,
                            [inq.id]: {
                              ...draft,
                              adminNotes: e.target.value,
                            },
                          })
                        }
                        className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <button
                        type="button"
                        onClick={() => void handleSaveInquiry(inq.id)}
                        className="w-full min-h-[40px] px-4 py-2 rounded-lg bg-[#1C1917] text-white text-xs font-medium hover:bg-[#292524]"
                      >
                        {strings.updateInquiry}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {!loadingData && tab === 'push' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={(e) => void handleSendPushForm(e)}
            className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E5DFD3]">
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                {strings.tabs.push}
              </h2>
              <span className="font-mono text-xs text-[#1E3A8A] tabular-nums">
                {strings.pushSubscribersCount}: {subscriberCount}
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917] mb-1">
                {strings.pushTargetLabel}
              </label>
              <select
                value={pushTarget}
                onChange={(e) => setPushTarget(e.target.value as 'all' | LocaleCode)}
                className="w-full min-h-[42px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
              >
                <option value="all">{strings.pushAllLanguages}</option>
                {SUPPORTED_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917] mb-1">
                {strings.pushTitleLabel} *
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={pushTitle}
                onChange={(e) => setPushTitle(e.target.value)}
                className="w-full min-h-[42px] px-3.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917] mb-1">
                {strings.pushBodyLabel} *
              </label>
              <textarea
                rows={3}
                required
                maxLength={500}
                value={pushBody}
                onChange={(e) => setPushBody(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1C1917] mb-1">
                {strings.pushUrlLabel}
              </label>
              <input
                type="text"
                maxLength={200}
                value={pushUrl}
                onChange={(e) => setPushUrl(e.target.value)}
                className="w-full min-h-[40px] px-3 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={sendingPush}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white text-sm font-medium hover:bg-[#1E40AF]"
            >
              <Send className="w-4 h-4" />
              <span>{sendingPush ? strings.pushSending : strings.pushSendButton}</span>
            </button>
          </form>

          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] rounded-xl p-6">
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] pb-3 border-b border-[#E5DFD3]">
              {strings.pushHistoryTitle}
            </h3>
            {announcements.length === 0 ? (
              <p className="mt-4 text-sm text-[#57534E]">—</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E5DFD3]">
                {announcements.map((a) => (
                  <li key={a.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs font-mono text-[#78716C]">
                      <span>{a.targetLanguage.toUpperCase()}</span>
                      <span className="tabular-nums">{a.sentCount} env.</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1C1917]">{a.title}</p>
                    <p className="mt-0.5 text-xs text-[#57534E]">{a.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
