import { useCallback, useEffect, useMemo, useState } from 'react';
import { getCategoryBySlug } from './data/categories';
import { HERO_REVIEW, REVIEWS } from './data/reviews';
import type { CategoryFilter } from './data/site';
import {
  applyAuthorSeo,
  applyCategorySeo,
  applyHomeSeo,
  applyReviewSeo,
} from './lib/seo';
import { AuthorPage } from './components/AuthorPage';
import { CatalogSection } from './components/CatalogSection';
import { CategoryPage } from './components/CategoryPage';
import { CommunityModal } from './components/CommunityModal';
import { CommunitySection } from './components/CommunitySection';
import { ComparisonSection } from './components/ComparisonSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NotFoundPage } from './components/NotFoundPage';
import { ReviewReader } from './components/ReviewReader';

const SAVED_STORAGE_KEY = 'rdp_saved_reviews_v1';

type RouteState =
  | { view: 'home' }
  | { view: 'review'; slug: string }
  | { view: 'author' }
  | { view: 'category'; slug: string }
  | { view: 'notfound' };

function parseHashRoute(): RouteState {
  const hash = window.location.hash;
  if (hash.startsWith('#/review/')) {
    const slug = decodeURIComponent(hash.replace('#/review/', '').trim());
    if (slug) return { view: 'review', slug };
  }
  if (hash === '#/autor/carlos-andrade' || hash.startsWith('#/autor/')) {
    return { view: 'author' };
  }
  if (hash.startsWith('#/categoria/')) {
    const slug = decodeURIComponent(hash.replace('#/categoria/', '').trim());
    if (slug) return { view: 'category', slug };
  }
  // Qualquer outro endereço (link antigo/removido) cai na página 404.
  if (hash && hash !== '#' && hash !== '#/') {
    return { view: 'notfound' };
  }
  return { view: 'home' };
}

function toCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [activeCategory, setActiveCategory] = useState<CategoryFilter | 'Salvos'>('Todos');
  const [kindFilter, setKindFilter] = useState<'Todos' | 'Review' | 'Achadinho'>('Todos');
  const [communityOpen, setCommunityOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHash = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore quota errors
    }
  }, [savedIds]);

  const activeReview = useMemo(
    () =>
      route.view === 'review'
        ? REVIEWS.find((r) => r.slug === route.slug) ?? null
        : null,
    [route]
  );

  const activeCategoryMeta = useMemo(
    () => (route.view === 'category' ? getCategoryBySlug(route.slug) : null),
    [route]
  );

  // Atualiza SEO e Schema.org JSON-LD conforme a rota ativa
  useEffect(() => {
    if (activeReview) {
      applyReviewSeo(activeReview, toCategorySlug(activeReview.category));
    } else if (route.view === 'author') {
      applyAuthorSeo(REVIEWS.length);
    } else if (activeCategoryMeta) {
      const count = REVIEWS.filter((r) => r.category === activeCategoryMeta.name).length;
      applyCategorySeo(activeCategoryMeta, count);
    } else if (route.view === 'notfound' || (route.view === 'review' && !activeReview) || (route.view === 'category' && !activeCategoryMeta)) {
      // Página 404: título e noindex são definidos pelo NotFoundPage.
    } else {
      applyHomeSeo(REVIEWS.length);
    }
  }, [activeReview, activeCategoryMeta, route.view]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const indexHighlights = useMemo(
    () => REVIEWS.filter((r) => r.id !== HERO_REVIEW.id && r.featured).slice(0, 4),
    []
  );

  const handleOpenReview = useCallback((slug: string) => {
    window.location.hash = `#/review/${encodeURIComponent(slug)}`;
    setRoute({ view: 'review', slug });
  }, []);

  const handleOpenAuthor = useCallback(() => {
    window.location.hash = '#/autor/carlos-andrade';
    setRoute({ view: 'author' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenCategory = useCallback((slug: string) => {
    window.location.hash = `#/categoria/${encodeURIComponent(slug)}`;
    setRoute({ view: 'category', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToElement = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleJumpToSection = useCallback(
    (target: string) => {
      const actualId = target === 'catalogo-achadinhos' ? 'catalogo' : target;
      if (target === 'catalogo-achadinhos') {
        setKindFilter('Achadinho');
        setActiveCategory('Todos');
      } else if (target === 'catalogo') {
        setKindFilter('Todos');
      }

      if (route.view !== 'home') {
        if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setRoute({ view: 'home' });
        window.setTimeout(() => scrollToElement(actualId), 40);
      } else {
        scrollToElement(actualId);
      }
    },
    [route.view, scrollToElement]
  );

  const handleToggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? 'Análise removida dos salvos.' : 'Análise salva na sua lista.');
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const handleCopyAffiliate = useCallback(
    (url: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(
          () => showToast('Link oficial da oferta copiado.'),
          () => showToast('Não foi possível copiar automaticamente.')
        );
      } else {
        showToast('Copie o endereço pelo botão de oferta.');
      }
    },
    [showToast]
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#181715]">
      <Header
        onNavigateHome={handleNavigateHome}
        onJumpToSection={handleJumpToSection}
        onOpenAuthor={handleOpenAuthor}
        onOpenCommunity={() => setCommunityOpen(true)}
        isSubPageOpen={route.view !== 'home'}
      />

      <main>
        {activeReview ? (
          <ReviewReader
            review={activeReview}
            allReviews={REVIEWS}
            isSaved={savedIds.includes(activeReview.id)}
            onBack={handleNavigateHome}
            onToggleSave={handleToggleSave}
            onOpenReview={handleOpenReview}
            onOpenCategory={handleOpenCategory}
            onOpenAuthor={handleOpenAuthor}
            onCopyAffiliate={handleCopyAffiliate}
          />
        ) : route.view === 'author' ? (
          <AuthorPage
            reviews={REVIEWS}
            savedIds={savedIds}
            onBack={handleNavigateHome}
            onOpenReview={handleOpenReview}
            onOpenCategory={handleOpenCategory}
            onToggleSave={handleToggleSave}
          />
        ) : route.view === 'notfound' ||
          (route.view === 'review' && !activeReview) ||
          (route.view === 'category' && !activeCategoryMeta) ? (
          <NotFoundPage
            onNavigateHome={handleNavigateHome}
            onOpenCategory={handleOpenCategory}
          />
        ) : activeCategoryMeta ? (
          <CategoryPage
            category={activeCategoryMeta}
            reviews={REVIEWS}
            savedIds={savedIds}
            onBack={handleNavigateHome}
            onOpenReview={handleOpenReview}
            onOpenCategory={handleOpenCategory}
            onOpenAuthor={handleOpenAuthor}
            onToggleSave={handleToggleSave}
          />
        ) : (
          <>
            <HeroSection
              leadReview={HERO_REVIEW}
              indexHighlights={indexHighlights}
              onOpenReview={handleOpenReview}
              onOpenAuthor={handleOpenAuthor}
              onOpenCategory={handleOpenCategory}
            />
            <CatalogSection
              reviews={REVIEWS}
              savedIds={savedIds}
              activeCategory={activeCategory}
              kindFilter={kindFilter}
              onCategoryChange={setActiveCategory}
              onKindFilterChange={setKindFilter}
              onToggleSave={handleToggleSave}
              onOpenReview={handleOpenReview}
              onOpenCategory={handleOpenCategory}
              onOpenAuthor={handleOpenAuthor}
            />
            <ComparisonSection reviews={REVIEWS} onOpenReview={handleOpenReview} />
            <CommunitySection />
          </>
        )}
      </main>

      <Footer
        onOpenCategory={handleOpenCategory}
        onOpenAuthor={handleOpenAuthor}
        onNavigateHome={handleNavigateHome}
        onJumpToComparison={() => handleJumpToSection('comparativo')}
      />

      <CommunityModal open={communityOpen} onClose={() => setCommunityOpen(false)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#181715] px-4 py-2.5 text-xs font-medium text-[#FAF9F6] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
