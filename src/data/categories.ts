import type { ProductCategory } from './site';

export interface CategoryMeta {
  slug: string;
  name: ProductCategory;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  relatedCategories: ProductCategory[];
}

export const CATEGORY_HUBS: CategoryMeta[] = [
  {
    slug: 'games',
    name: 'Games',
    headline: 'Consoles, portáteis e acessórios analisados sem enrolação',
    description:
      'Reviews de consoles da geração atual, bundles com jogos inclusos e acessórios que transformam a forma de jogar em casa ou em movimento.',
    seoTitle: 'Reviews de Games e Consoles — Rei das Promoções',
    seoDescription:
      'Análises completas de PS5 Slim, Nintendo Switch, PlayStation Portal e ofertas verificadas na Amazon Brasil por Carlos Andrade.',
    relatedCategories: ['Tech', 'Smartphones'],
  },
  {
    slug: 'tech',
    name: 'Tech',
    headline: 'Notebooks, hardware, áudio e streaming para trabalhar e criar',
    description:
      'Avaliações práticas de notebooks gamers, placas-mãe, fones sem fio, dispositivos de streaming e acessórios de mobilidade.',
    seoTitle: 'Reviews de Tecnologia, Notebooks e Áudio — Rei das Promoções',
    seoDescription:
      'Guias de compra de notebooks Acer, Lenovo, ASUS, AirPods 4, Roku Streaming Stick e componentes verificados.',
    relatedCategories: ['Games', 'Smartphones', 'Casa'],
  },
  {
    slug: 'smartphones',
    name: 'Smartphones',
    headline: 'Celulares avaliados por bateria, câmera e longevidade',
    description:
      'Comparativos diretos entre Android e iOS com foco em autonomia real, velocidade de recarga, proteção contra água e custo-benefício.',
    seoTitle: 'Reviews de Smartphones Android e iPhone — Rei das Promoções',
    seoDescription:
      'Análises completas de iPhone 15, Motorola Edge 60 Pro e Edge 60 5G com links oficiais na Amazon Brasil.',
    relatedCategories: ['Tech', 'Games'],
  },
  {
    slug: 'casa',
    name: 'Casa',
    headline: 'Eletrodomésticos, cozinha e conforto pensados para durar',
    description:
      'AirFryers, geladeiras Inverter, fogões, lava e seca, ar-condicionado portátil e colchões avaliados pelo impacto real na rotina doméstica.',
    seoTitle: 'Reviews de Casa e Eletrodomésticos — Rei das Promoções',
    seoDescription:
      'Análises de AirFryer Electrolux e Philips Walita, Geladeira 480L, Colchão Emma, Lava e Seca Philco e mais.',
    relatedCategories: ['Cuidados', 'Bebê', 'Tech'],
  },
  {
    slug: 'cuidados',
    name: 'Cuidados',
    headline: 'Higiene pessoal, saúde e bem-estar com foco em qualidade',
    description:
      'Seleção direta de escovas elétricas, suplementos e itens essenciais de autocuidado com bom custo por uso.',
    seoTitle: 'Reviews de Cuidados Pessoais e Saúde — Rei das Promoções',
    seoDescription:
      'Análises de Oral-B iO2, Omegafor Plus e Gillette Mach3 Sensitive revisadas por Carlos Andrade.',
    relatedCategories: ['Casa', 'Bebê'],
  },
  {
    slug: 'bebe',
    name: 'Bebê',
    headline: 'Economia por unidade e proteção real para a rotina do bebê',
    description:
      'Guias objetivos comparando pacotes econômicos e embalagens práticas de fraldas para aliviar o orçamento familiar.',
    seoTitle: 'Guias e Reviews de Bebê — Rei das Promoções',
    seoDescription:
      'Avaliações de fraldas Huggies Supreme Care e Turma da Mônica Baby com links verificados na Amazon Brasil.',
    relatedCategories: ['Casa', 'Cuidados'],
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | null {
  return CATEGORY_HUBS.find((c) => c.slug === slug.toLowerCase()) ?? null;
}

export function getCategoryByName(name: ProductCategory): CategoryMeta {
  return CATEGORY_HUBS.find((c) => c.name === name) ?? CATEGORY_HUBS[0];
}
