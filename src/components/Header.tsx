import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';

interface HeaderProps {
  onNavigateHome: () => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenAuthor: () => void;
  onOpenCommunity: () => void;
  isSubPageOpen: boolean;
}

export function Header({
  onNavigateHome,
  onJumpToSection,
  onOpenAuthor,
  onOpenCommunity,
  isSubPageOpen,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navActions = [
    { label: 'Reviews', onClick: () => onJumpToSection('catalogo') },
    { label: 'Achadinhos', onClick: () => onJumpToSection('catalogo-achadinhos') },
    { label: 'Comparativo', onClick: () => onJumpToSection('comparativo') },
    { label: 'Carlos Andrade', onClick: onOpenAuthor },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#181715] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C43E1A] transition-colors"
        >
          {SITE_CONFIG.name}
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534C]"
        >
          {navActions.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="editorial-link whitespace-nowrap shrink-0 cursor-pointer hover:text-[#181715] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCommunity}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#181715] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#C43E1A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Entrar no Grupo
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#181715] hover:bg-[#F2F0EB] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E0D8] bg-[#FAF9F6] md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1 px-6 py-4">
            {isSubPageOpen && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome();
                }}
                className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#C43E1A]"
              >
                Voltar à capa
              </button>
            )}
            {navActions.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.onClick();
                }}
                className="flex min-h-[44px] items-center border-b border-[#EFECE5] text-left text-sm font-medium text-[#181715] last:border-b-0"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommunity();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#181715] px-4 text-sm font-medium text-[#FAF9F6]"
            >
              Entrar no Grupo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
