import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { SEED_ARTICLES, SEED_NEWS } from '../data/seedContent';
import {
  Article,
  InquiryStatus,
  InquiryTopic,
  LocaleCode,
  NewsItem,
  PatientInquiry,
  PushAnnouncement,
} from '../types/cms';

const LOCALES: LocaleCode[] = ['ca', 'es', 'en', 'fr', 'de'];

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || `id-${Date.now()}`;
}

function sanitizeSlug(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return cleaned.length >= 2 ? cleaned : `article-${Date.now()}`;
}

function normalizeArticleTranslations(
  translations: Article['translations']
): Article['translations'] {
  const result = {} as Article['translations'];
  const fallback = translations.ca || { title: 'Sense títol', summary: 'Resum', body: 'Contingut pendent.' };
  for (const loc of LOCALES) {
    const entry = translations[loc] || fallback;
    result[loc] = {
      title: (entry.title || fallback.title).trim().slice(0, 160) || 'Sense títol',
      summary: (entry.summary || fallback.summary).trim().slice(0, 400) || 'Resum informatiu',
      body: (entry.body || fallback.body).trim().slice(0, 15000) || 'Contingut informatiu.',
    };
  }
  return result;
}

function normalizeNewsTranslations(
  translations: NewsItem['translations']
): NewsItem['translations'] {
  const result = {} as NewsItem['translations'];
  const fallback = translations.ca || { title: 'Novetat', excerpt: 'Resum', body: 'Contingut complet.' };
  for (const loc of LOCALES) {
    const entry = translations[loc] || fallback;
    result[loc] = {
      title: (entry.title || fallback.title).trim().slice(0, 160) || 'Novetat',
      excerpt: (entry.excerpt || fallback.excerpt).trim().slice(0, 400) || 'Resum breu',
      body: (entry.body || fallback.body).trim().slice(0, 15000) || 'Contingut complet.',
    };
  }
  return result;
}

export async function fetchPublishedArticles(): Promise<Article[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as Article);
    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchAllArticlesAdmin(): Promise<Article[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as Article);
    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveArticle(article: Article, isNew: boolean): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = sanitizeId(article.id);
  const path = `articles/${id}`;

  try {
    const cleanTranslations = normalizeArticleTranslations(article.translations);
    const cleanSlug = sanitizeSlug(article.slug);
    const readTimeMin = Math.max(1, Math.min(60, Math.round(article.readTimeMin || 4)));
    const order = Math.max(0, Math.min(999, Math.round(article.order || 1)));

    if (isNew) {
      await setDoc(doc(db, 'articles', id), {
        id,
        slug: cleanSlug,
        category: article.category,
        order,
        published: Boolean(article.published),
        imageKey: (article.imageKey || 'genetics_lab').slice(0, 100),
        readTimeMin,
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        translations: cleanTranslations,
      });
    } else {
      await updateDoc(doc(db, 'articles', id), {
        slug: cleanSlug,
        category: article.category,
        order,
        published: Boolean(article.published),
        imageKey: (article.imageKey || 'genetics_lab').slice(0, 100),
        readTimeMin,
        updatedAt: serverTimestamp(),
        translations: cleanTranslations,
      });
    }
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteArticle(articleId: string): Promise<void> {
  const id = sanitizeId(articleId);
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function fetchPublishedNews(): Promise<NewsItem[]> {
  const path = 'news';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as NewsItem);
    return items.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchAllNewsAdmin(): Promise<NewsItem[]> {
  const path = 'news';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as NewsItem);
    return items.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveNewsItem(item: NewsItem, isNew: boolean): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = sanitizeId(item.id);
  const path = `news/${id}`;

  try {
    const cleanTranslations = normalizeNewsTranslations(item.translations);
    const dateMatch = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(item.publishedDate)
      ? item.publishedDate
      : new Date().toISOString().slice(0, 10);

    if (isNew) {
      await setDoc(doc(db, 'news', id), {
        id,
        category: item.category,
        featured: Boolean(item.featured),
        published: Boolean(item.published),
        publishedDate: dateMatch,
        imageKey: (item.imageKey || 'symposium').slice(0, 100),
        authorId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        translations: cleanTranslations,
      });
    } else {
      await updateDoc(doc(db, 'news', id), {
        category: item.category,
        featured: Boolean(item.featured),
        published: Boolean(item.published),
        publishedDate: dateMatch,
        imageKey: (item.imageKey || 'symposium').slice(0, 100),
        updatedAt: serverTimestamp(),
        translations: cleanTranslations,
      });
    }
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteNewsItem(newsId: string): Promise<void> {
  const id = sanitizeId(newsId);
  const path = `news/${id}`;
  try {
    await deleteDoc(doc(db, 'news', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function submitPatientInquiry(input: {
  fullName: string;
  email: string;
  phone: string;
  language: LocaleCode;
  topic: InquiryTopic;
  message: string;
  consentAccepted: boolean;
}): Promise<string> {
  const id = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `inquiries/${id}`;

  try {
    await setDoc(doc(db, 'inquiries', id), {
      id,
      fullName: input.fullName.trim().slice(0, 120),
      email: input.email.trim().slice(0, 160),
      phone: input.phone.trim().slice(0, 30),
      language: input.language,
      topic: input.topic,
      message: input.message.trim().slice(0, 3000),
      consentAccepted: true,
      status: 'new',
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchInquiriesAdmin(): Promise<PatientInquiry[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as PatientInquiry);
    return items.sort((a, b) => {
      const ta = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
      const tb = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
      return tb - ta;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
  adminNotes: string
): Promise<void> {
  const id = sanitizeId(inquiryId);
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status,
      adminNotes: adminNotes.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function fetchPushAnnouncements(): Promise<PushAnnouncement[]> {
  const path = 'push_announcements';
  try {
    const q = query(collection(db, path), limit(25));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => d.data() as PushAnnouncement);
    return items.sort((a, b) => {
      const ta = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
      const tb = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
      return tb - ta;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function recordPushAnnouncement(input: {
  targetLanguage: 'all' | LocaleCode;
  title: string;
  body: string;
  url: string;
  sentCount: number;
}): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = `push_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `push_announcements/${id}`;

  try {
    await setDoc(doc(db, 'push_announcements', id), {
      id,
      targetLanguage: input.targetLanguage,
      title: input.title.trim().slice(0, 120),
      body: input.body.trim().slice(0, 500),
      url: (input.url || '/#novetats').trim().slice(0, 200),
      sentCount: Math.max(0, input.sentCount),
      authorId: uid,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function seedInitialContentToFirestore(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');

  const batch = writeBatch(db);
  for (const article of SEED_ARTICLES) {
    batch.set(doc(db, 'articles', article.id), {
      id: article.id,
      slug: article.slug,
      category: article.category,
      order: article.order,
      published: article.published,
      imageKey: article.imageKey,
      readTimeMin: article.readTimeMin,
      authorId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      translations: article.translations,
    });
  }

  for (const newsItem of SEED_NEWS) {
    batch.set(doc(db, 'news', newsItem.id), {
      id: newsItem.id,
      category: newsItem.category,
      featured: newsItem.featured,
      published: newsItem.published,
      publishedDate: newsItem.publishedDate,
      imageKey: newsItem.imageKey,
      authorId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      translations: newsItem.translations,
    });
  }

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'articles|news');
  }
}
