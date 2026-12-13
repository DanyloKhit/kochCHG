import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type ActiveRoute = 'front' | 'investigations' | 'chronicle' | 'editorial' | 'article';

interface HeaderProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: Exclude<ActiveRoute, 'article'>) => void;
  onOpenTipModal: () => void;
}

const NAV_ITEMS: Array<{ id: Exclude<ActiveRoute, 'article'>; label: string }> = [
  { id: 'front', label: 'Головна' },
  { id: 'investigations', label: 'Розслідування' },
  { id: 'chronicle', label: 'Хроніка' },
  { id: 'editorial', label: 'Редакція' },
];

export function Header({
  activeRoute,
  onNavigate,
  onOpenTipModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: Exclude<ActiveRoute, 'article'>) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fbf9f5]/95 backdrop-blur-sm border-b border-[#dfd9cd]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('front');
          }}
          className="font-serif text-2xl sm:text-[28px] font-bold tracking-tight text-[#1c1917] whitespace-nowrap shrink-0 hover:text-[#991b1b] transition-colors"
        >
          КочЧГ
        </a>

        <nav
          aria-label="Головна навігація"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534e]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeRoute === item.id ||
              (activeRoute === 'article' && item.id === 'investigations');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1c1917] border-[#991b1b] font-semibold'
                    : 'border-transparent hover:text-[#1c1917] hover:border-[#dfd9cd]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTipModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-semibold tracking-wide bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Повідомити редакцію
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1c1917] border border-[#dfd9cd] bg-[#f3efe6] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#dfd9cd] bg-[#fbf9f5] px-4 py-4 space-y-2">
          <nav aria-label="Мобільна навігація" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 min-h-[44px] text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f3efe6] text-[#991b1b] font-semibold'
                      : 'text-[#1c1917] hover:bg-[#f3efe6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-[#dfd9cd]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTipModal();
              }}
              className="w-full min-h-[44px] px-4 py-2 text-sm font-semibold bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] transition-colors cursor-pointer"
            >
              Повідомити редакцію
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
