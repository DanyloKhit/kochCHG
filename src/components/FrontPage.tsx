import { Bookmark, Search } from 'lucide-react';
import type { NewsArticle } from '../types/news';
import type { CategoryFilter } from '../utils/newsLogic';
import { filterArticles } from '../utils/newsLogic';
import { SafeImage } from './SafeImage';

interface FrontPageProps {
  articles: NewsArticle[];
  activeFilter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (articleId: string) => void;
  onOpenArticle: (articleId: string) => void;
  sectionFocus?: 'front' | 'investigations' | 'chronicle';
}

const FILTER_TABS: CategoryFilter[] = [
  'Усі',
  'Розслідування',
  'Інтернет',
  'Місто',
  'Коментарі',
  'Збережені',
];

export function FrontPage({
  articles,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  bookmarkedIds,
  onToggleBookmark,
  onOpenArticle,
  sectionFocus = 'front',
}: FrontPageProps) {
  const leadArticle = articles.find((a) => a.tier === 'lead') ?? articles[0];
  const secondaryArticles = articles.filter((a) => a.tier === 'secondary');
  const filteredChronicle = filterArticles(
    articles,
    activeFilter,
    searchQuery,
    bookmarkedIds
  );

  const showLeadAndSecondary =
    sectionFocus === 'front' &&
    activeFilter === 'Усі' &&
    searchQuery.trim() === '';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
      {/* Operational Edition Ribbon - clean unboxed metadata */}
      <div className="pb-4 mb-8 border-b border-[#dfd9cd] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#57534e] tabular-nums">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#1c1917]">Випуск № 418</span>
          <span aria-hidden="true">·</span>
          <span>Неділя, 13 грудня 2026</span>
          <span aria-hidden="true">·</span>
          <span>Сатирична хроніка та розслідування</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Збережено матеріалів: {bookmarkedIds.length}</span>
        </div>
      </div>

      {/* Tier 1: Lead Story (Above the fold focal anchor) */}
      {showLeadAndSecondary && leadArticle && (
        <section aria-label="Головний матеріал випуску" className="pb-12 border-b border-[#dfd9cd]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#991b1b] font-semibold uppercase tracking-widest mb-3">
                  <span>Ексклюзив «КочЧГ»</span>
                  <span aria-hidden="true" className="text-[#78716c]">·</span>
                  <span className="text-[#57534e] font-mono tabular-nums">
                    {leadArticle.caseNumber}
                  </span>
                </div>

                <h1 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-[#1c1917]">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadArticle.id)}
                    className="text-left hover:text-[#991b1b] transition-colors cursor-pointer"
                  >
                    {leadArticle.headline}
                  </button>
                </h1>

                <p className="mt-4 text-base sm:text-lg text-[#57534e] leading-relaxed max-w-2xl">
                  {leadArticle.deck}
                </p>

                {/* Key Fact Grid - hairline dividers, zero pill clutter */}
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-[#dfd9cd] text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#78716c]">
                      Фігуранти
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1c1917]">
                      Сенчик, брат Максим, друг Дмитро
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#78716c]">
                      Попереднє відео
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1c1917]">
                      Разоблаченіє на Сенчика. Сенчик - Брехун?
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#78716c]">
                      Коли зникли
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1c1917]">
                      Наступний день після відео
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#78716c]">
                      Авторство
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1c1917]">
                      {leadArticle.author}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(leadArticle.id)}
                    className="px-5 py-2.5 min-h-[44px] text-sm font-semibold bg-[#991b1b] text-[#fbf9f5] hover:bg-[#7f1d1d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Читати повне розслідування
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(leadArticle.id)}
                    aria-pressed={bookmarkedIds.includes(leadArticle.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      bookmarkedIds.includes(leadArticle.id)
                        ? 'bg-[#f3efe6] border-[#1c1917] text-[#1c1917]'
                        : 'bg-transparent border-[#dfd9cd] text-[#57534e] hover:border-[#1c1917] hover:text-[#1c1917]'
                    }`}
                  >
                    <Bookmark
                      size={16}
                      aria-hidden="true"
                      className={
                        bookmarkedIds.includes(leadArticle.id)
                          ? 'fill-[#991b1b] text-[#991b1b]'
                          : ''
                      }
                    />
                    {bookmarkedIds.includes(leadArticle.id)
                      ? 'У збережених'
                      : 'Зберегти'}
                  </button>
                </div>

                <span className="text-xs text-[#78716c] tabular-nums">
                  {leadArticle.publishedAt} · {leadArticle.readMinutes} хв читання
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              {leadArticle.heroImage && (
                <button
                  type="button"
                  onClick={() => onOpenArticle(leadArticle.id)}
                  aria-label={`Відкрити статтю: ${leadArticle.headline}`}
                  className="group block w-full h-full text-left cursor-pointer"
                >
                  <div className="h-full flex flex-col">
                    <div className="flex-1 min-h-[260px] lg:min-h-0 overflow-hidden border border-[#dfd9cd]">
                      <SafeImage
                        src={leadArticle.heroImage.src}
                        alt={leadArticle.heroImage.alt}
                        aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                        className="group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    </div>
                    <p className="mt-2.5 font-serif italic text-xs text-[#57534e] leading-relaxed">
                      {leadArticle.heroImage.figureCode} — {leadArticle.heroImage.caption}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Tier 2: Secondary Features */}
      {showLeadAndSecondary && secondaryArticles.length > 0 && (
        <section
          aria-label="Важливі репортажі"
          className="py-10 border-b border-[#dfd9cd]"
        >
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
              Інші репортажі випуску
            </h2>
            <span className="text-xs text-[#78716c] tabular-nums">
              2 ключові матеріали
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {secondaryArticles.map((article) => {
              const isSaved = bookmarkedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="flex flex-col justify-between pb-6 last:pb-0 last:border-b-0 md:pb-0 border-b md:border-b-0 border-[#dfd9cd]"
                >
                  <div>
                    {article.heroImage && (
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        aria-label={`Читати матеріал: ${article.headline}`}
                        className="block w-full mb-4 border border-[#dfd9cd] overflow-hidden cursor-pointer group"
                      >
                        <SafeImage
                          src={article.heroImage.src}
                          alt={article.heroImage.alt}
                          aspectClassName="aspect-[4/3]"
                          className="group-hover:scale-[1.015] transition-transform duration-300"
                        />
                      </button>
                    )}

                    <div className="flex items-center gap-2 text-xs text-[#78716c] mb-2 tabular-nums">
                      <span className="font-semibold text-[#991b1b]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readMinutes} хв</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1c1917] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="text-left hover:text-[#991b1b] transition-colors cursor-pointer"
                      >
                        {article.headline}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#57534e] leading-relaxed">
                      {article.deck}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#dfd9cd] flex items-center justify-between gap-4 text-xs text-[#78716c]">
                    <span>{article.author}</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(article.id)}
                        aria-label={
                          isSaved
                            ? `Видалити зі збережених: ${article.headline}`
                            : `Зберегти: ${article.headline}`
                        }
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-[#57534e] hover:text-[#1c1917] cursor-pointer"
                      >
                        <Bookmark
                          size={14}
                          aria-hidden="true"
                          className={isSaved ? 'fill-[#991b1b] text-[#991b1b]' : ''}
                        />
                        <span>{isSaved ? 'Збережено' : 'Зберегти'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="font-semibold text-[#1c1917] hover:text-[#991b1b] min-h-[40px] px-2 cursor-pointer"
                      >
                        Читати
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Tier 3: Chronicle & Filterable Archive */}
      <section aria-label="Стрічка новин та архів" className="pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#dfd9cd]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#78716c] font-semibold">
              Стрічка «КочЧГ»
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#1c1917]">
              {sectionFocus === 'investigations'
                ? 'Усі розслідування редакції'
                : sectionFocus === 'chronicle'
                ? 'Повна хроніка подій'
                : 'Усі публікації та хроніка'}
            </h2>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="archive-search" className="sr-only">
              Пошук за заголовком або темою
            </label>
            <div className="relative">
              <Search
                size={16}
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#78716c]"
              />
              <input
                id="archive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Пошук: Сенчик, Максим, роутер..."
                className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
              />
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Фільтр рубрик"
          className="flex flex-wrap items-center gap-2 py-4 border-b border-[#dfd9cd]"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(tab)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1c1917] text-[#fbf9f5]'
                    : 'bg-[#f3efe6] text-[#57534e] hover:text-[#1c1917]'
                }`}
              >
                {tab}
                {tab === 'Збережені' ? ` (${bookmarkedIds.length})` : ''}
              </button>
            );
          })}
        </div>

        {/* Editorial Rows */}
        {filteredChronicle.length === 0 ? (
          <div className="py-12 px-6 bg-[#f3efe6] border border-[#dfd9cd] mt-6 text-center">
            <p className="font-serif text-lg font-semibold text-[#1c1917]">
              Матеріалів за цим запитом не знайдено
            </p>
            <p className="mt-1.5 text-sm text-[#57534e]">
              Спробуйте змінити рубрику або очистити пошуковий запит.
            </p>
            <button
              type="button"
              onClick={() => {
                onFilterChange('Усі');
                onSearchChange('');
              }}
              className="mt-4 px-4 py-2 min-h-[40px] text-xs font-semibold bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] cursor-pointer"
            >
              Скинути фільтри
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#dfd9cd]">
            {filteredChronicle.map((article) => {
              const isSaved = bookmarkedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                >
                  <div className="md:col-span-3 text-xs text-[#78716c] tabular-nums space-y-1">
                    <p className="font-semibold text-[#991b1b]">
                      {article.category}
                    </p>
                    <p>
                      {article.publishedAt}
                      {article.publishedTime ? ` · ${article.publishedTime}` : ''}
                    </p>
                    <p>{article.readMinutes} хв читання</p>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="font-serif text-xl font-bold text-[#1c1917] leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="text-left hover:text-[#991b1b] transition-colors cursor-pointer"
                      >
                        {article.headline}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
                      {article.deck}
                    </p>
                  </div>

                  <div className="md:col-span-2 flex md:flex-col md:items-end justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="px-3.5 py-2 min-h-[40px] text-xs font-semibold border border-[#1c1917] text-[#1c1917] hover:bg-[#1c1917] hover:text-[#fbf9f5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Відкрити
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(article.id)}
                      aria-label={
                        isSaved
                          ? `Видалити зі збережених: ${article.headline}`
                          : `Зберегти матеріал: ${article.headline}`
                      }
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-xs text-[#57534e] hover:text-[#1c1917] cursor-pointer"
                    >
                      <Bookmark
                        size={14}
                        aria-hidden="true"
                        className={isSaved ? 'fill-[#991b1b] text-[#991b1b]' : ''}
                      />
                      <span>{isSaved ? 'Збережено' : 'Зберегти'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
