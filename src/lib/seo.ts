import { AUTHOR_CARLOS } from '../data/author';
import { SITE_CONFIG } from '../data/site';
import type { CategoryMeta } from '../data/categories';
import type { ReviewItem } from '../data/reviews';

const JSON_LD_ID = 'rdp-structured-data';

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setJsonLd(payload: Record<string, unknown>) {
  let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = JSON_LD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function applyBaseMeta(title: string, description: string) {
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
}

export function applyHomeSeo(totalReviews: number) {
  const title = `${SITE_CONFIG.name} — Reviews e achadinhos por ${AUTHOR_CARLOS.name}`;
  const description = `${totalReviews} análises e guias atualizados em ${SITE_CONFIG.currentUpdateFormatted} com links verificados da Amazon Brasil.`;
  applyBaseMeta(title, description);

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: window.location.origin,
        inLanguage: 'pt-BR',
        description,
      },
      {
        '@type': 'Person',
        name: AUTHOR_CARLOS.name,
        jobTitle: AUTHOR_CARLOS.role,
        description: AUTHOR_CARLOS.shortBio,
      },
    ],
  });
}

export function applyReviewSeo(review: ReviewItem, categorySlug: string) {
  const title = `${review.shortTitle} — ${SITE_CONFIG.name}`;
  applyBaseMeta(title, review.summary.slice(0, 158));

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: window.location.origin },
        {
          '@type': 'ListItem',
          position: 2,
          name: review.category,
          item: `${window.location.origin}/#/categoria/${categorySlug}`,
        },
        { '@type': 'ListItem', position: 3, name: review.shortTitle },
      ],
    },
    {
      '@type': 'Review',
      name: review.title,
      reviewBody: review.verdict,
      datePublished: review.datePublished,
      dateModified: review.updatedDate,
      inLanguage: 'pt-BR',
      author: {
        '@type': 'Person',
        name: AUTHOR_CARLOS.name,
        jobTitle: AUTHOR_CARLOS.role,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
      },
      itemReviewed: {
        '@type': 'Product',
        name: review.shortTitle,
        category: review.category,
        sku: review.asin,
        mpn: review.modelCode,
        offers: {
          '@type': 'Offer',
          url: review.affiliateUrl,
          availability: 'https://schema.org/InStock',
        },
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: 10,
        worstRating: 1,
      },
    },
  ];

  if (review.faq && review.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: review.faq.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export function applyAuthorSeo(totalByAuthor: number) {
  const title = `${AUTHOR_CARLOS.name} — ${AUTHOR_CARLOS.role} | ${SITE_CONFIG.name}`;
  const description = `Confira ${totalByAuthor} análises, guias de compra e achadinhos assinados por ${AUTHOR_CARLOS.name}, atualizados em ${AUTHOR_CARLOS.updatedFormatted}.`;
  applyBaseMeta(title, description);

  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: AUTHOR_CARLOS.updatedDate,
    mainEntity: {
      '@type': 'Person',
      name: AUTHOR_CARLOS.name,
      jobTitle: AUTHOR_CARLOS.role,
      description: AUTHOR_CARLOS.shortBio,
      knowsAbout: AUTHOR_CARLOS.expertise,
      sameAs: Object.values(AUTHOR_CARLOS.social),
    },
  });
}

export function applyCategorySeo(category: CategoryMeta, count: number) {
  applyBaseMeta(
    category.seoTitle,
    `${category.seoDescription} (${count} publicações atualizadas em ${SITE_CONFIG.currentUpdateFormatted}.)`
  );

  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} — ${SITE_CONFIG.name}`,
    description: category.description,
    dateModified: SITE_CONFIG.currentUpdateDate,
    inLanguage: 'pt-BR',
  });
}
