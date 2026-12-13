import { Bookmark, Trash2 } from 'lucide-react';
import type { NewsArticle, NewsroomTip } from '../types/news';

interface EditorialPageProps {
  articles: NewsArticle[];
  bookmarkedIds: string[];
  submittedTips: NewsroomTip[];
  onOpenArticle: (articleId: string) => void;
  onToggleBookmark: (articleId: string) => void;
  onOpenTipModal: () => void;
}

export function EditorialPage({
  articles,
  bookmarkedIds,
  submittedTips,
  onOpenArticle,
  onToggleBookmark,
  onOpenTipModal,
}: EditorialPageProps) {
  const savedArticles = articles.filter((a) => bookmarkedIds.includes(a.id));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
      <div className="max-w-3xl pb-8 border-b border-[#dfd9cd]">
        <p className="text-xs uppercase tracking-widest text-[#991b1b] font-semibold">
          Про видання
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-[#1c1917]">
          Редакція «КочЧГ»
        </h1>
        <p className="mt-4 text-lg text-[#57534e] leading-relaxed">
          «КочЧГ» — незалежне сатиричне інтернет-видання, присвячене
          пародійним журналістським розслідуванням, медіа-міфології та міським
          легендам.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <section className="p-6 bg-[#f3efe6] border border-[#dfd9cd]">
            <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
              Примітка про сатиричний характер матеріалів
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#292524] leading-relaxed">
              Усі новини на сайті «КочЧГ», включно з матеріалами про зникнення
              ютубера Сенчика, його брата Максима та друга Дмитра після відео
              «Разоблаченіє на Сенчика. Сенчик - Брехун?», є художньою вигадкою
              та сатирою. Будь-які збіги з реальними особами чи подіями є
              випадковими або використані як пародійний прийом.
            </p>
          </section>

          <section className="pt-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#dfd9cd]">
              <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
                Надіслані вами свідчення ({submittedTips.length})
              </h2>
              <button
                type="button"
                onClick={onOpenTipModal}
                className="px-3.5 py-2 min-h-[40px] text-xs font-semibold bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] cursor-pointer"
              >
                Додати повідомлення
              </button>
            </div>

            {submittedTips.length === 0 ? (
              <p className="mt-4 text-sm text-[#57534e]">
                Ви ще не надсилали повідомлень до приймальні редакції.
              </p>
            ) : (
              <div className="divide-y divide-[#dfd9cd]">
                {submittedTips.map((tip) => (
                  <div key={tip.id} className="py-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#78716c] tabular-nums">
                      <span className="font-semibold text-[#991b1b]">
                        {tip.category}
                      </span>
                      <span>
                        {tip.id.toUpperCase()} · {tip.submittedAt}
                      </span>
                    </div>
                    <h3 className="mt-1 font-semibold text-base text-[#1c1917]">
                      {tip.subject}
                    </h3>
                    <p className="mt-1 text-sm text-[#57534e] leading-relaxed">
                      {tip.details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="p-6 border border-[#dfd9cd] bg-white">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#dfd9cd]">
              <h2 className="font-serif text-xl font-bold text-[#1c1917]">
                Збережені матеріали
              </h2>
              <span className="text-xs text-[#78716c] tabular-nums">
                {savedArticles.length} шт.
              </span>
            </div>

            {savedArticles.length === 0 ? (
              <div className="py-6 text-sm text-[#57534e] flex items-center gap-2">
                <Bookmark size={16} aria-hidden="true" className="text-[#78716c]" />
                <span>Натисніть «Зберегти» біля будь-якої статті, щоб зібрати власну добірку.</span>
              </div>
            ) : (
              <div className="divide-y divide-[#dfd9cd]">
                {savedArticles.map((article) => (
                  <div key={article.id} className="py-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#991b1b] font-semibold">
                        {article.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="mt-1 text-left font-serif text-base font-bold text-[#1c1917] hover:text-[#991b1b] cursor-pointer"
                      >
                        {article.headline}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(article.id)}
                      aria-label={`Прибрати зі збережених: ${article.headline}`}
                      className="inline-flex items-center justify-center w-9 h-9 text-[#78716c] hover:text-[#991b1b] shrink-0 cursor-pointer"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
