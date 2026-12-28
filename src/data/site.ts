export const SITE_CONFIG = {
  name: 'Rei das Promoções',
  tagline: 'Os melhores achadinhos e ofertas da internet, filtrados para você economizar de verdade.',
  subtitle: 'Análises detalhadas, comparativos diretos e links oficiais verificados na Amazon Brasil.',
  domain: 'reidaspromocoes.com.br',
  amazonAffiliateTag: 'reidasprom034-20',
  copyrightYear: 2026,
  currentUpdateDate: '2026-12-27',
  currentUpdateFormatted: '27 dez 2026',
  archivedStats: {
    totalHtmlUrls: 6650,
    totalPosts: 5387,
    reviewCandidates: 615,
  },
  channels: {
    whatsapp: {
      label: 'Grupo WhatsApp',
      shortLabel: 'WhatsApp',
      url: 'https://chat.whatsapp.com/Kcw0ZKl0uuQ6j57k7WYg8B',
      description: 'Alertas diários de quedas de preço, cupons e ofertas relâmpago selecionadas pela curadoria.',
    },
    telegram: {
      label: 'Entrar no Telegram',
      shortLabel: 'Telegram',
      url: 'https://t.me/+YdsAzll9XJIxYjJh',
      description: 'Histórico pesquisável de promoções e avisos imediatos sem lotar a galeria do celular.',
    },
    instagram: {
      label: 'Instagram',
      shortLabel: 'Instagram',
      url: 'https://www.instagram.com/reidaspromocoesofc/',
      description: 'Resumos rápidos, bastidores de testes e destaques semanais de tecnologia e casa.',
    },
  },
  disclosure:
    'Transparência editorial: todos os links e imagens clicáveis de produto direcionam para a oferta verificada na Amazon Brasil. Se você concluir uma compra por meio deles, o Rei das Promoções pode receber uma pequena comissão sem nenhum custo adicional para você.',
} as const;

export const CATEGORIES = [
  'Todos',
  'Games',
  'Tech',
  'Smartphones',
  'Casa',
  'Cuidados',
  'Bebê',
] as const;

export type CategoryFilter = (typeof CATEGORIES)[number];
export type ProductCategory = Exclude<CategoryFilter, 'Todos'>;
