import { useEffect } from 'react';
import { ArrowRight, Home } from 'lucide-react';

interface NotFoundPageProps {
  onNavigateHome: () => void;
  onOpenCategory: (slug: string) => void;
}

const CATEGORY_LINKS: Array<{ slug: string; label: string }> = [
  { slug: 'games', label: 'Games' },
  { slug: 'tech', label: 'Tech' },
  { slug: 'smartphones', label: 'Smartphones' },
  { slug: 'casa', label: 'Casa' },
  { slug: 'cuidados', label: 'Cuidados' },
  { slug: 'bebe', label: 'Bebê' },
];

/**
 * Página 404 do Rei das Promoções.
 * Aparece quando a URL acessada não existe mais (link antigo, review ou
 * categoria removidos, endereço digitado errado). Sempre oferece o botão
 * Home para voltar à página inicial.
 */
export function NotFoundPage({ onNavigateHome, onOpenCategory }: NotFoundPageProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Página não encontrada (404) — Rei das Promoções';

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robots;
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    const previousRobots = robots.content;
    robots.content = 'noindex, follow';

    return () => {
      document.title = previousTitle;
      if (created) {
        robots?.remove();
      } else if (robots) {
        robots.content = previousRobots;
      }
    };
  }, []);

  const attempted =
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.hash}`
      : '';

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#B45309]">
        Erro 404 · Página não encontrada
      </p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight text-[#181715] sm:text-5xl">
        Esta página não existe mais
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E]">
        O endereço que você acessou pode ter sido removido, atualizado ou
        digitado com algum erro. Não se preocupe: volte para a página inicial
        e encontre as análises e ofertas atuais do Rei das Promoções.
      </p>

      {attempted && attempted !== '/' && (
        <p className="mt-4 break-all font-mono text-xs text-[#78716C]">
          Endereço solicitado: <span className="text-[#181715]">{attempted}</span>
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex h-12 items-center gap-2 rounded-md bg-[#181715] px-6 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#292524]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Home — ir para a página inicial
        </button>
      </div>

      <div className="mt-12 border-t border-[#E7E5E4] pt-8">
        <h2 className="text-sm font-semibold text-[#181715]">
          Ou explore por categoria
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORY_LINKS.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onOpenCategory(category.slug)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E7E5E4] bg-white px-4 py-2 text-sm text-[#181715] transition-colors hover:border-[#B45309] hover:text-[#B45309]"
            >
              {category.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
