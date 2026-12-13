import { useEffect, useState } from 'react';
import { ArticleView } from './components/ArticleView';
import { EditorialPage } from './components/EditorialPage';
import { Footer } from './components/Footer';
import { FrontPage } from './components/FrontPage';
import type { ActiveRoute } from './components/Header';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { TipModal } from './components/TipModal';
import { ARTICLES, INITIAL_COMMENTS, LEAD_ARTICLE_ID } from './data/articles';
import type { ArticleImage, NewsroomTip, ReaderComment } from './types/news';
import type { CategoryFilter } from './utils/newsLogic';
import { prependComment, toggleBookmarkId } from './utils/newsLogic';

const STORAGE_BOOKMARKS_KEY = 'kochchg_bookmarks_v1';
const STORAGE_COMMENTS_KEY = 'kochchg_comments_v1';
const STORAGE_TIPS_KEY = 'kochchg_tips_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): { route: ActiveRoute; articleId: string } {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/article/')) {
    const slug = hash.slice('#/article/'.length);
    const match = ARTICLES.find((a) => a.slug === slug || a.id === slug);
    if (match) {
      return { route: 'article', articleId: match.id };
    }
  }
  if (hash === '#/investigations') {
    return { route: 'investigations', articleId: LEAD_ARTICLE_ID };
  }
  if (hash === '#/chronicle') {
    return { route: 'chronicle', articleId: LEAD_ARTICLE_ID };
  }
  if (hash === '#/editorial') {
    return { route: 'editorial', articleId: LEAD_ARTICLE_ID };
  }
  return { route: 'front', articleId: LEAD_ARTICLE_ID };
}

export default function App() {
  const initialHashState = parseHashRoute();
  const [route, setRoute] = useState<ActiveRoute>(initialHashState.route);
  const [activeArticleId, setActiveArticleId] = useState<string>(
    initialHashState.articleId
  );
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>(() =>
    initialHashState.route === 'investigations' ? 'Розслідування' : 'Усі'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_BOOKMARKS_KEY, [])
  );
  const [comments, setComments] = useState<ReaderComment[]>(() =>
    readStoredJson<ReaderComment[]>(STORAGE_COMMENTS_KEY, INITIAL_COMMENTS)
  );
  const [submittedTips, setSubmittedTips] = useState<NewsroomTip[]>(() =>
    readStoredJson<NewsroomTip[]>(STORAGE_TIPS_KEY, [])
  );

  const [tipModalOpen, setTipModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<ArticleImage | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setActiveArticleId(parsed.articleId);
      if (parsed.route === 'investigations') {
        setActiveFilter('Розслідування');
      } else if (parsed.route === 'front' || parsed.route === 'chronicle') {
        setActiveFilter('Усі');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_BOOKMARKS_KEY,
        JSON.stringify(bookmarkedIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_COMMENTS_KEY,
        JSON.stringify(comments)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_TIPS_KEY,
        JSON.stringify(submittedTips)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [submittedTips]);

  const handleNavigate = (target: Exclude<ActiveRoute, 'article'>) => {
    const nextHash =
      target === 'front' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(target);
    if (target === 'investigations') {
      setActiveFilter('Розслідування');
    } else if (target === 'front' || target === 'chronicle') {
      setActiveFilter('Усі');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenArticle = (articleId: string) => {
    const targetArticle = ARTICLES.find((a) => a.id === articleId);
    const slug = targetArticle ? targetArticle.slug : articleId;
    const nextHash = `#/article/${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setActiveArticleId(articleId);
    setRoute('article');
  };

  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) => toggleBookmarkId(prev, articleId));
  };

  const handleAddComment = (articleId: string, author: string, body: string) => {
    setComments((prev) =>
      prependComment(prev, articleId, author, body, 'Щойно')
    );
  };

  const handleSubmitTip = (tip: NewsroomTip) => {
    setSubmittedTips((prev) => [tip, ...prev]);
  };

  const currentArticle =
    ARTICLES.find((a) => a.id === activeArticleId) ?? ARTICLES[0];
  const relatedArticles = ARTICLES.filter(
    (a) => a.id !== currentArticle.id
  ).slice(0, 3);
  const articleComments = comments.filter(
    (c) => c.articleId === currentArticle.id
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#1c1917]">
      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        onOpenTipModal={() => setTipModalOpen(true)}
      />

      <main className="flex-1">
        {route === 'article' ? (
          <ArticleView
            article={currentArticle}
            relatedArticles={relatedArticles}
            comments={articleComments}
            isBookmarked={bookmarkedIds.includes(currentArticle.id)}
            onBack={() => handleNavigate('front')}
            onOpenArticle={handleOpenArticle}
            onToggleBookmark={handleToggleBookmark}
            onAddComment={handleAddComment}
            onInspectImage={setLightboxImage}
          />
        ) : route === 'editorial' ? (
          <EditorialPage
            articles={ARTICLES}
            bookmarkedIds={bookmarkedIds}
            submittedTips={submittedTips}
            onOpenArticle={handleOpenArticle}
            onToggleBookmark={handleToggleBookmark}
            onOpenTipModal={() => setTipModalOpen(true)}
          />
        ) : (
          <FrontPage
            articles={ARTICLES}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onOpenArticle={handleOpenArticle}
            sectionFocus={route}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenTipModal={() => setTipModalOpen(true)}
      />

      <TipModal
        open={tipModalOpen}
        onClose={() => setTipModalOpen(false)}
        onSubmitTip={handleSubmitTip}
      />

      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
