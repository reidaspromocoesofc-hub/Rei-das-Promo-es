/**
 * Exporta o acervo validado para coleções Markdown compatíveis com Astro Content Collections.
 *
 * Uso:
 *   npx tsx scripts/export-astro.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { AUTHOR_CARLOS } from '../src/data/author';
import { REVIEWS } from '../src/data/reviews';
import { getRelatedReviews } from '../src/lib/internalLinks';

function yamlEscape(value: string): string {
  return JSON.stringify(value);
}

function run() {
  const baseDir = path.resolve(process.cwd(), 'astro-export/src/content');
  const reviewsDir = path.join(baseDir, 'reviews');
  const authorsDir = path.join(baseDir, 'authors');

  fs.mkdirSync(reviewsDir, { recursive: true });
  fs.mkdirSync(authorsDir, { recursive: true });

  fs.writeFileSync(
    path.join(authorsDir, `${AUTHOR_CARLOS.slug}.json`),
    JSON.stringify(AUTHOR_CARLOS, null, 2),
    'utf-8'
  );

  for (const review of REVIEWS) {
    const relatedSlugs = getRelatedReviews(review, REVIEWS, 3).map((r) => r.slug);
    const frontmatter = [
      '---',
      `title: ${yamlEscape(review.title)}`,
      `shortTitle: ${yamlEscape(review.shortTitle)}`,
      `slug: ${yamlEscape(review.slug)}`,
      `author: ${yamlEscape(review.authorId)}`,
      `category: ${yamlEscape(review.category)}`,
      `kind: ${yamlEscape(review.kind)}`,
      `pubDate: ${yamlEscape(review.datePublished)}`,
      `updatedDate: ${yamlEscape(review.updatedDate)}`,
      `readTime: ${yamlEscape(review.readTime)}`,
      `rating: ${review.rating}`,
      `storeName: ${yamlEscape(review.storeName)}`,
      `affiliateUrl: ${yamlEscape(review.affiliateUrl)}`,
      `originalPostPath: ${yamlEscape(review.originalPostPath)}`,
      review.image ? `coverImage: ${yamlEscape(review.image)}` : null,
      `description: ${yamlEscape(review.summary)}`,
      `verdict: ${yamlEscape(review.verdict)}`,
      `keywords: ${JSON.stringify(review.keywords)}`,
      `relatedSlugs: ${JSON.stringify(relatedSlugs)}`,
      '---',
      '',
    ]
      .filter((line) => line !== null)
      .join('\n');

    const body = [
      ...review.paragraphs,
      '',
      '## Principais destaques',
      ...review.highlights.map((h) => `- ${h}`),
      '',
      '## Pontos positivos',
      ...review.pros.map((p) => `- ${p}`),
      '',
      '## Pontos de atenção',
      ...review.cons.map((c) => `- ${c}`),
      '',
      '## Dica prática de uso',
      review.usageTips,
      '',
      `[Ver preço na ${review.storeName}](${review.affiliateUrl})`,
      '',
    ].join('\n');

    fs.writeFileSync(path.join(reviewsDir, `${review.slug}.md`), frontmatter + body, 'utf-8');
  }

  console.log(`Exportados ${REVIEWS.length} artigos e o autor ${AUTHOR_CARLOS.name} para astro-export/src/content/`);
}

run();
