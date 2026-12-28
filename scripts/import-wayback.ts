/**
 * Script reutilizável de importação em lote a partir do Wayback Machine (CDX + HTML).
 *
 * Uso:
 *   npx tsx scripts/import-wayback.ts --limit 30 --timestamp 20260218204243
 *
 * Saídas geradas em ./import-output/:
 *   - imported-reviews.json   (estrutura compatível com Astro Content Collections)
 *   - pending-covers.json     (lista de produtos que aguardam geração de capa editorial)
 */

import fs from 'node:fs';
import path from 'node:path';

interface ImportedEntry {
  slug: string;
  originalUrl: string;
  title: string;
  description: string;
  category: 'Games' | 'Tech' | 'Smartphones' | 'Casa' | 'Cuidados' | 'Bebê';
  kind: 'Review' | 'Achadinho' | 'Guia';
  authorId: 'carlos-andrade';
  datePublished: string;
  updatedDate: string;
  affiliateLinks: string[];
  keywords: string[];
  coverStatus: 'pending';
}

const DOMAIN = 'reidaspromocoes.com.br';
const TODAY = new Date().toISOString().slice(0, 10);
const REVIEW_PATTERN =
  /review|vale-a-pena|avaliacao|guia-de-compra|e-bom-mesmo|vale-cada-centavo|o-que-voce-precisa-saber/i;
const EXCLUDE_PATTERN =
  /\/(category|tag|page|web-stories|wp-content|wp-json|author|feed|wp-admin)\/|ao-vivo|feriado|banco-do-brasil|rounda|rodada|campeonato|previsao|novela|fofoca|horoscopo/i;
const AFFILIATE_PATTERN =
  /(https?:\/\/(?:amzn\.to|www\.amazon\.com\.br|mercadolivre\.com\.br|meli\.la|s\.shopee\.com\.br|divulgador\.magalu\.com)[^\s"'<>]+)/gi;

function inferCategory(slug: string): ImportedEntry['category'] {
  if (/ps5|playstation|nintendo|switch|xbox|gamer|controle/i.test(slug)) return 'Games';
  if (/iphone|galaxy|samsung|motorola|xiaomi|redmi|poco|smartphone|celular/i.test(slug))
    return 'Smartphones';
  if (/fralda|huggies|pampers|turma-da-monica|bebe|carrinho/i.test(slug)) return 'Bebê';
  if (/omega|oral-b|gillette|escova|barbear|creatina|suplemento|perfume/i.test(slug))
    return 'Cuidados';
  if (/airfryer|geladeira|fogao|colchao|lava-e-seca|liquidificador|aspirador|philco|electrolux|emma/i.test(slug))
    return 'Casa';
  return 'Tech';
}

function inferKind(slug: string): ImportedEntry['kind'] {
  if (/guia-de-compra/i.test(slug)) return 'Guia';
  if (/review|avaliacao|analise/i.test(slug)) return 'Review';
  return 'Achadinho';
}

function extractKeywords(slug: string): string[] {
  const stop = new Set([
    'para', 'como', 'vale', 'pena', 'review', 'completa', 'completo', 'melhor',
    'guia', 'compra', 'analise', 'avaliacao', 'voce', 'precisa', 'saber', 'bom',
    'mesmo', '2025', '2026', 'que', 'com', 'por', 'uma', 'mais',
  ]);
  return slug
    .split('-')
    .map((token) => token.toLowerCase().trim())
    .filter((token) => token.length >= 3 && !stop.has(token))
    .slice(0, 6);
}

function parseArgs(): { limit: number; timestamp: string } {
  const args = process.argv.slice(2);
  let limit = 30;
  let timestamp = '20260218204243';
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--limit' && args[i + 1]) limit = Math.max(1, Number(args[i + 1]) || 30);
    if (args[i] === '--timestamp' && args[i + 1]) timestamp = args[i + 1];
  }
  return { limit, timestamp };
}

async function run() {
  const { limit, timestamp } = parseArgs();
  console.log(`Consultando índice CDX de ${DOMAIN} (limite: ${limit})...`);

  const cdxUrl = `https://web.archive.org/cdx/search/cdx?url=${DOMAIN}/*&output=json&fl=original&filter=statuscode:200&filter=mimetype:text/html&collapse=urlkey`;
  const cdxRes = await fetch(cdxUrl);
  const raw = (await cdxRes.json()) as string[][];
  const candidates = raw
    .slice(1)
    .map((row) => row[0])
    .filter((u) => u && REVIEW_PATTERN.test(u) && !EXCLUDE_PATTERN.test(u))
    .slice(0, limit);

  const imported: ImportedEntry[] = [];
  for (const originalUrl of candidates) {
    const slug = originalUrl.replace(/^https?:\/\/[^/]+\//, '').replace(/\/$/, '');
    try {
      const archiveUrl = `https://web.archive.org/web/${timestamp}id_/${originalUrl}`;
      const res = await fetch(archiveUrl);
      if (!res.ok) continue;
      const html = await res.text();
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      const descMatch = html.match(/<meta name="description" content="([^"]+)"/i);
      const dateMatch = html.match(/datePublished":"([^"]+)"/);
      const affiliateLinks = Array.from(new Set(html.match(AFFILIATE_PATTERN) ?? []));

      if (affiliateLinks.length === 0) continue;

      imported.push({
        slug,
        originalUrl,
        title: (titleMatch?.[1] ?? slug).replace(/&#8211;.*$/, '').trim(),
        description: descMatch?.[1]?.trim() ?? '',
        category: inferCategory(slug),
        kind: inferKind(slug),
        authorId: 'carlos-andrade',
        datePublished: dateMatch?.[1]?.slice(0, 10) ?? '2026-01-15',
        updatedDate: TODAY,
        affiliateLinks,
        keywords: extractKeywords(slug),
        coverStatus: 'pending',
      });
      console.log(`  [+] ${slug} (${affiliateLinks.length} link(s) afiliado)`);
    } catch {
      console.warn(`  [!] Falha ao ler ${slug}`);
    }
  }

  const outDir = path.resolve(process.cwd(), 'import-output');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, 'imported-reviews.json'),
    JSON.stringify(imported, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(outDir, 'pending-covers.json'),
    JSON.stringify(
      imported.map((item) => ({
        slug: item.slug,
        title: item.title,
        category: item.category,
        suggestedPrompt: `Editorial minimalist studio product photo for ${item.title} on pale travertine surface, soft daylight, no text, no logos.`,
      })),
      null,
      2
    ),
    'utf-8'
  );
  console.log(`\nConcluído: ${imported.length} artigos salvos em import-output/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
