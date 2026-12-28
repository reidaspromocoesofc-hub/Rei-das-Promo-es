import { AUTHOR_CARLOS } from '../data/author';
import { CATEGORY_HUBS } from '../data/categories';
import { SITE_CONFIG } from '../data/site';

interface FooterProps {
  onOpenCategory: (categorySlug: string) => void;
  onOpenAuthor: () => void;
  onNavigateHome: () => void;
  onJumpToComparison: () => void;
}

export function Footer({
  onOpenCategory,
  onOpenAuthor,
  onNavigateHome,
  onJumpToComparison,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E4E0D8] bg-[#F2F0EB]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="font-serif text-xl font-semibold text-[#181715] hover:text-[#C43E1A] transition-colors cursor-pointer"
            >
              {SITE_CONFIG.name}
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#57534C]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 text-xs text-[#706B63]">
              Editado por{' '}
              <button
                type="button"
                onClick={onOpenAuthor}
                className="font-medium text-[#181715] underline underline-offset-2 hover:text-[#C43E1A] cursor-pointer"
              >
                {AUTHOR_CARLOS.name}
              </button>{' '}
              · Atualizado em {SITE_CONFIG.currentUpdateFormatted}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#181715]">Categorias</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#57534C]">
              {CATEGORY_HUBS.map((hub) => (
                <li key={hub.slug}>
                  <button
                    type="button"
                    onClick={() => onOpenCategory(hub.slug)}
                    className="editorial-link hover:text-[#181715] cursor-pointer"
                  >
                    {hub.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#181715]">Editorial</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#57534C]">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="editorial-link hover:text-[#181715] cursor-pointer"
                >
                  Capa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAuthor}
                  className="editorial-link hover:text-[#181715] cursor-pointer"
                >
                  {AUTHOR_CARLOS.name}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onJumpToComparison}
                  className="editorial-link hover:text-[#181715] cursor-pointer"
                >
                  Comparativo
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#181715]">Comunidade</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#57534C]">
              <li>
                <a
                  href={SITE_CONFIG.channels.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#181715]"
                >
                  {SITE_CONFIG.channels.whatsapp.label}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.channels.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#181715]"
                >
                  {SITE_CONFIG.channels.telegram.label}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.channels.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#181715]"
                >
                  {SITE_CONFIG.channels.instagram.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#DFDBD2] pt-6 text-xs text-[#706B63] sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name} — Todos os direitos reservados.</p>
          <p>Curadoria de tecnologia e promoções · Amazon Brasil</p>
        </div>
      </div>
    </footer>
  );
}
