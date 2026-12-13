import { ArrowLeft, Bookmark, Check, Share2, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ArticleImage, NewsArticle, ReaderComment } from '../types/news';
import {
  computeReadingProgress,
  filterTimelineEvents,
  validateCommentInput,
} from '../utils/newsLogic';
import type { TimelineFilter } from '../utils/newsLogic';
import { SafeImage } from './SafeImage';

interface ArticleViewProps {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
  comments: ReaderComment[];
  isBookmarked: boolean;
  onBack: () => void;
  onOpenArticle: (articleId: string) => void;
  onToggleBookmark: (articleId: string) => void;
  onAddComment: (articleId: string, author: string, body: string) => void;
  onInspectImage: (image: ArticleImage) => void;
}

export function ArticleView({
  article,
  relatedArticles,
  comments,
  isBookmarked,
  onBack,
  onOpenArticle,
  onToggleBookmark,
  onAddComment,
  onInspectImage,
}: ArticleViewProps) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('all');
  const [copiedLink, setCopiedLink] = useState(false);

  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [commentErrors, setCommentErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimelineFilter('all');
    setCopiedLink(false);
    setCommentErrors({});
  }, [article.id]);

  useEffect(() => {
    const handleScroll = () => {
      const progress = computeReadingProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setReadingProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/#/article/${article.slug}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Clipboard may be restricted in sandboxed frames; inline feedback still confirms action.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCommentInput(commentAuthor, commentBody);
    if (!validation.valid) {
      setCommentErrors(validation.errors);
      return;
    }

    onAddComment(article.id, commentAuthor, commentBody);
    setCommentAuthor('');
    setCommentBody('');
    setCommentErrors({});
  };

  const visibleTimeline = article.timeline
    ? filterTimelineEvents(article.timeline, timelineFilter)
    : [];

  return (
    <article className="pb-12">
      {/* Thin fixed reading progress indicator tucked beneath sticky header */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#991b1b] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${readingProgress / 100})` }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#57534e] hover:text-[#1c1917] cursor-pointer"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Повернутися на головну «КочЧГ»</span>
          </button>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl pb-8 border-b border-[#dfd9cd]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534e] tabular-nums mb-4">
            <span className="font-semibold text-[#991b1b] uppercase tracking-wider">
              {article.category}
            </span>
            {article.caseNumber && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Справа {article.caseNumber}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            {article.publishedTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{article.publishedTime}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{article.readMinutes} хв читання</span>
          </div>

          <h1 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#1c1917]">
            {article.headline}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-[#57534e] leading-relaxed">
            {article.deck}
          </p>

          <div className="mt-6 pt-5 border-t border-[#dfd9cd] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#1c1917]">
                {article.author}
              </p>
              <p className="text-xs text-[#78716c]">{article.authorRole}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleBookmark(article.id)}
                aria-pressed={isBookmarked}
                className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#1c1917] text-[#fbf9f5] border-[#1c1917]'
                    : 'bg-white text-[#1c1917] border-[#dfd9cd] hover:border-[#1c1917]'
                }`}
              >
                <Bookmark
                  size={14}
                  aria-hidden="true"
                  className={isBookmarked ? 'fill-[#fbf9f5]' : ''}
                />
                <span>{isBookmarked ? 'У збережених' : 'Зберегти матеріал'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold border border-[#dfd9cd] bg-white text-[#1c1917] hover:border-[#1c1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check size={14} aria-hidden="true" className="text-[#14532d]" />
                    <span>Посилання скопійовано</span>
                  </>
                ) : (
                  <>
                    <Share2 size={14} aria-hidden="true" />
                    <span>Поділитися</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Hero Visual Plate */}
        {article.heroImage && (
          <figure className="mt-8 pb-8 border-b border-[#dfd9cd]">
            <button
              type="button"
              onClick={() => onInspectImage(article.heroImage!)}
              aria-label={`Збільшити фотодоказ: ${article.heroImage.figureCode}`}
              className="group relative block w-full border border-[#dfd9cd] overflow-hidden cursor-pointer text-left"
            >
              <SafeImage
                src={article.heroImage.src}
                alt={article.heroImage.alt}
                aspectClassName="aspect-[16/9]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1c1917]/85 text-[#fbf9f5] text-xs font-medium">
                <ZoomIn size={14} aria-hidden="true" />
                <span>Збільшити кадр</span>
              </span>
            </button>
            <figcaption className="mt-3 font-serif italic text-xs sm:text-sm text-[#57534e]">
              {article.heroImage.figureCode} — {article.heroImage.caption}
            </figcaption>
          </figure>
        )}

        {/* Asymmetric 70/30 Reading Canvas + Margin Dossier */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Narrative Column */}
          <div className="lg:col-span-8">
            <div className="max-w-prose">
              <p className="text-[17px] leading-[1.8] text-[#1c1917] first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#991b1b]">
                {article.leadParagraph}
              </p>

              {article.sections.map((section) => (
                <section key={section.id} className="mt-10">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1917] leading-snug">
                    {section.heading}
                  </h2>

                  <div className="mt-4 space-y-5">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[16px] leading-[1.8] text-[#292524]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {section.pullQuote && (
                    <blockquote className="my-8 py-6 border-y border-[#dfd9cd] font-serif italic text-xl sm:text-2xl text-[#1c1917] leading-relaxed">
                      {section.pullQuote}
                    </blockquote>
                  )}

                  {section.image && (
                    <figure className="my-8">
                      <button
                        type="button"
                        onClick={() => onInspectImage(section.image!)}
                        aria-label={`Збільшити фотодоказ: ${section.image.figureCode}`}
                        className="group relative block w-full border border-[#dfd9cd] overflow-hidden cursor-pointer text-left"
                      >
                        <SafeImage
                          src={section.image.src}
                          alt={section.image.alt}
                          aspectClassName="aspect-[4/3]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1c1917]/85 text-[#fbf9f5] text-xs font-medium">
                          <ZoomIn size={14} aria-hidden="true" />
                          <span>Збільшити</span>
                        </span>
                      </button>
                      <figcaption className="mt-2.5 font-serif italic text-xs text-[#57534e] leading-relaxed">
                        {section.image.figureCode} — {section.image.caption}
                      </figcaption>
                    </figure>
                  )}
                </section>
              ))}
            </div>

            {/* Reader Comments Section */}
            <section
              aria-label="Обговорення читачів"
              className="mt-14 pt-10 border-t border-[#dfd9cd] max-w-prose"
            >
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
                  Обговорення читачів
                </h2>
                <span className="text-xs text-[#78716c] tabular-nums">
                  Коментарів: {comments.length}
                </span>
              </div>

              <form
                onSubmit={handleCommentSubmit}
                noValidate
                className="p-5 sm:p-6 bg-[#f3efe6] border border-[#dfd9cd] space-y-4"
              >
                <p className="text-sm font-semibold text-[#1c1917]">
                  Додати свідчення або коментар до матеріалу
                </p>

                <div>
                  <label
                    htmlFor="comment-author"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
                  >
                    Ім’я або нікнейм
                  </label>
                  <input
                    id="comment-author"
                    type="text"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    placeholder="Наприклад: Андрій М."
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
                  />
                  {commentErrors.author && (
                    <p className="mt-1 text-xs font-medium text-[#991b1b]">
                      {commentErrors.author}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="comment-body"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
                  >
                    Текст коментаря
                  </label>
                  <textarea
                    id="comment-body"
                    rows={3}
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder="Поділіться думками щодо цього матеріалу..."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
                  />
                  {commentErrors.body && (
                    <p className="mt-1 text-xs font-medium text-[#991b1b]">
                      {commentErrors.body}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[42px] text-xs font-semibold bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] transition-colors cursor-pointer"
                  >
                    Опублікувати коментар
                  </button>
                </div>
              </form>

              <div className="mt-8 divide-y divide-[#dfd9cd]">
                {comments.length === 0 ? (
                  <p className="py-6 text-sm text-[#78716c]">
                    Коментарів поки що немає. Станьте першим, хто залишить думку
                    під цим розслідуванням.
                  </p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="py-5">
                      <div className="flex items-center justify-between gap-4 text-xs text-[#78716c]">
                        <span className="font-semibold text-[#1c1917]">
                          {comment.author}
                        </span>
                        <span className="tabular-nums">{comment.createdAt}</span>
                      </div>
                      <p className="mt-2 text-sm text-[#292524] leading-relaxed">
                        {comment.body}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Right Margin Sidebar: Dossier, Timeline & Related */}
          <aside className="lg:col-span-4 space-y-8">
            {article.dossier && (
              <div className="p-6 bg-[#f3efe6] border border-[#dfd9cd]">
                <h2 className="font-serif text-xl font-bold text-[#1c1917] pb-3 border-b border-[#dfd9cd]">
                  Досьє справи
                </h2>
                <dl className="divide-y divide-[#dfd9cd] text-sm">
                  {article.dossier.map((entry) => (
                    <div key={entry.label} className="py-3">
                      <dt className="text-xs uppercase tracking-wider text-[#78716c]">
                        {entry.label}
                      </dt>
                      <dd className="mt-1 font-medium text-[#1c1917] tabular-nums">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {article.timeline && article.timeline.length > 0 && (
              <div className="p-6 border border-[#dfd9cd] bg-white">
                <h2 className="font-serif text-xl font-bold text-[#1c1917]">
                  Хронологія подій
                </h2>
                <p className="mt-1 text-xs text-[#78716c]">
                  Послідовність відомих фактів навколо відео та зникнення.
                </p>

                <div
                  role="tablist"
                  aria-label="Фільтр хронології"
                  className="mt-4 flex flex-wrap gap-1.5 pb-4 border-b border-[#dfd9cd]"
                >
                  {(
                    [
                      { id: 'all', label: 'Усі' },
                      { id: 'confirmed', label: 'Факти' },
                      { id: 'witness', label: 'Стан' },
                    ] as Array<{ id: TimelineFilter; label: string }>
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={timelineFilter === tab.id}
                      onClick={() => setTimelineFilter(tab.id)}
                      className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        timelineFilter === tab.id
                          ? 'bg-[#1c1917] text-[#fbf9f5]'
                          : 'bg-[#f3efe6] text-[#57534e] hover:text-[#1c1917]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <ol className="mt-4 divide-y divide-[#dfd9cd]">
                  {visibleTimeline.map((event) => (
                    <li key={event.id} className="py-4 first:pt-1 last:pb-0">
                      <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                        <span className="font-mono font-semibold text-[#991b1b]">
                          {event.time}
                        </span>
                        <span className="text-[#78716c]">
                          {event.verification === 'confirmed'
                            ? 'Відомий факт'
                            : 'Поточний стан'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#78716c]">
                        {event.dayLabel}
                      </p>
                      <h3 className="mt-1 font-semibold text-sm text-[#1c1917]">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#57534e] leading-relaxed">
                        {event.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {article.marginNotes && article.marginNotes.length > 0 && (
              <div className="p-6 bg-[#f3efe6] border border-[#dfd9cd]">
                <h2 className="font-serif text-lg font-bold text-[#1c1917] pb-3 border-b border-[#dfd9cd]">
                  Нотатки редакції
                </h2>
                <div className="divide-y divide-[#dfd9cd]">
                  {article.marginNotes.map((item) => (
                    <div key={item.anchorTitle} className="py-3.5 last:pb-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#991b1b]">
                        {item.anchorTitle}
                      </p>
                      <p className="mt-1.5 text-xs text-[#57534e] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Stories */}
            <div className="pt-4 border-t border-[#dfd9cd]">
              <h2 className="font-serif text-lg font-bold text-[#1c1917] mb-4">
                Читайте також на «КочЧГ»
              </h2>
              <div className="divide-y divide-[#dfd9cd]">
                {relatedArticles.map((rel) => (
                  <div key={rel.id} className="py-3.5 first:pt-0">
                    <p className="text-xs text-[#991b1b] font-semibold">
                      {rel.category} · {rel.publishedAt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(rel.id)}
                      className="mt-1 text-left font-serif text-base font-bold text-[#1c1917] hover:text-[#991b1b] transition-colors cursor-pointer"
                    >
                      {rel.headline}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
