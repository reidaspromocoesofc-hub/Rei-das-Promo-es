export interface AuthorProfile {
  id: string;
  slug: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  avatarAlt: string;
  shortBio: string;
  bioParagraphs: string[];
  expertise: string[];
  methodology: Array<{ title: string; description: string }>;
  updatedDate: string;
  updatedFormatted: string;
  social: {
    instagram: string;
    telegram: string;
    whatsapp: string;
  };
}

export const AUTHOR_CARLOS: AuthorProfile = {
  id: 'carlos-andrade',
  slug: 'carlos-andrade',
  name: 'Carlos Andrade',
  role: 'Entusiasta por tecnologia e redator',
  location: 'Brasil',
  avatar: '/src/assets/images/author_carlos_andrade_1798434507384.jpg',
  avatarAlt: 'Retrato editorial de Carlos Andrade, entusiasta por tecnologia e redator do Rei das Promoções',
  shortBio:
    'Entusiasta por tecnologia e redator responsável pela curadoria, revisão técnica e atualização de preços e links verificados do Rei das Promoções.',
  bioParagraphs: [
    'Carlos Andrade é entusiasta por tecnologia e redator focado em traduzir fichas técnicas complexas em recomendações práticas para o consumidor brasileiro. Acompanha de perto lançamentos de smartphones, notebooks, consoles, hardware de PC e eletrodomésticos inteligentes.',
    'No Rei das Promoções, lidera a revisão editorial do acervo restaurado: cada análise reúne pontos fortes, limitações reais, comparações diretas com alternativas da mesma categoria e atalhos oficiais verificados na Amazon Brasil.',
    'Seu critério prioriza custo-benefício real, durabilidade e utilidade no cotidiano — evitando exageros promocionais para que cada leitor decida com clareza antes de clicar em uma oferta.',
  ],
  expertise: [
    'Smartphones Android e iOS',
    'Notebooks e hardware de PC',
    'Consoles e acessórios gamer',
    'Eletroportáteis e casa conectada',
    'Guias de compra e custo-benefício',
    'Curadoria de ofertas verificadas',
  ],
  methodology: [
    {
      title: '01. Leitura técnica sem ruído',
      description:
        'Cada ficha técnica é destrinchada para destacar apenas os recursos que fazem diferença real no uso diário.',
    },
    {
      title: '02. Comparação contextual',
      description:
        'Todo review aponta concorrentes e alternativas dentro do portal para ajudar a comparar gerações, capacidades e perfis.',
    },
    {
      title: '03. Links oficiais verificados',
      description:
        'Os atalhos de compra são revisados com foco em lojas confiáveis e transparência total sobre comissionamento de afiliado.',
    },
  ],
  updatedDate: '2026-12-27',
  updatedFormatted: '27 dez 2026',
  social: {
    instagram: 'https://www.instagram.com/reidaspromocoesofc/',
    telegram: 'https://t.me/+YdsAzll9XJIxYjJh',
    whatsapp: 'https://chat.whatsapp.com/Kcw0ZKl0uuQ6j57k7WYg8B',
  },
};

export const AUTHORS: AuthorProfile[] = [AUTHOR_CARLOS];

export function getAuthorById(id: string): AuthorProfile {
  return AUTHORS.find((author) => author.id === id) ?? AUTHOR_CARLOS;
}
