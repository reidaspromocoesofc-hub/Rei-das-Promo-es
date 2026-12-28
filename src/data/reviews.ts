import { SITE_CONFIG, type ProductCategory } from './site';

export type PlateVariant =
  | 'console-handheld'
  | 'switch-joy'
  | 'laptop-tuf'
  | 'streaming-stick'
  | 'washer-dryer'
  | 'blender'
  | 'toothbrush'
  | 'baby-huggies'
  | 'baby-monica'
  | 'airfryer'
  | 'stove'
  | 'ac-portable'
  | 'razor'
  | 'smartphone'
  | 'intercom';

export interface SpecItem {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  slug: string;
  indexLabel: string;
  authorId: string;
  title: string;
  shortTitle: string;
  category: ProductCategory;
  kind: 'Review' | 'Achadinho' | 'Guia';
  datePublished: string;
  dateFormatted: string;
  updatedDate: string;
  updatedFormatted: string;
  readTime: string;
  rating: number;
  popularity: number;
  summary: string;
  verdict: string;
  idealFor: string;
  storeName: string;
  affiliateUrl: string;
  originalPostPath: string;
  coverStatus: 'photo' | 'plate';
  image?: string;
  imageAlt?: string;
  plateVariant?: PlateVariant;
  plateSubtitle?: string;
  featured?: boolean;
  hero?: boolean;
  keywords: string[];
  contextualTerms: string[];
  paragraphs: string[];
  highlights: string[];
  pros: string[];
  cons: string[];
  specs: SpecItem[];
  faq?: FaqItem[];
  usageTips: string;
}

const UPDATED_DATE = SITE_CONFIG.currentUpdateDate;
const UPDATED_LABEL = SITE_CONFIG.currentUpdateFormatted;
const AUTHOR_ID = 'carlos-andrade';

/**
 * Acervo reconstruído de https://reidaspromocoes.com.br/ (Wayback Machine)
 * 27 artigos reais com links de afiliado verificados, autor Carlos Andrade
 * e atualização em 27 dez 2026. Estrutura pronta para Astro Content Collections.
 */
export const REVIEWS: ReviewItem[] = [
  {
    id: 'ps5-slim-digital',
    slug: 'ps5-slim-digital-vale-a-pena',
    indexLabel: '01',
    authorId: AUTHOR_ID,
    title: 'PlayStation 5 Slim Digital: Vale a pena o pacote com dois jogos em 2026?',
    shortTitle: 'PS5 Slim Digital 825GB',
    category: 'Games',
    kind: 'Review',
    datePublished: '2026-01-13',
    dateFormatted: '13 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.6,
    popularity: 99,
    summary:
      'SSD ultrarrápido de 825 GB, controle DualSense com resposta tátil e bundle com ASTRO BOT e Gran Turismo 7 tornam esta edição a porta de entrada mais equilibrada para a nova geração.',
    verdict:
      'Excelente compra para quem já migrou para a biblioteca digital e busca o melhor custo-benefício com dois grandes exclusivos logo na caixa.',
    idealFor: 'Jogadores que compram jogos na PlayStation Store ou assinam PS Plus Extra.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4aiMaDK',
    originalPostPath: '/ps5-slim-digital-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/hero_ps5_slim_1798433179329.jpg',
    imageAlt: 'PlayStation 5 Slim Digital branco minimalista ao lado do controle sem fio',
    hero: true,
    featured: true,
    keywords: ['ps5', 'console', 'games', 'dualsense', 'sony', 'bundle'],
    contextualTerms: ['PS5 Slim Digital', 'PlayStation 5 Slim Digital'],
    paragraphs: [
      'O PlayStation 5 Slim Digital consolida o amadurecimento desta geração de consoles. Mais compacto na estante e mais silencioso em longas sessões, o modelo entrega exatamente a mesma potência gráfica da versão com leitor, eliminando espaço físico desnecessário para quem já compra jogos online.',
      'O grande diferencial desta oferta está no pacote fechado com ASTRO BOT e Gran Turismo 7. Para quem costuma dividir a TV da sala, combinar o console com o PlayStation Portal amplia ainda mais a flexibilidade de uso em casa.',
      'Na prática do dia a dia, o SSD de 825 GB reduz drasticamente as telas de carregamento. E se a preferência for por jogos cooperativos de sofá e portabilidade imediata, vale conferir também nossa análise do Nintendo Switch Bundle antes de bater o martelo.',
    ],
    highlights: [
      'Inclui ASTRO BOT e Gran Turismo 7 sem custo extra no pacote',
      'SSD interno de 825 GB com carregamentos quase instantâneos',
      'Controle DualSense com gatilhos adaptáveis e feedback tátil preciso',
      'Design Slim mais discreto com possibilidade de adicionar leitor de disco',
    ],
    pros: [
      'Excelente relação entre preço do console e valor dos dois jogos inclusos',
      'Desempenho gráfico consistente com suporte a 4K e Ray Tracing',
      'Retrocompatibilidade ampla com a biblioteca do PS4',
      'Possibilidade de expansão de SSD via slot NVMe interno',
    ],
    cons: [
      'Não inclui leitor de mídia física de fábrica',
      'Base vertical vendida separadamente na edição Slim',
      'Espaço livre efetivo exige gestão ao instalar múltiplos jogos grandes',
    ],
    specs: [
      { label: 'Armazenamento', value: 'SSD ultrarrápido 825 GB' },
      { label: 'Resolução máxima', value: 'Até 4K / 120 Hz' },
      { label: 'Jogos inclusos', value: 'ASTRO BOT e Gran Turismo 7' },
      { label: 'Controle', value: 'DualSense sem fio incluso' },
      { label: 'Áudio', value: 'Tempest 3D AudioTech' },
    ],
    faq: [
      {
        question: 'Posso adicionar leitor de disco depois?',
        answer: 'Sim. A linha Slim Digital aceita o módulo oficial de leitor de disco acoplado lateralmente, vendido separadamente.',
      },
      {
        question: 'O PS5 Slim roda jogos do PS4?',
        answer: 'Sim, conta com ampla retrocompatibilidade com a biblioteca digital de PS4.',
      },
    ],
    usageTips:
      'Se você assina a PS Plus, configure o download automático em modo de repouso e ative o gerenciamento de espaço para jogos menos usados.',
  },
  {
    id: 'airfryer-electrolux-12l',
    slug: 'airfryer-electrolux-12l-por-rita-lobo-review-completa',
    indexLabel: '02',
    authorId: AUTHOR_ID,
    title: 'AirFryer Electrolux 12L por Rita Lobo: Review completa das 5 funções em 1',
    shortTitle: 'AirFryer Electrolux 12L',
    category: 'Casa',
    kind: 'Review',
    datePublished: '2026-01-20',
    dateFormatted: '20 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.4,
    popularity: 95,
    summary:
      'Capacidade de 12 litros em formato forno, painel digital intuitivo e 5 funções em 1 para preparar refeições familiares inteiras com menos óleo.',
    verdict:
      'Uma das AirFryers forno mais versáteis do mercado brasileiro para quem cozinha para 3 ou mais pessoas e quer substituir parte do uso do forno a gás.',
    idealFor: 'Famílias que assam carnes inteiras, vegetais em bandeja e receitas simultâneas.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/430Jl6c',
    originalPostPath: '/airfryer-electrolux-12l-por-rita-lobo-review-completa/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_airfryer_electrolux_1798434506923.jpg',
    imageAlt: 'AirFryer forno digital preta fosca de 12 litros sobre bancada de pedra clara',
    featured: true,
    keywords: ['airfryer', 'electrolux', 'cozinha', 'rita lobo', 'eletroportatil', 'forno'],
    contextualTerms: ['AirFryer Electrolux 12L', 'Electrolux 12L'],
    paragraphs: [
      'Quando uma fritadeira sem óleo passa de 10 litros, ela muda completamente de papel na cozinha. A AirFryer Electrolux 12L assinada por Rita Lobo entrega espaço de sobra para grelhas em dois níveis, evitando aquelas levas intermináveis de batata ou legumes.',
      'As 5 funções integradas permitem fritar a ar, assar, desidratar, gratinar e reaquecer com controle digital direto. Quem prefere o formato cesto tradicional mais compacto pode comparar com a Airfryer Philips Walita Série 1000 XL ou com a compacta Philips Walita RI9252/91.',
      'No cotidiano, o vidro frontal iluminado ajuda a acompanhar o ponto das receitas sem abrir a porta e perder calor — detalhe que melhora a crocância e economiza energia.',
    ],
    highlights: [
      '12 litros de capacidade em formato forno com bandeja e cesto',
      '5 funções em 1 com painel digital intuitivo',
      'Porta com visor transparente para acompanhar o preparo',
    ],
    pros: [
      'Excelente volume interno para famílias e receitas completas',
      'Versatilidade real que reduz o uso do forno convencional',
      'Ótimo acabamento visual na bancada',
    ],
    cons: [
      'Ocupa mais espaço de bancada que modelos de cesto de 4L',
      'Exige atenção à voltagem (127 V ou 220 V) no momento da compra',
    ],
    specs: [
      { label: 'Capacidade', value: '12 litros (formato Oven)' },
      { label: 'Funções', value: '5 em 1 (painel digital)' },
      { label: 'Linha', value: 'Electrolux por Rita Lobo' },
      { label: 'Visualização', value: 'Visor frontal transparente' },
    ],
    usageTips:
      'Para obter dourado uniforme em duas grelhas ao mesmo tempo, alterne a posição das bandejas na metade do tempo de preparo.',
  },
  {
    id: 'airpods-4-anc',
    slug: 'airpods-4-com-cancelamento-ativo-de-ruido-vale-a-pena',
    indexLabel: '03',
    authorId: AUTHOR_ID,
    title: 'AirPods 4 com Cancelamento Ativo de Ruído: Vale a pena o design aberto?',
    shortTitle: 'AirPods 4 ANC',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-22',
    dateFormatted: '22 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.3,
    popularity: 93,
    summary:
      'Cancelamento ativo de ruído surpreendente em um fone sem ponteiras de silicone, estojo USB-C compacto e integração imediata com o ecossistema Apple.',
    verdict:
      'Perfeito para quem não suporta a pressão das borrachinhas intra-auriculares, mas quer silenciar transporte público e escritório.',
    idealFor: 'Usuários de iPhone que priorizam conforto prolongado e praticidade diária.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3M2mzok',
    originalPostPath: '/airpods-4-com-cancelamento-ativo-de-ruido-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_airpods_4_1798434507126.jpg',
    imageAlt: 'Fones sem fio brancos ao lado do estojo de carregamento aberto sobre pedra clara',
    featured: true,
    keywords: ['airpods', 'apple', 'fone', 'anc', 'audio', 'bluetooth'],
    contextualTerms: ['AirPods 4', 'AirPods 4 ANC'],
    paragraphs: [
      'A grande surpresa dos AirPods 4 com Cancelamento Ativo de Ruído é provar que um fone aberto, sem ponteira de silicone vedando o canal auditivo, consegue reduzir drasticamente ruídos constantes como ar-condicionado, motor de ônibus e murmúrios de escritório.',
      'Combinados ao iPhone 15 Rosa, entregam troca automática instantânea, áudio espacial personalizado e modo transparência extremamente natural para conversas rápidas sem tirar o fone do ouvido.',
      'O estojo atualizado ficou ainda menor no bolso e adota recarga USB-C, eliminando cabos proprietários antigos na rotina.',
    ],
    highlights: [
      'Cancelamento Ativo de Ruído sem ponteira de silicone',
      'Modo Ambiente e detecção de conversa',
      'Estojo ultracompacto com carregamento USB-C',
    ],
    pros: [
      'Conforto superior para quem não gosta de fones intra-auriculares',
      'Integração perfeita e rápida com iPhone, iPad e Mac',
      'Qualidade de chamada nítida em ambientes ruidosos',
    ],
    cons: [
      'Isolamento físico não supera modelos fechados em voos muito longos',
      'Recursos avançados são mais completos dentro do ecossistema Apple',
    ],
    specs: [
      { label: 'Formato', value: 'Aberto (sem ponteira)' },
      { label: 'Cancelamento', value: 'ANC ativo + Modo Ambiente' },
      { label: 'Recarga do estojo', value: 'USB-C' },
      { label: 'Compatibilidade', value: 'iOS, macOS e Bluetooth' },
    ],
    usageTips:
      'Ative a opção de Detecção de Conversa nos ajustes de Bluetooth para que o fone abaixe o volume automaticamente quando você começar a falar.',
  },
  {
    id: 'acer-nitro-v15',
    slug: 'acer-nitro-v15-review-completo-vale-a-pena',
    indexLabel: '04',
    authorId: AUTHOR_ID,
    title: 'Acer Nitro V15 com Core i9 e RTX 4060: Potência real para jogos e criação',
    shortTitle: 'Acer Nitro V15 (i9 + RTX 4060)',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-19',
    dateFormatted: '19 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '7 min',
    rating: 9.3,
    popularity: 94,
    summary:
      'Combinação rara de processador Intel Core i9, placa dedicada RTX 4060 e SSD rápido em um chassi sóbrio que transita bem entre escritório, edição de vídeo e jogos pesados.',
    verdict:
      'Recomendado para quem precisa de fôlego pesado em renderização e jogos em 1080p/1440p sem migrar para o visual chamativo de notebooks gamer tradicionais.',
    idealFor: 'Criadores de conteúdo, estudantes de arquitetura/engenharia e gamers competitivos.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/49ftRhI',
    originalPostPath: '/acer-nitro-v15-review-completo-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_acer_nitro_1798433180010.jpg',
    imageAlt: 'Notebook gamer preto fosco sobre mesa de concreto minimalista com iluminação lateral',
    featured: true,
    keywords: ['notebook', 'acer', 'gamer', 'rtx 4060', 'i9', 'tech'],
    contextualTerms: ['Acer Nitro V15', 'Nitro V15'],
    paragraphs: [
      'A linha Nitro V15 mudou de patamar quando abandonou linhas excessivamente agressivas em favor de um acabamento mais limpo e discreto. Sob a tampa minimalista, a configuração com Intel Core i9 e NVIDIA GeForce RTX 4060 entrega folga notável tanto para jogos atuais quanto para timelines pesadas de edição.',
      'Se você busca alternativas na mesma categoria, vale comparar o custo-benefício com o Notebook Lenovo LOQ-e 15IAX9E e com a durabilidade reforçada do ASUS TUF Gaming A15.',
      'Já para quem pretende montar um desktop com possibilidade de upgrade gradual de memória DDR5, nossa análise da placa-mãe ASUS TUF B650M-E mostra um excelente ponto de partida.',
    ],
    highlights: [
      'Processador Intel Core i9 aliado à placa dedicada RTX 4060',
      'Acabamento sóbrio adequado tanto ao setup gamer quanto ao trabalho',
      'SSD rápido com resposta ágil no sistema e carregamento de projetos',
    ],
    pros: [
      'Desempenho de sobra em jogos modernos e aplicativos criativos',
      'Suporte a DLSS 3 e Ray Tracing em títulos compatíveis',
      'Bom conjunto de portas laterais e facilidade de upgrade futuro',
    ],
    cons: [
      'Ventoinhas ficam audíveis sob carga máxima de renderização',
      'Autonomia de bateria moderada fora da tomada em uso intenso',
    ],
    specs: [
      { label: 'Processador', value: 'Intel Core i9' },
      { label: 'Placa de vídeo', value: 'NVIDIA GeForce RTX 4060' },
      { label: 'Armazenamento', value: 'SSD NVMe PCIe' },
      { label: 'Tela', value: '15,6" alta taxa de atualização' },
      { label: 'Perfil', value: 'Jogos, edição e multitarefa pesada' },
    ],
    usageTips:
      'Para extrair o melhor da RTX 4060 em jogos e renderização, utilize o notebook conectado à tomada sobre uma superfície rígida ou suporte inclinado.',
  },
  {
    id: 'lenovo-loq-e',
    slug: 'notebook-lenovo-loq-e-15iax9e-vale-a-pena',
    indexLabel: '05',
    authorId: AUTHOR_ID,
    title: 'Notebook Lenovo LOQ-e 15IAX9E: Equilíbrio entre portabilidade e performance',
    shortTitle: 'Lenovo LOQ-e 15IAX9E',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-21',
    dateFormatted: '21 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.0,
    popularity: 88,
    summary:
      'Design mais leve e discreto dentro da linha gamer da Lenovo, ideal para quem estuda, trabalha e joga na mesma máquina sem carregar peso excessivo.',
    verdict:
      'Ótima porta de entrada equilibrada para multitarefa exigente e jogos modernos com visual profissional.',
    idealFor: 'Estudantes, desenvolvedores e gamers que priorizam mobilidade e teclado confortável.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4i0IfgN',
    originalPostPath: '/notebook-lenovo-loq-e-15iax9e-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_lenovo_loq_1798434507943.jpg',
    imageAlt: 'Notebook moderno cinza grafite aberto sobre mesa de carvalho claro ao lado de xícara de café',
    featured: true,
    keywords: ['notebook', 'lenovo', 'loq', 'gamer', 'trabalho', 'tech'],
    contextualTerms: ['Lenovo LOQ-e 15IAX9E', 'Lenovo LOQ-e'],
    paragraphs: [
      'A proposta da linha LOQ-e é clara: entregar hardware dedicado em um corpo mais civilizado para o uso diário na faculdade, no escritório ou em cafés. O teclado segue a tradição ergonômica da Lenovo, garantindo digitação confortável por horas.',
      'Quem precisa de mais potência bruta de renderização e placa gráfica superior pode subir um degrau e conferir o Acer Nitro V15. Por outro lado, se a prioridade for robustez extra de chassi, o ASUS TUF Gaming A15 segue como rival direto.',
    ],
    highlights: [
      'Equilíbrio acertado entre desempenho dedicado e portabilidade',
      'Visual discreto sem estética exageradamente gamer',
      'Teclado confortável para trabalho e estudo prolongado',
    ],
    pros: [
      'Boa ergonomia e acabamento limpo',
      'Adequado para jogos e aplicativos de produtividade',
      'Excelente alternativa de custo-benefício na faixa intermediária',
    ],
    cons: [
      'Refrigeração pode aquecer em sessões longas acima da média',
      'Confira sempre a quantidade de RAM do anúncio antes da compra',
    ],
    specs: [
      { label: 'Linha', value: 'Lenovo LOQ-e' },
      { label: 'Modelo', value: '15IAX9E' },
      { label: 'Tela', value: '15,6"' },
      { label: 'Perfil', value: 'Estudo, trabalho e jogos' },
    ],
    usageTips:
      'Mantenha o BIOS e os drivers de vídeo atualizados via Lenovo Vantage para equilibrar consumo térmico e fluidez em jogos.',
  },
  {
    id: 'asus-tuf-b650m-e',
    slug: 'asus-tuf-b650m-e-review-completa',
    indexLabel: '06',
    authorId: AUTHOR_ID,
    title: 'ASUS TUF B650M-E Wi-Fi: A placa-mãe AM5 mais segura para montar PC com DDR5',
    shortTitle: 'ASUS TUF B650M-E',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-23',
    dateFormatted: '23 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.2,
    popularity: 86,
    summary:
      'Estabilidade elétrica da linha TUF, suporte a memória DDR5, Wi-Fi integrado e plataforma AM5 preparada para upgrades futuros.',
    verdict:
      'Base confiável e duradoura para montar um PC gamer ou estação de trabalho moderna sem pagar preço de placas topo de linha.',
    idealFor: 'Entusiastas montando PC com processadores Ryzen da plataforma AM5.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3MSKBTf',
    originalPostPath: '/asus-tuf-b650m-e-review-completa/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_asus_motherboard_1798434509983.jpg',
    imageAlt: 'Placa-mãe preta fosca com dissipadores metálicos escovados e detalhes em cobre sobre pedra clara',
    keywords: ['placa-mae', 'asus', 'tuf', 'am5', 'ddr5', 'pc', 'hardware'],
    contextualTerms: ['ASUS TUF B650M-E', 'TUF B650M-E'],
    paragraphs: [
      'Escolher a placa-mãe certa define por quantos anos o seu computador permanecerá atualizável. A ASUS TUF B650M-E combina componentes reforçados, dissipadores bem dimensionados e conectividade moderna com Wi-Fi integrado.',
      'Com suporte a memórias DDR5 e SSDs NVMe de alta velocidade, atende com sobra tanto quem quer jogar em alta taxa de quadros quanto quem trabalha com compilação e edição. Para quem prefere mobilidade em vez de desktop, compare com o Acer Nitro V15 ou com o ASUS TUF Gaming A15.',
    ],
    highlights: [
      'Plataforma AM5 com suporte nativo a memórias DDR5',
      'Conectividade Wi-Fi integrada direto na placa',
      'Dissipadores robustos para estabilidade sob carga contínua',
    ],
    pros: [
      'Ótimo custo-benefício dentro do segmento AM5',
      'Construção confiável e longa perspectiva de suporte a novos CPUs',
      'Boas opções de expansão para SSD M.2',
    ],
    cons: [
      'Formato micro-ATX oferece menos slots PCIe que placas ATX completas',
      'Exige memória DDR5, encarecendo o kit inicial frente a DDR4',
    ],
    specs: [
      { label: 'Socket', value: 'AMD AM5' },
      { label: 'Chipset', value: 'B650' },
      { label: 'Memória', value: 'DDR5' },
      { label: 'Conectividade', value: 'Wi-Fi integrado' },
      { label: 'Formato', value: 'Micro-ATX' },
    ],
    usageTips:
      'Atualize o BIOS logo após a montagem para ativar perfis EXPO de memória DDR5 com estabilidade máxima.',
  },
  {
    id: 'motorola-edge-60-pro',
    slug: 'motorola-edge-60-pro-vale-a-pena',
    indexLabel: '07',
    authorId: AUTHOR_ID,
    title: 'Motorola Edge 60 Pro 5G: Bateria de 6000 mAh, tela Quad-Curve e câmera Sony',
    shortTitle: 'Motorola Edge 60 Pro 5G',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-16',
    dateFormatted: '16 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.2,
    popularity: 92,
    summary:
      'Um intermediário-premium completo que combina sensor Sony de 50 MP, recarga TurboPower de 90 W, bateria gigante e proteção IP68/IP69 contra água e poeira.',
    verdict:
      'Uma das escolhas mais equilibradas do Android para quem prioriza bateria para dois dias, carregamento ultrarrápido e construção resistente.',
    idealFor: 'Usuários intensos que passam o dia longe da tomada e valorizam tela curva imersiva.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4saBiyn',
    originalPostPath: '/motorola-edge-60-pro-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_motorola_edge_1798433180470.jpg',
    imageAlt: 'Smartphone ultrafino de bordas curvas com acabamento texturizado e módulo de três câmeras sobre pedra clara',
    featured: true,
    keywords: ['motorola', 'smartphone', 'android', '5g', 'bateria', 'sony'],
    contextualTerms: ['Motorola Edge 60 Pro', 'Edge 60 Pro'],
    paragraphs: [
      'A Motorola acertou em cheio ao atacar o ponto mais crítico de quem usa o celular para trabalho e lazer: autonomia. Os 6000 mAh do Edge 60 Pro entregam um dia inteiro de uso intenso com ampla margem — e em dias moderados chegam tranquilamente ao segundo dia.',
      'Se você quer economizar mantendo enorme espaço interno e câmeras Sony, vale comparar diretamente com o Motorola Edge 60 5G de 512 GB. Já para quem prefere o ecossistema Apple, nosso review do iPhone 15 Rosa detalha as vantagens do USB-C e do vídeo em 4K.',
    ],
    highlights: [
      'Bateria de 6000 mAh com carregamento rápido TurboPower de 90 W',
      'Câmera principal com sensor Sony de 50 MP',
      'Tela Quad-Curve de 6,7 polegadas de alto brilho',
      'Resistência avançada à água e poeira IP68/IP69',
    ],
    pros: [
      'Autonomia muito acima da média da categoria',
      'Recarga extremamente veloz para rotinas corridas',
      'Construção fina, ergonômica e com proteção IP68/IP69',
    ],
    cons: [
      'Bordas curvas exigem cuidado extra na escolha da película protetora',
      'Ultrawide/zoom não competem diretamente com flagships bem mais caros',
    ],
    specs: [
      { label: 'Tela', value: 'Quad-Curve 6,7"' },
      { label: 'Câmera principal', value: 'Sony 50 MP' },
      { label: 'Bateria', value: '6000 mAh' },
      { label: 'Carregamento', value: 'TurboPower 90 W' },
      { label: 'Proteção', value: 'IP68 / IP69' },
    ],
    usageTips:
      'Use o carregador original na tomada para manter as curvas térmicas seguras do TurboPower 90 W.',
  },
  {
    id: 'iphone-15-rosa',
    slug: 'iphone-15-rosa-o-que-voce-precisa-saber',
    indexLabel: '08',
    authorId: AUTHOR_ID,
    title: 'iPhone 15 Rosa: Ainda é o iPhone de entrada mais inteligente para comprar?',
    shortTitle: 'iPhone 15 Rosa',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.4,
    popularity: 96,
    summary:
      'Com Dynamic Island, porta USB-C universal, câmera principal de 48 MP e acabamento em vidro fosco colorido, o iPhone 15 segue extremamente competitivo.',
    verdict:
      'A melhor porta de entrada custo-benefício no ecossistema Apple para quem quer câmera confiável, vídeo de referência e anos de atualizações.',
    idealFor: 'Quem busca um iPhone moderno com USB-C e ótima revenda sem pagar preço de lançamento Pro.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48Xf2z4',
    originalPostPath: '/iphone-15-rosa-o-que-voce-precisa-saber/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_iphone_15_1798433181700.jpg',
    imageAlt: 'Smartphone rosa claro em alumínio e vidro fosco sobre bancada de mármore branco iluminada por janela',
    featured: true,
    keywords: ['iphone', 'apple', 'smartphone', 'ios', 'camera', 'usb-c'],
    contextualTerms: ['iPhone 15 Rosa', 'iPhone 15'],
    paragraphs: [
      'A adoção do USB-C e da Dynamic Island na linha padrão transformou o iPhone 15 no salto mais relevante entre gerações recentes da Apple. No acabamento Rosa, a cor é integrada diretamente ao vidro traseiro fosco, resultando em toque suave e poucas marcas de dedo.',
      'Ele forma uma dupla excelente com os AirPods 4 ANC no uso diário. Para quem avalia opções Android com bateria ainda maior e recarga rápida na caixa, vale ler também o review do Motorola Edge 60 Pro.',
    ],
    highlights: [
      'Câmera principal de 48 MP com modo retrato automático e vídeo 4K estável',
      'Porta USB-C compatível com cabos de notebook e acessórios modernos',
      'Dynamic Island para acompanhamento rápido de apps e entregas',
    ],
    pros: [
      'Construção refinada em alumínio com vidro traseiro fosco',
      'Consistência fotográfica e estabilização de vídeo líderes no segmento',
      'Longa vida útil de atualizações e alto valor de revenda',
    ],
    cons: [
      'Tela permanece em 60 Hz em vez de ProMotion 120 Hz',
      'Fonte de tomada não acompanha a caixa',
    ],
    specs: [
      { label: 'Cor', value: 'Rosa (vidro fosco infundido)' },
      { label: 'Câmera principal', value: '48 MP + Ultra-angular' },
      { label: 'Conexão', value: 'USB-C' },
      { label: 'Interface frontal', value: 'Dynamic Island' },
    ],
    usageTips:
      'Mantenha a captura padrão em 24 MP e reserve o modo de 48 MP para fotos que pretende ampliar ou editar.',
  },
  {
    id: 'colchao-emma-original',
    slug: 'colchao-casal-emma-original-vale-a-pena',
    indexLabel: '09',
    authorId: AUTHOR_ID,
    title: 'Colchão Casal Emma Original (138×188 cm): Conforto ortopédico e 10 anos de garantia',
    shortTitle: 'Colchão Casal Emma Original',
    category: 'Casa',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.1,
    popularity: 88,
    summary:
      'Três camadas de espuma com suporte ergonômico para a coluna, isolamento de movimento para casais e entrega compacta na caixa com certificação internacional.',
    verdict:
      'Investimento acertado para melhorar a qualidade do sono com suporte firme-equilibrado e garantia longa de fábrica.',
    idealFor: 'Casais que se incomodam com o movimento do parceiro e pessoas com desconforto lombar.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4j32L0s',
    originalPostPath: '/colchao-casal-emma-original-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_emma_mattress_1798433182029.jpg',
    imageAlt: 'Quarto minimalista iluminado com colchão de espuma macio e roupa de cama de linho branco',
    keywords: ['colchao', 'emma', 'casa', 'sono', 'quarto', 'casal'],
    contextualTerms: ['Colchão Casal Emma', 'Emma Original'],
    paragraphs: [
      'O Emma Original ganhou popularidade no Brasil por resolver duas reclamações frequentes de quem dorme em casal: o afundamento descontrolado e a transferência de movimento durante a madrugada.',
      'A camada superior de espuma Airgocell favorece a respirabilidade em noites quentes — e em quartos mais abafados, combinar o conforto do colchão com o Ar-Condicionado Portátil Philco 12.000 BTUs melhora muito a qualidade do descanso.',
    ],
    highlights: [
      'Medida padrão casal brasileiro (138 × 188 cm)',
      '10 anos de garantia estrutural com certificação internacional',
      'Capa respirável removível e lavável',
    ],
    pros: [
      'Ótimo isolamento de movimento para quem divide a cama',
      'Suporte ergonômico equilibrado entre maciez e firmeza',
      'Entrega prática na caixa, fácil de transportar até o quarto',
    ],
    cons: [
      'Período inicial de adaptação pode levar de 1 a 3 semanas',
      'Peso considerável na hora de girar o colchão para manutenção',
    ],
    specs: [
      { label: 'Dimensões', value: '138 × 188 cm (Casal)' },
      { label: 'Garantia', value: '10 anos' },
      { label: 'Capa', value: 'Removível e lavável' },
      { label: 'Entrega', value: 'Compactado a vácuo na caixa' },
    ],
    usageTips:
      'Gire o colchão 180 graus a cada 3 meses nos primeiros dois anos para manter desgaste uniforme.',
  },
  {
    id: 'geladeira-electrolux-480l',
    slug: 'geladeira-electrolux-480l-vale-a-pena',
    indexLabel: '10',
    authorId: AUTHOR_ID,
    title: 'Geladeira Electrolux 480L Inverter Inox: Espaço de sobra e economia silenciosa',
    shortTitle: 'Geladeira Electrolux 480L Inox',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-12',
    dateFormatted: '12 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.0,
    popularity: 86,
    summary:
      'Capacidade generosa de 480 litros em acabamento inox escovado, compressor Inverter para menor consumo de energia e organização interna pensada para famílias.',
    verdict:
      'Excelente upgrade para cozinhas familiares que precisam de mais espaço refrigerado e redução visível na conta de luz.',
    idealFor: 'Famílias de 3 a 5 pessoas que fazem compras maiores e buscam durabilidade Inverter.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4s0tj6G',
    originalPostPath: '/geladeira-electrolux-480l-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_electrolux_fridge_1798433182128.jpg',
    imageAlt: 'Geladeira moderna em aço inox escovado integrada a cozinha minimalista em carvalho claro',
    keywords: ['geladeira', 'electrolux', 'inverter', 'cozinha', 'inox', 'casa'],
    contextualTerms: ['Geladeira Electrolux 480L', 'Electrolux 480L'],
    paragraphs: [
      'A Electrolux 480L contorna o receio do alto consumo em geladeiras grandes usando compressor Inverter, que regula a velocidade continuamente em vez de ligar e desligar em picos bruscos.',
      'Se você está reformando a cozinha inteira, vale conferir também nossa análise do Fogão Electrolux Preto e da AirFryer Electrolux 12L para manter a linha de eletrodomésticos em harmonia.',
    ],
    highlights: [
      '480 litros de capacidade total bem distribuída',
      'Compressor Inverter focado em economia e estabilidade térmica',
      'Acabamento em inox de visual atemporal',
    ],
    pros: [
      'Espaço interno confortável para rotinas de família',
      'Operação mais silenciosa e econômica que compressores convencionais',
      'Boa ergonomia e aproveitamento das prateleiras da porta',
    ],
    cons: [
      'Exige conferir medidas de vão e portas antes da entrega',
      'Inox requer pano macio com frequência para evitar marcas de dedos',
    ],
    specs: [
      { label: 'Capacidade', value: '480 litros' },
      { label: 'Motor', value: 'Tecnologia Inverter' },
      { label: 'Acabamento', value: 'Inox' },
      { label: 'Perfil indicado', value: 'Famílias médias e grandes' },
    ],
    usageTips:
      'Respeite o espaço mínimo de ventilação lateral e traseira recomendado pelo manual para máxima eficiência.',
  },
  {
    id: 'omegafor-plus',
    slug: 'omegafor-plus-o-melhor-suplemento-de-omega-3',
    indexLabel: '11',
    authorId: AUTHOR_ID,
    title: 'Omegafor Plus: O suplemento de Ômega 3 vale a pena na rotina diária?',
    shortTitle: 'Omegafor Plus Ômega 3',
    category: 'Cuidados',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 9.0,
    popularity: 85,
    summary:
      'Concentração elevada de EPA e DHA em cápsulas fáceis de ingerir, referência recorrente para quem busca suplementação confiável de Ômega 3.',
    verdict:
      'Boa escolha para quem procura padrão de pureza e concentração acima de suplementos básicos de farmácia.',
    idealFor: 'Adultos que buscam complementar a rotina de saúde com orientação nutricional.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3MAEbZ0',
    originalPostPath: '/omegafor-plus-o-melhor-suplemento-de-omega-3/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_omegafor_plus_1798434509559.jpg',
    imageAlt: 'Frasco minimalista de vidro âmbar com cápsulas douradas de ômega 3 sobre pedra travertino',
    keywords: ['omega 3', 'omegafor', 'suplemento', 'saude', 'cuidados'],
    contextualTerms: ['Omegafor Plus'],
    paragraphs: [
      'Nem todo suplemento de Ômega 3 entrega a mesma concentração real de EPA e DHA por dose. O Omegafor Plus ganhou espaço entre consumidores exigentes justamente pela consistência de fórmula e certificação de pureza.',
      'Dentro da nossa seção de cuidados diários, ele aparece ao lado de outros achadinhos práticos como a Escova Elétrica Oral-B iO2 e o refil Gillette Mach3 Sensitive.',
    ],
    highlights: [
      'Fórmula concentrada com foco em EPA e DHA',
      'Boa aceitação na rotina sem retrogosto excessivo',
      'Disponibilidade recorrente em kits econômicos na Amazon',
    ],
    pros: [
      'Concentração competitiva frente a opções comuns',
      'Marca consolidada no segmento de suplementação no Brasil',
      'Praticidade para uso contínuo diário',
    ],
    cons: [
      'Valor unitário mais elevado que marcas genéricas',
      'Recomenda-se alinhar a dosagem com médico ou nutricionista',
    ],
    specs: [
      { label: 'Categoria', value: 'Suplemento alimentar (Ômega 3)' },
      { label: 'Ativos principais', value: 'EPA e DHA' },
      { label: 'Formato', value: 'Cápsulas gelatinosas' },
    ],
    usageTips:
      'Conserve o frasco ao abrigo de luz e calor intenso, de preferência consumindo as cápsulas junto das refeições principais.',
  },
  {
    id: 'roku-streaming-stick',
    slug: 'roku-streaming-stick-review-completo-e-guia-de-compra-2026',
    indexLabel: '12',
    authorId: AUTHOR_ID,
    title: 'Roku Streaming Stick HD 2025: A forma mais simples de modernizar qualquer TV',
    shortTitle: 'Roku Streaming Stick HD 2025',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-28',
    dateFormatted: '28 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 8.9,
    popularity: 91,
    summary:
      'Compacto, portátil e com controle por comando de voz compatível com Alexa, Siri e Google Assistente — transforma TVs HD e Full HD antigas em Smart TVs rápidas.',
    verdict:
      'Ótimo custo-benefício para dar vida nova à segunda TV da casa ou levar seus streamings favoritos na mala de viagem.',
    idealFor: 'Quem quer interface leve, sem travamentos e compatibilidade total com os principais apps.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4j6WBwy',
    originalPostPath: '/roku-streaming-stick-review-completo-e-guia-de-compra-2026/',
    coverStatus: 'plate',
    plateVariant: 'streaming-stick',
    plateSubtitle: 'Streaming HD / FHD · Voz',
    keywords: ['roku', 'streaming', 'smart tv', 'hdmi', 'alexa', 'tech'],
    contextualTerms: ['Roku Streaming Stick'],
    paragraphs: [
      'O Roku Streaming Stick continua sendo a solução mais direta para escapar de sistemas lentos em TVs antigas. Basta plugar na entrada HDMI, conectar ao Wi-Fi e fazer login nos aplicativos que você já utiliza.',
      'Um dos pontos mais elogiados no modelo HD 2025 é o controle remoto com comando de voz integrado a Alexa, Siri e Google Assistente. Pelo formato discreto, também é ótimo complemento para quartos e viagens.',
    ],
    highlights: [
      'Instalação plug-and-play em TVs HD e Full HD via HDMI',
      'Controle remoto com comando de voz (Alexa, Siri e Google)',
      'Interface direta com acesso rápido aos principais streamings',
    ],
    pros: [
      'Sistema muito fluido mesmo em hardware compacto',
      'Portátil e simples de levar em viagens',
      'Excelente preço quando comparado a TVs novas',
    ],
    cons: [
      'Versão HD/FHD não é voltada para reprodução 4K HDR nativa',
      'Alguns recursos de voz dependem de configuração de app complementar',
    ],
    specs: [
      { label: 'Resolução', value: 'HD / Full HD (1080p)' },
      { label: 'Assistentes', value: 'Alexa, Siri e Google' },
      { label: 'Conexão', value: 'HDMI + Wi-Fi' },
    ],
    usageTips:
      'Use o aplicativo oficial do Roku no celular para ouvir o áudio da TV em fones de ouvido Bluetooth à noite.',
  },
  {
    id: 'motorola-edge-60-5g',
    slug: 'motorola-edge-60-5g-review-completa',
    indexLabel: '13',
    authorId: AUTHOR_ID,
    title: 'Motorola Edge 60 5G: 512 GB de armazenamento, câmeras Sony e resistência elevada',
    shortTitle: 'Motorola Edge 60 5G (512GB)',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.0,
    popularity: 87,
    summary:
      'Armazenamento generoso de 512 GB, expansão de RAM combinada e sensores Sony em um conjunto pensado para quem grava muitos vídeos e fotos.',
    verdict:
      'Excelente escolha para quem prioriza espaço interno folgado e resistência acima da média sem precisar partir para o modelo Pro.',
    idealFor: 'Usuários que armazenam muitos aplicativos, vídeos e fotos diretamente no aparelho.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4aV06E4',
    originalPostPath: '/motorola-edge-60-5g-review-completa/',
    coverStatus: 'plate',
    plateVariant: 'smartphone',
    plateSubtitle: '512 GB · 5G · Sony',
    keywords: ['motorola', 'edge 60', '512gb', 'smartphone', '5g', 'sony'],
    contextualTerms: ['Motorola Edge 60 5G'],
    paragraphs: [
      'O Motorola Edge 60 5G se destaca na vitrine pelos 512 GB de armazenamento — folga rara na faixa intermediária-premium. Quem precisa de bateria ainda maior e recarga de 90 W pode conferir as diferenças no review do Motorola Edge 60 Pro.',
    ],
    highlights: [
      '512 GB de armazenamento interno',
      'Conjunto fotográfico com sensor Sony',
      'Conectividade 5G e acabamento resistente',
    ],
    pros: [
      'Espaço interno de sobra para anos de uso',
      'Desempenho fluido em multitarefa pesada',
      'Bom conjunto de câmeras em luz natural',
    ],
    cons: [
      'Carregamento e bateria ficam um degrau abaixo da versão Pro',
    ],
    specs: [
      { label: 'Armazenamento', value: '512 GB' },
      { label: 'Memória', value: 'Até 24 GB (RAM combinada)' },
      { label: 'Câmeras', value: 'Sensor Sony' },
      { label: 'Rede', value: '5G' },
    ],
    usageTips:
      'Ative o backup seletivo em nuvem apenas para pastas essenciais para aproveitar ao máximo os 512 GB locais.',
  },
  {
    id: 'airfryer-philips-walita-1000-xl',
    slug: 'airfryer-philips-walita-serie-1000-xl-review-completa',
    indexLabel: '14',
    authorId: AUTHOR_ID,
    title: 'Airfryer Philips Walita Série 1000 XL (6,2L, 1700W): Silenciosa e econômica',
    shortTitle: 'Philips Walita Série 1000 XL',
    category: 'Casa',
    kind: 'Review',
    datePublished: '2025-05-19',
    dateFormatted: '19 mai 2025',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.2,
    popularity: 89,
    summary:
      'Tecnologia RapidAir, cesto de 6,2 litros e 1700 W de potência com operação mais silenciosa e rápida para o dia a dia.',
    verdict:
      'O melhor equilíbrio de cesto XL para casais e famílias que querem velocidade e durabilidade Philips Walita.',
    idealFor: 'Quem quer agilidade sem ocupar o espaço de um forno de bancada.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3Faa3jI',
    originalPostPath: '/airfryer-philips-walita-serie-1000-xl-review-completa/',
    coverStatus: 'plate',
    plateVariant: 'airfryer',
    plateSubtitle: '6,2 L · 1700 W · RapidAir',
    keywords: ['airfryer', 'philips walita', 'rapidair', 'cozinha', 'xl'],
    contextualTerms: ['Airfryer Philips Walita Série 1000 XL', 'Série 1000 XL'],
    paragraphs: [
      'Com 6,2 litros e tecnologia RapidAir, a Série 1000 XL prepara porções generosas de uma única vez. Se você precisa de ainda mais capacidade em formato forno, compare com a AirFryer Electrolux 12L; já para cozinhas menores, a Philips Walita RI9252/91 atende muito bem.',
    ],
    highlights: [
      'Cesto XL de 6,2 litros',
      'Potência de 1700 W com circulação RapidAir',
      'Funcionamento mais silencioso na categoria',
    ],
    pros: [
      'Aquecimento rápido e cozimento uniforme',
      'Construção confiável da linha Philips Walita',
      'Fácil higienização do cesto antiaderente',
    ],
    cons: [
      'Sem porta frontal transparente como modelos forno',
    ],
    specs: [
      { label: 'Capacidade', value: '6,2 litros' },
      { label: 'Potência', value: '1700 W' },
      { label: 'Tecnologia', value: 'RapidAir' },
    ],
    usageTips:
      'Evite esponjas abrasivas no cesto para preservar o revestimento antiaderente por anos.',
  },
  {
    id: 'airfryer-philips-walita-ri9252',
    slug: 'airfryer-philips-walita-ri9252-91-review-completa',
    indexLabel: '15',
    authorId: AUTHOR_ID,
    title: 'Airfryer Philips Walita RI9252/91: Compacta, eficiente e certeira',
    shortTitle: 'Philips Walita RI9252/91',
    category: 'Casa',
    kind: 'Review',
    datePublished: '2025-05-23',
    dateFormatted: '23 mai 2025',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 8.9,
    popularity: 80,
    summary:
      'Fritadeira sem óleo compacta e econômica para cozinhas pequenas, mantendo a eficiência clássica da marca.',
    verdict:
      'Indicada para quem mora só ou em casal e quer um equipamento direto, fácil de guardar e durável.',
    idealFor: 'Apartamentos compactos e preparo rápido de porções individuais.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3F4EXKm',
    originalPostPath: '/airfryer-philips-walita-ri9252-91-review-completa/',
    coverStatus: 'plate',
    plateVariant: 'airfryer',
    plateSubtitle: 'Compacta · RapidAir',
    keywords: ['airfryer', 'philips walita', 'ri9252', 'compacta', 'cozinha'],
    contextualTerms: ['Philips Walita RI9252/91'],
    paragraphs: [
      'A RI9252/91 continua sendo uma das opções compactas mais vendidas por combinar tamanho enxuto e resultado crocante previsível. Caso sua rotina peça porções maiores, vale subir para a Airfryer Philips Walita Série 1000 XL.',
    ],
    highlights: [
      'Tamanho compacto fácil de acomodar na bancada',
      'Eficiência energética para refeições rápidas',
      'Simplicidade total nos controles manuais',
    ],
    pros: [
      'Excelente para uso individual ou de casais',
      'Durabilidade reconhecida da Philips Walita',
      'Aquecimento ágil',
    ],
    cons: [
      'Capacidade limitada para assados familiares grandes',
    ],
    specs: [
      { label: 'Modelo', value: 'RI9252/91' },
      { label: 'Perfil', value: 'Individual ou casal' },
      { label: 'Controle', value: 'Analógico / rápido' },
    ],
    usageTips:
      'Preaqueça por 3 minutos em 200 °C antes de inserir alimentos congelados para maior crocância.',
  },
  {
    id: 'playstation-portal',
    slug: 'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    indexLabel: '16',
    authorId: AUTHOR_ID,
    title: 'Reprodutor Remoto PlayStation Portal: Vale cada centavo para quem tem PS5?',
    shortTitle: 'PlayStation Portal',
    category: 'Games',
    kind: 'Achadinho',
    datePublished: '2026-01-15',
    dateFormatted: '15 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 8.6,
    popularity: 85,
    summary:
      'Toda a ergonomia real do DualSense com tela Full HD ampla para jogar o seu PS5 pela rede Wi-Fi sem disputar a televisão da sala.',
    verdict:
      'Compra muito satisfatória para donos de PS5 com boa rede Wi-Fi doméstica que dividem a TV principal com a família.',
    idealFor: 'Jogadores de PS5 que desejam jogar na cama, varanda ou escritório com conforto total.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48HuCQy',
    originalPostPath: '/reprodutor-remoto-playstation-portal-vale-cada-centavo/',
    coverStatus: 'plate',
    plateVariant: 'console-handheld',
    plateSubtitle: 'Remote Play · DualSense',
    keywords: ['playstation', 'portal', 'ps5', 'remote play', 'games'],
    contextualTerms: ['PlayStation Portal'],
    paragraphs: [
      'O PlayStation Portal entrega a experiência exata do PS5 Slim Digital — incluindo gatilhos adaptáveis e feedback tátil do DualSense — em uma tela grande na palma das mãos.',
      'Em uma rede Wi-Fi 5 GHz bem posicionada e com o console conectado via cabo Ethernet, a resposta é surpreendentemente estável para jogos de campanha e RPGs.',
    ],
    highlights: [
      'Ergonomia idêntica ao DualSense oficial',
      'Gatilhos adaptáveis preservados no formato portátil',
      'Libera a TV principal da casa imediatamente',
    ],
    pros: [
      'Pegada extremamente confortável',
      'Tela grande e nítida para legendas',
      'Integração nativa rápida com o PS5',
    ],
    cons: [
      'Depende da qualidade da conexão Wi-Fi',
      'Não executa jogos localmente sem console/nuvem',
    ],
    specs: [
      { label: 'Função', value: 'Reprodutor remoto para PS5' },
      { label: 'Controle', value: 'DualSense integrado' },
      { label: 'Conectividade', value: 'Wi-Fi (recomendado 5 GHz)' },
    ],
    usageTips:
      'Conectar o PS5 ao roteador via cabo Ethernet reduz drasticamente a latência no streaming local.',
  },
  {
    id: 'nintendo-switch-bundle',
    slug: 'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
    indexLabel: '17',
    authorId: AUTHOR_ID,
    title: 'Nintendo Switch Bundle Super Mario Bros. Wonder: Diversão imediata para a família',
    shortTitle: 'Nintendo Switch + Mario Wonder',
    category: 'Games',
    kind: 'Achadinho',
    datePublished: '2026-01-14',
    dateFormatted: '14 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.0,
    popularity: 87,
    summary:
      'Console híbrido com controles Joy-Con neon, um dos melhores jogos de plataforma da década incluso e 3 meses de Nintendo Switch Online.',
    verdict:
      'O pacote mais completo para presentear ou começar no universo Nintendo com jogo cooperativo local já liberado.',
    idealFor: 'Famílias, casais e fãs de jogos portáteis e multiplayer no sofá.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4aTziEb',
    originalPostPath: '/nintendo-switch-bundle-super-mario-wonder-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'switch-joy',
    plateSubtitle: 'Console + Wonder + 3m Online',
    keywords: ['nintendo', 'switch', 'mario', 'games', 'bundle', 'portatil'],
    contextualTerms: ['Nintendo Switch Bundle', 'Nintendo Switch'],
    paragraphs: [
      'O Nintendo Switch continua imbatível na proposta híbrida: sair da TV para o modo portátil em segundos e destacar os Joy-Con para jogar com amigos em qualquer lugar.',
      'Este pacote inclui Super Mario Bros. Wonder e 3 meses de assinatura online — alternativa bem diferente e mais familiar em relação ao foco gráfico 4K do PS5 Slim Digital.',
    ],
    highlights: [
      'Inclui Super Mario Bros. Wonder no pacote',
      '3 meses de Nintendo Switch Online inclusos',
      'Joy-Con neon versáteis para dois jogadores',
    ],
    pros: [
      'Pronto para jogar em grupo logo ao abrir a caixa',
      'Catálogo exclusivo vasto e atemporal',
      'Ótimo custo-benefício do bundle completo',
    ],
    cons: [
      'Hardware focado em gameplay, não em 4K fotorrealista',
      'Jogos físicos adicionais raramente entram em grandes descontos',
    ],
    specs: [
      { label: 'Modos', value: 'TV, portátil e semiportátil' },
      { label: 'Jogo incluso', value: 'Super Mario Bros. Wonder' },
      { label: 'Assinatura', value: '3 meses Switch Online' },
    ],
    usageTips:
      'Adicione uma película de vidro simples e um cartão microSD de 128 GB para organizar os downloads.',
  },
  {
    id: 'asus-tuf-gaming-a15',
    slug: 'notebook-asus-tuf-gaming-a15-e-bom-mesmo',
    indexLabel: '18',
    authorId: AUTHOR_ID,
    title: 'Notebook ASUS TUF Gaming A15: Robustez militar e desempenho confiável',
    shortTitle: 'ASUS TUF Gaming A15',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-17',
    dateFormatted: '17 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '6 min',
    rating: 9.0,
    popularity: 84,
    summary:
      'Chassi com durabilidade reforçada, teclado confortável e hardware voltado para aguentar horas seguidas de jogos e tarefas acadêmicas.',
    verdict:
      'Boa alternativa para quem valoriza construção resistente e refrigeração consistente em notebooks intermediários-avançados.',
    idealFor: 'Gamers e estudantes que transportam o notebook diariamente na mochila.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48LvvaR',
    originalPostPath: '/notebook-asus-tuf-gaming-a15-e-bom-mesmo/',
    coverStatus: 'plate',
    plateVariant: 'laptop-tuf',
    plateSubtitle: 'Linha TUF · 15,6"',
    keywords: ['asus', 'tuf', 'notebook', 'gamer', 'tech'],
    contextualTerms: ['ASUS TUF Gaming A15'],
    paragraphs: [
      'A família TUF Gaming consolidou reputação pela durabilidade acima da média. O acesso direto para upgrade de memória RAM e SSD prolonga a vida útil do investimento — compare com o Lenovo LOQ-e e o Acer Nitro V15 para definir seu orçamento.',
    ],
    highlights: [
      'Construção robusta pensada para transporte diário',
      'Sistema térmico eficiente em longas sessões',
      'Fácil upgrade de RAM e SSD',
    ],
    pros: [
      'Durabilidade superior a modelos básicos',
      'Bom conforto de digitação',
      'Margem de expansão futura',
    ],
    cons: [
      'Peso maior que o de ultrabooks',
      'Fonte robusta ocupa espaço na mochila',
    ],
    specs: [
      { label: 'Linha', value: 'ASUS TUF Gaming' },
      { label: 'Tela', value: '15,6" antirreflexo' },
      { label: 'Upgrade', value: 'RAM e SSD expansíveis' },
    ],
    usageTips:
      'Use o modo silencioso do Armoury Crate em reuniões e ative o perfil de desempenho apenas nos jogos.',
  },
  {
    id: 'intercomunicador-mcsb-y10',
    slug: 'intercomunicador-mcsb-y10-vale-a-pena',
    indexLabel: '19',
    authorId: AUTHOR_ID,
    title: 'Intercomunicador MCSB Y10 para capacete: Som claro e proteção contra chuva',
    shortTitle: 'Intercomunicador MCSB Y10',
    category: 'Tech',
    kind: 'Achadinho',
    datePublished: '2026-01-11',
    dateFormatted: '11 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 8.7,
    popularity: 78,
    summary:
      'Áudio nítido para navegação GPS e chamadas no capacete, emparelhamento multiponto, resistência à água e boa bateria.',
    verdict:
      'Acessório prático e acessível para quem pilota diariamente na cidade ou em viagens curtas de moto.',
    idealFor: 'Motociclistas que precisam ouvir instruções de mapa e atender chamadas com segurança.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/44NTJ1I',
    originalPostPath: '/intercomunicador-mcsb-y10-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'intercom',
    plateSubtitle: 'Bluetooth · À prova d’água',
    keywords: ['intercomunicador', 'capacete', 'moto', 'bluetooth', 'tech'],
    contextualTerms: ['Intercomunicador MCSB Y10'],
    paragraphs: [
      'Para quem depende de GPS no trânsito urbano, o MCSB Y10 traz ganho imediato de segurança ao eliminar a necessidade de olhar para a tela. Oferece vedação contra chuva e emparelhamento multiponto.',
    ],
    highlights: [
      'Resistente à água para pilotagem na chuva',
      'Emparelhamento multiponto Bluetooth',
      'Áudio claro para GPS e chamadas',
    ],
    pros: [
      'Ótimo custo-benefício para uso diário',
      'Instalação simples em diferentes capacetes',
      'Autonomia sólida para jornadas inteiras',
    ],
    cons: [
      'Não substitui fones de isolamento para música em alta fidelidade',
    ],
    specs: [
      { label: 'Uso', value: 'Capacete (motociclistas)' },
      { label: 'Conexão', value: 'Bluetooth multiponto' },
      { label: 'Proteção', value: 'À prova d’água' },
    ],
    usageTips:
      'Posicione os alto-falantes exatamente alinhados aos ouvidos dentro do forro para manter o volume baixo e claro.',
  },
  {
    id: 'fogao-electrolux-preto',
    slug: 'fogao-electrolux-preto-e-bom-mesmo',
    indexLabel: '20',
    authorId: AUTHOR_ID,
    title: 'Fogão Electrolux Preto: Acabamento moderno e eficiência na cozinha',
    shortTitle: 'Fogão Electrolux Preto',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-12',
    dateFormatted: '12 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 8.8,
    popularity: 80,
    summary:
      'Visual contemporâneo em acabamento preto, chamas potentes e boa facilidade de limpeza para compor cozinhas planejadas ou compactas.',
    verdict:
      'Excelente combinação estética e funcional para renovar a cozinha sem investir em cooktop e forno embutido separados.',
    idealFor: 'Quem busca um fogão de piso com visual atual e ótimo desempenho de forno.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4aTzcMP',
    originalPostPath: '/fogao-electrolux-preto-e-bom-mesmo/',
    coverStatus: 'plate',
    plateVariant: 'stove',
    plateSubtitle: 'Acabamento preto · Forno',
    keywords: ['fogao', 'electrolux', 'preto', 'cozinha', 'casa'],
    contextualTerms: ['Fogão Electrolux Preto'],
    paragraphs: [
      'O Fogão Electrolux Preto conversa muito bem com bancadas claras e outros eletros da mesma marca, como a Geladeira Electrolux 480L e a AirFryer Electrolux 12L.',
    ],
    highlights: [
      'Estética moderna em acabamento preto',
      'Fácil higienização diária',
      'Forno espaçoso para receitas de família',
    ],
    pros: [
      'Visual de destaque em cozinhas modernas',
      'Bom equilíbrio de chamas',
      'Marca com ampla rede de assistência técnica',
    ],
    cons: [
      'Acabamento escuro evidencia respingos e poeira mais rápido',
    ],
    specs: [
      { label: 'Marca', value: 'Electrolux' },
      { label: 'Acabamento', value: 'Preto' },
      { label: 'Categoria', value: 'Fogão de piso' },
    ],
    usageTips:
      'Use pano de microfibra levemente umedecido e detergente neutro após esfriar para evitar riscos.',
  },
  {
    id: 'philco-12000btus',
    slug: 'philco-12000btus-vale-a-pena',
    indexLabel: '21',
    authorId: AUTHOR_ID,
    title: 'Ar-Condicionado Portátil Philco 12.000 BTUs: Alívio rápido sem quebrar parede',
    shortTitle: 'Philco Portátil 12.000 BTUs',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-13',
    dateFormatted: '13 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 8.6,
    popularity: 83,
    summary:
      '12.000 BTUs de resfriamento móvel com controle remoto, filtro antibacteriano e rodinhas para levar entre sala, home office e quarto.',
    verdict:
      'Solução salvadora para apartamentos alugados ou prédios onde a instalação de split não é permitida.',
    idealFor: 'Quem mora de aluguel e enfrenta ondas de calor no quarto ou escritório.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4s4aZJW',
    originalPostPath: '/philco-12000btus-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'ac-portable',
    plateSubtitle: '12.000 BTUs · Portátil',
    keywords: ['ar-condicionado', 'philco', 'portatil', '12000 btus', 'casa'],
    contextualTerms: ['Ar-Condicionado Portátil Philco 12.000 BTUs', 'Philco 12.000 BTUs'],
    paragraphs: [
      'Sem exigir obra ou autorização de condomínio, o portátil de 12.000 BTUs da Philco resolve o calor intenso em cômodos médios. É excelente parceiro para noites de sono mais frescas ao lado do Colchão Casal Emma.',
    ],
    highlights: [
      '12.000 BTUs de potência de refrigeração',
      'Controle remoto e filtro antibacteriano',
      'Mobilidade simples entre cômodos',
    ],
    pros: [
      'Dispensa obra e instalação estrutural',
      'Pode acompanhar você em mudanças de imóvel',
      'Fácil acesso ao filtro para limpeza',
    ],
    cons: [
      'Mais audível que modelos split tradicionais',
      'Exige duto de exaustão posicionado em janela próxima',
    ],
    specs: [
      { label: 'Capacidade', value: '12.000 BTUs' },
      { label: 'Tipo', value: 'Portátil com controle remoto' },
      { label: 'Filtragem', value: 'Antibacteriano' },
    ],
    usageTips:
      'Vede bem a régua da janela ao redor do duto de saída para evitar entrada de ar quente e melhorar o rendimento.',
  },
  {
    id: 'lava-e-seca-philco-11kg',
    slug: 'lava-e-seca-philco-11kg-vale-a-pena',
    indexLabel: '22',
    authorId: AUTHOR_ID,
    title: 'Lava e Seca Philco 11kg Inverter: 16 programas e economia na lavanderia',
    shortTitle: 'Lava e Seca Philco 11kg',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-10',
    dateFormatted: '10 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 8.7,
    popularity: 82,
    summary:
      'Motor Inverter econômico, 16 ciclos automáticos e boa capacidade para apartamentos com área de serviço compacta.',
    verdict:
      'Uma escolha prática e competitiva para centralizar lavagem e secagem sem comprometer espaço em apartamentos.',
    idealFor: 'Casais e famílias em apartamentos sem varal espaçoso ou em regiões úmidas.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4oZZmkE',
    originalPostPath: '/lava-e-seca-philco-11kg-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'washer-dryer',
    plateSubtitle: '11 kg · Inverter · 16 programas',
    keywords: ['lava e seca', 'philco', 'inverter', 'lavanderia', 'casa'],
    contextualTerms: ['Lava e Seca Philco 11kg'],
    paragraphs: [
      'Para quem mora em apartamento, centralizar lavagem e secagem economiza espaço e resolve semanas chuvosas. A Philco entrega motor Inverter silencioso e 16 programas automáticos para diferentes tecidos.',
    ],
    highlights: [
      'Motor Inverter mais silencioso e econômico',
      '16 programas de lavagem e secagem',
      'Capacidade de 11 kg para uso residencial',
    ],
    pros: [
      'Ótimo custo-benefício na faixa de 11 kg',
      'Design frontal moderno com ciclos variados',
      'Praticidade real em regiões úmidas',
    ],
    cons: [
      'Capacidade de secagem é menor que a de lavagem',
      'Ciclos completos levam mais tempo',
    ],
    specs: [
      { label: 'Capacidade', value: '11 kg' },
      { label: 'Motor', value: 'Inverter' },
      { label: 'Programas', value: '16 opções' },
    ],
    usageTips:
      'Retire os parafusos de transporte antes do primeiro uso e limpe o filtro de fiapos mensalmente.',
  },
  {
    id: 'liquidificador-philips-walita',
    slug: 'liquidificador-philips-walita-serie-5000-vale-a-pena-2',
    indexLabel: '23',
    authorId: AUTHOR_ID,
    title: 'Liquidificador Philips Walita Série 5000: Praticidade e força no uso diário',
    shortTitle: 'Philips Walita Série 5000',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-09',
    dateFormatted: '09 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 8.8,
    popularity: 79,
    summary:
      'Acabamento sólido, motor potente para gelo e polpas congeladas e limpeza simples para facilitar receitas do café da manhã ao jantar.',
    verdict:
      'Um eletroportátil confiável para quem cansou de liquidificadores frágeis e quer desempenho consistente por anos.',
    idealFor: 'Quem prepara vitaminas, molhos, massas leves e gelo triturado diariamente.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/4i3gFPH',
    originalPostPath: '/liquidificador-philips-walita-serie-5000-vale-a-pena-2/',
    coverStatus: 'plate',
    plateVariant: 'blender',
    plateSubtitle: 'Cozinha · Série 5000',
    keywords: ['liquidificador', 'philips walita', 'cozinha', 'eletroportatil'],
    contextualTerms: ['Philips Walita Série 5000'],
    paragraphs: [
      'A Série 5000 ocupa o ponto ideal entre preço acessível e robustez. Combina perfeitamente na bancada com a Airfryer Philips Walita Série 1000 XL para agilizar preparos saudáveis no dia a dia.',
    ],
    highlights: [
      'Construção confiável da linha Série 5000',
      'Tritura ingredientes densos e bebidas geladas',
      'Fácil montagem e higienização diária',
    ],
    pros: [
      'Excelente durabilidade e reposição de peças',
      'Bom equilíbrio entre potência e estabilidade',
      'Trava de segurança prática',
    ],
    cons: [
      'Ruído típico de motores potentes no máximo',
      'Confira a voltagem correta (127 V ou 220 V)',
    ],
    specs: [
      { label: 'Linha', value: 'Philips Walita Série 5000' },
      { label: 'Uso indicado', value: 'Sucos, massas, molhos e gelo' },
    ],
    usageTips:
      'Adicione sempre líquidos primeiro na jarra antes dos ingredientes congelados.',
  },
  {
    id: 'oral-b-io2',
    slug: 'escova-de-dente-eletrica-oral-b-io2-vale-a-pena',
    indexLabel: '24',
    authorId: AUTHOR_ID,
    title: 'Escova de Dente Elétrica Oral-B iO2: Vale migrar para a tecnologia iO?',
    shortTitle: 'Oral-B iO2',
    category: 'Cuidados',
    kind: 'Review',
    datePublished: '2026-01-11',
    dateFormatted: '11 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 9.1,
    popularity: 83,
    summary:
      'Limpeza suave e profunda com microvibrações, sensor de pressão para proteger a gengiva e operação simples com apenas um botão.',
    verdict:
      'A forma mais acessível de experimentar a tecnologia iO da Oral-B com impacto imediato na sensação de limpeza diária.',
    idealFor: 'Quem tem gengivas sensíveis ou está saindo da escova manual.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48g62FY',
    originalPostPath: '/escova-de-dente-eletrica-oral-b-io2-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'toothbrush',
    plateSubtitle: 'Cuidado bucal · Série iO',
    keywords: ['oral-b', 'escova eletrica', 'higiene', 'cuidados'],
    contextualTerms: ['Oral-B iO2', 'Escova Elétrica Oral-B iO2'],
    paragraphs: [
      'A Oral-B iO2 simplifica os recursos premium da série em um corpo acessível, trazendo sensor de pressão automático para proteger a gengiva e temporizador integrado de dois minutos.',
    ],
    highlights: [
      'Sensor de pressão automático para proteção da gengiva',
      'Temporizador de 2 minutos por quadrantes',
      'Cabeça redonda com microvibrações suaves',
    ],
    pros: [
      'Adaptação imediata e intuitiva',
      'Sensação de limpeza muito superior à manual',
      'Porta de entrada acessível para a linha iO',
    ],
    cons: [
      'Refis iO custam mais que escovas comuns',
    ],
    specs: [
      { label: 'Tecnologia', value: 'Oral-B iO (microvibrações)' },
      { label: 'Segurança', value: 'Sensor automático de pressão' },
      { label: 'Temporizador', value: '2 minutos integrados' },
    ],
    usageTips:
      'Deslize suavemente dente a dente sem fazer força — deixe a vibração realizar a limpeza.',
  },
  {
    id: 'gillette-mach3-sensitive',
    slug: 'gillette-mach3-sensitive-uma-carga-indispensavel',
    indexLabel: '25',
    authorId: AUTHOR_ID,
    title: 'Gillette Mach3 Sensitive: Conforto real para peles sensíveis no dia a dia',
    shortTitle: 'Gillette Mach3 Sensitive',
    category: 'Cuidados',
    kind: 'Achadinho',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '3 min',
    rating: 8.7,
    popularity: 77,
    summary:
      'Lâminas mais precisas com fita lubrificante pensada para reduzir irritações no barbear diário com excelente durabilidade por carga.',
    verdict:
      'Escolha clássica e confiável para comprar em kits promocionais na Amazon e economizar ao longo do ano.',
    idealFor: 'Quem busca barbear rente com menos vermelhidão sem pagar preço de cartuchos de 5 lâminas.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/3KRgBXo',
    originalPostPath: '/gillette-mach3-sensitive-uma-carga-indispensavel/',
    coverStatus: 'plate',
    plateVariant: 'razor',
    plateSubtitle: 'Cuidado diário · Refil',
    keywords: ['gillette', 'mach3', 'barbear', 'cuidados', 'pele sensivel'],
    contextualTerms: ['Gillette Mach3 Sensitive'],
    paragraphs: [
      'Quando o assunto é custo por barbear, os refis Mach3 Sensitive continuam entregando ótima relação entre conforto de deslize e durabilidade da lâmina.',
    ],
    highlights: [
      'Desenvolvida especialmente para peles sensíveis',
      'Fita lubrificante de deslize suave',
      'Compatível com toda a linha de cabos Mach3',
    ],
    pros: [
      'Reduz irritações comparado a descartáveis simples',
      'Excelente custo em pacotes maiores',
      'Fácil de encontrar reposição',
    ],
    cons: [
      'Rende menos cortes ultra-rentes que versões de 5 lâminas',
    ],
    specs: [
      { label: 'Linha', value: 'Gillette Mach3 Sensitive' },
      { label: 'Perfil', value: 'Peles sensíveis / uso diário' },
    ],
    usageTips:
      'Enxágue as lâminas apenas em água corrente e deixe secar naturalmente para prolongar o fio.',
  },
  {
    id: 'fralda-huggies-supreme-care',
    slug: 'fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026',
    indexLabel: '26',
    authorId: AUTHOR_ID,
    title: 'Fralda Huggies Supreme Care M (196 unidades): Economia real para a rotina noturna',
    shortTitle: 'Huggies Supreme Care M 196un',
    category: 'Bebê',
    kind: 'Review',
    datePublished: '2026-01-21',
    dateFormatted: '21 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '5 min',
    rating: 9.3,
    popularity: 90,
    summary:
      'Tecnologia Xtra-Flex, canais de rápida absorção e proteção noturna dupla no pacote econômico com 196 unidades.',
    verdict:
      'Uma das compras recorrentes mais vantajosas para famílias que buscam segurança durante o sono e menor custo por tira.',
    idealFor: 'Pais e cuidadores que preferem comprar em maior volume para reduzir o preço unitário.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://www.amazon.com.br/dp/B0BFXJ12QQ?tag=reidasprom034-20',
    originalPostPath: '/fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026/',
    coverStatus: 'plate',
    plateVariant: 'baby-huggies',
    plateSubtitle: 'Tamanho M · 196 unidades',
    keywords: ['fralda', 'huggies', 'bebe', 'tamanho m', 'noturna'],
    contextualTerms: ['Huggies Supreme Care'],
    paragraphs: [
      'A métrica que importa no orçamento mensal é o custo por unidade somado à segurança durante a madrugada. Para viagens e bolsa de passeio, vale combinar com o pacote menor da Turma da Mônica Baby Jumbo M.',
    ],
    highlights: [
      'Pacote econômico com 196 unidades tamanho M',
      'Tecnologia Xtra-Flex que se adapta aos movimentos',
      'Alta absorção voltada para proteção noturna',
    ],
    pros: [
      'Custo por tira competitivo nas promoções da Amazon',
      'Bom ajuste na cintura e toque confortável',
      'Excelente desempenho contra vazamentos noturnos',
    ],
    cons: [
      'Pacote grande ocupa bastante espaço no armário',
    ],
    specs: [
      { label: 'Tamanho', value: 'M' },
      { label: 'Quantidade', value: '196 unidades' },
      { label: 'Diferencial', value: 'Tecnologia Xtra-Flex' },
    ],
    usageTips:
      'Verifique se as barreiras laterais ficaram voltadas para fora após fechar as abas elásticas.',
  },
  {
    id: 'fralda-turma-da-monica-baby',
    slug: 'fralda-turma-da-monica-baby-a-melhor-para-bebes-em-2026-review-e-dicas-de-uso',
    indexLabel: '27',
    authorId: AUTHOR_ID,
    title: 'Fralda Turma da Mônica Baby Jumbo M (28 unidades): Vale a pena no dia a dia?',
    shortTitle: 'Turma da Mônica Baby M 28un',
    category: 'Bebê',
    kind: 'Guia',
    datePublished: '2026-01-29',
    dateFormatted: '29 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '4 min',
    rating: 8.8,
    popularity: 81,
    summary:
      'Pacote Jumbo prático para testar adaptação de pele ou levar na bolsa de passeio, com bom conforto térmico e preço acessível.',
    verdict:
      'Excelente opção prática de volume menor para testar o ajuste no bebê ou complementar o estoque mensal com economia.',
    idealFor: 'Pais que desejam testar a marca antes de comprar fardos grandes ou abastecer a mala de viagem.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://www.amazon.com.br/dp/B099KXW911?tag=reidasprom034-20',
    originalPostPath: '/fralda-turma-da-monica-baby-a-melhor-para-bebes-em-2026-review-e-dicas-de-uso/',
    coverStatus: 'plate',
    plateVariant: 'baby-monica',
    plateSubtitle: 'Tamanho M · 28 unidades',
    keywords: ['fralda', 'turma da monica', 'bebe', 'tamanho m', 'jumbo'],
    contextualTerms: ['Turma da Mônica Baby Jumbo M', 'Turma da Mônica Baby'],
    paragraphs: [
      'Ideal para testar adaptação ou abastecer a bolsa de passeio. Para o estoque mensal econômico da noite, compare com o fardo de 196 unidades da Huggies Supreme Care.',
    ],
    highlights: [
      'Embalagem prática com 28 unidades tamanho M',
      'Boa opção de teste antes de fardos grandes',
      'Conforto leve pensado para a rotina diurna',
    ],
    pros: [
      'Preço de entrada acessível',
      'Fácil de levar na mochila de passeio',
      'Toque macio e estampas lúdicas',
    ],
    cons: [
      'Custo por tira ligeiramente acima de fardos econômicos',
    ],
    specs: [
      { label: 'Tamanho', value: 'M' },
      { label: 'Quantidade', value: '28 unidades (Jumbo)' },
      { label: 'Indicação', value: 'Dia a dia e viagens' },
    ],
    usageTips:
      'Mantenha o pacote Jumbo na mochila de passeio e reserve o fardo grande para o trocador principal.',
  },
];

export const HERO_REVIEW = REVIEWS.find((r) => r.hero) ?? REVIEWS[0];

export const COMPARISON_GROUPS = [
  {
    id: 'games',
    label: 'Games',
    slugs: [
      'ps5-slim-digital-vale-a-pena',
      'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
      'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    ],
  },
  {
    id: 'tech',
    label: 'Tech & Celulares',
    slugs: [
      'iphone-15-rosa-o-que-voce-precisa-saber',
      'motorola-edge-60-pro-vale-a-pena',
      'acer-nitro-v15-review-completo-vale-a-pena',
      'airpods-4-com-cancelamento-ativo-de-ruido-vale-a-pena',
      'notebook-lenovo-loq-e-15iax9e-vale-a-pena',
    ],
  },
  {
    id: 'casa',
    label: 'Casa & Família',
    slugs: [
      'airfryer-electrolux-12l-por-rita-lobo-review-completa',
      'airfryer-philips-walita-serie-1000-xl-review-completa',
      'colchao-casal-emma-original-vale-a-pena',
      'geladeira-electrolux-480l-vale-a-pena',
      'fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026',
    ],
  },
] as const;
