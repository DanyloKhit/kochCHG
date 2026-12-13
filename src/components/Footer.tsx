import type { ActiveRoute } from './Header';

interface FooterProps {
  onNavigate: (route: Exclude<ActiveRoute, 'article'>) => void;
  onOpenTipModal: () => void;
}

export function Footer({ onNavigate, onOpenTipModal }: FooterProps) {
  return (
    <footer className="border-t border-[#dfd9cd] bg-[#f3efe6] mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-[#dfd9cd]">
          <div className="max-w-lg">
            <p className="font-serif text-2xl font-bold text-[#1c1917]">КочЧГ</p>
            <p className="mt-2 text-sm text-[#57534e] leading-relaxed">
              Сатиричне видання та архів вигаданих розслідувань. Усі матеріали про
              зникнення, відео-разоблаченія, під’їзні комутатори та міські чутки є
              художньою сатирою.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#57534e]">
            <button
              type="button"
              onClick={() => onNavigate('front')}
              className="hover:text-[#1c1917] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Головна шпальта
            </button>
            <button
              type="button"
              onClick={() => onNavigate('investigations')}
              className="hover:text-[#1c1917] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Розслідування
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chronicle')}
              className="hover:text-[#1c1917] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Хроніка
            </button>
            <button
              type="button"
              onClick={() => onNavigate('editorial')}
              className="hover:text-[#1c1917] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Про редакцію
            </button>
            <button
              type="button"
              onClick={onOpenTipModal}
              className="text-[#991b1b] font-medium hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Передати свідчення
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78716c]">
          <p className="tabular-nums">
            © 2026 КочЧГ · Випуск № 418 · Київ — Інтернет
          </p>
          <p>Некомерційна пародійна редакція новин</p>
        </div>
      </div>
    </footer>
  );
}
