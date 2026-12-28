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
      `asin: ${yamlEscape(review.asin)}`,
      `modelCode: ${yamlEscape(review.modelCode)}`,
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
      `idealFor: ${yamlEscape(review.idealFor)}`,
      `notRecommendedFor: ${yamlEscape(review.notRecommendedFor)}`,
      `keywords: ${JSON.stringify(review.keywords)}`,
      `comparisonSlugs: ${JSON.stringify(review.comparisonSlugs)}`,
      `relatedSlugs: ${JSON.stringify(relatedSlugs)}`,
      `buyingChecklist: ${JSON.stringify(review.buyingChecklist)}`,
      `faq: ${JSON.stringify(review.faq)}`,
      '---',
      '',
    ]
      .filter((line) => line !== null)
      .join('\n');

    const sectionBlocks = review.sections.flatMap((section) => [
      '',
      `## ${section.heading}`,
      ...section.paragraphs.flatMap((paragraph) => [paragraph, '']),
    ]);

    const body = [
      ...review.paragraphs.flatMap((paragraph) => [paragraph, '']),
      ...sectionBlocks,
      '## Principais destaques',
      ...review.highlights.map((h) => `- ${h}`),
      '',
      '## Pontos positivos',
      ...review.pros.map((p) => `- ${p}`),
      '',
      '## Pontos de atenção',
      ...review.cons.map((c) => `- ${c}`),
      '',
      '## Para quem é indicado e quando evitar',
      `- **Ideal para:** ${review.idealFor}`,
      `- **Quando evitar:** ${review.notRecommendedFor}`,
      '',
      '## Ficha técnica resumida',
      '| Especificação | Detalhe |',
      '| --- | --- |',
      ...review.specs.map((spec) => `| ${spec.label} | ${spec.value} |`),
      '',
      '## Checklist antes de comprar',
      ...review.buyingChecklist.map((item, idx) => `${idx + 1}. ${item}`),
      '',
      ...(review.faq.length > 0
        ? [
            '## Perguntas frequentes',
            ...review.faq.flatMap((entry) => [`### ${entry.question}`, entry.answer, '']),
          ]
        : []),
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
