import type { ProductCategory } from './site';

export type PlateVariant =
  | 'console-handheld'
  | 'switch-joy'
  | 'laptop-tuf'
  | 'streaming-stick'
  | 'washer-dryer'
  | 'blender'
  | 'toothbrush'
  | 'baby-huggies'
  | 'baby-monica';

export interface SpecItem {
  label: string;
  value: string;
}

export interface ReviewItem {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  shortTitle: string;
  category: ProductCategory;
  kind: 'Review' | 'Achadinho' | 'Guia';
  datePublished: string;
  dateFormatted: string;
  readTime: string;
  rating: number;
  popularity: number;
  summary: string;
  verdict: string;
  idealFor: string;
  storeName: string;
  affiliateUrl: string;
  originalPostPath: string;
  image?: string;
  imageAlt?: string;
  plateVariant?: PlateVariant;
  plateSubtitle?: string;
  featured?: boolean;
  hero?: boolean;
  paragraphs: string[];
  highlights: string[];
  pros: string[];
  cons: string[];
  specs: SpecItem[];
  usageTips: string;
}

/**
 * Acervo reconstruído a partir de https://reidaspromocoes.com.br/
 * Mantém exatamente os links de afiliado reais coletados no arquivo de 18/02/2026.
 */
export const REVIEWS: ReviewItem[] = [
  {
    id: 'ps5-slim-digital',
    slug: 'ps5-slim-digital-vale-a-pena',
    indexLabel: '01',
    title: 'PlayStation 5 Slim Digital: Vale a pena o pacote com dois jogos em 2026?',
    shortTitle: 'PS5 Slim Digital 825GB',
    category: 'Games',
    kind: 'Review',
    datePublished: '2026-01-13',
    dateFormatted: '13 jan 2026',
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
    image: '/src/assets/images/hero_ps5_slim_1798433179329.jpg',
    imageAlt: 'Console minimalista branco de nova geração ao lado do controle sem fio sobre pedra travertino',
    hero: true,
    featured: true,
    paragraphs: [
      'O PlayStation 5 Slim Digital consolida o amadurecimento desta geração de consoles. Mais compacto na estante e mais silencioso em longas sessões, o modelo entrega exatamente a mesma potência gráfica da versão com leitor, eliminando espaço físico desnecessário para quem já compra jogos online.',
      'O grande diferencial desta oferta específica está no pacote fechado com ASTRO BOT e Gran Turismo 7. Enquanto o primeiro é uma vitrine absoluta das capacidades do controle DualSense, o segundo garante centenas de horas de precisão automotiva em 4K e alta taxa de quadros.',
      'Na prática do dia a dia, o SSD de 825 GB reduz drasticamente as telas de carregamento e permite alternar entre títulos com fluidez. Caso no futuro você sinta falta de mídia física, o chassi Slim aceita o acoplamento do leitor de disco oficial vendido separadamente.',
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
    usageTips:
      'Se você assina a PS Plus, vale configurar o download automático em modo de repouso e ativar o gerenciamento de espaço para jogos menos usados. Um SSD NVMe M.2 com dissipador pode ser instalado em poucos minutos no futuro.',
  },
  {
    id: 'acer-nitro-v15',
    slug: 'acer-nitro-v15-review-completo-vale-a-pena',
    indexLabel: '02',
    title: 'Acer Nitro V15 com Core i9 e RTX 4060: Potência real para jogos e criação',
    shortTitle: 'Acer Nitro V15 (i9 + RTX 4060)',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-19',
    dateFormatted: '19 jan 2026',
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
    image: '/src/assets/images/review_acer_nitro_1798433180010.jpg',
    imageAlt: 'Notebook gamer preto fosco sobre mesa de concreto minimalista com iluminação lateral',
    featured: true,
    paragraphs: [
      'A linha Nitro V15 mudou de patamar quando abandonou linhas excessivamente agressivas em favor de um acabamento mais limpo e discreto. Sob a tampa minimalista, a configuração com processador Intel Core i9 e GPU NVIDIA GeForce RTX 4060 entrega folga notável tanto para jogos atuais quanto para timelines pesadas de edição.',
      'Com DLSS 3 e geração de quadros disponíveis na arquitetura Ada Lovelace, títulos exigentes rodam em taxas estáveis sem sacrificar qualidade visual. Para quem trabalha com Adobe Premiere, DaVinci Resolve ou modelagem 3D, a aceleração por hardware encurta significativamente os tempos de exportação.',
      'A refrigeração dupla mantém os relógios sustentados em tarefas longas, embora o ruído das ventoinhas aumente no modo de desempenho máximo — comportamento esperado em um notebook fino de alto TDP.',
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
      'Para extrair o melhor da RTX 4060 em jogos e renderização, utilize o notebook conectado à tomada sobre uma superfície rígida ou suporte inclinado que libere a entrada de ar inferior.',
  },
  {
    id: 'motorola-edge-60-pro',
    slug: 'motorola-edge-60-pro-vale-a-pena',
    indexLabel: '03',
    title: 'Motorola Edge 60 Pro 5G: Bateria de 6000 mAh, tela Quad-Curve e câmera Sony',
    shortTitle: 'Motorola Edge 60 Pro 5G',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-16',
    dateFormatted: '16 jan 2026',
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
    image: '/src/assets/images/review_motorola_edge_1798433180470.jpg',
    imageAlt: 'Smartphone ultrafino de bordas curvas com acabamento texturizado e módulo de três câmeras sobre pedra clara',
    featured: true,
    paragraphs: [
      'A Motorola acertou em cheio ao atacar o ponto mais crítico de quem usa o celular para trabalho e lazer: autonomia. Os 6000 mAh do Edge 60 Pro entregam um dia inteiro de uso intenso com ampla margem — e em dias moderados chegam tranquilamente ao segundo dia.',
      'Quando a bateria finalmente precisa ser recarregada, o sistema TurboPower de 90 W recupera dezenas de pontos percentuais em poucos minutos. Já o conjunto fotográfico com sensor Sony de 50 MP mostra evolução clara no alcance dinâmico e no controle de ruído em ambientes noturnos.',
      'A tela Quad-Curve de 6,7 polegadas eleva a sensação de sofisticação nas mãos, enquanto as certificações IP68 e IP69 trazem tranquilidade real contra respingos, chuva e imersões acidentais.',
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
      'Desempenho fotográfico sólido em luz natural e noturna',
    ],
    cons: [
      'Bordas curvas exigem cuidado extra na escolha da película protetora',
      'Aparato fotográfico ultrawide/zoom não compete diretamente com topos de linha muito mais caros',
    ],
    specs: [
      { label: 'Tela', value: 'Quad-Curve 6,7"' },
      { label: 'Câmera principal', value: 'Sony 50 MP' },
      { label: 'Bateria', value: '6000 mAh' },
      { label: 'Carregamento', value: 'TurboPower 90 W' },
      { label: 'Proteção', value: 'IP68 / IP69' },
    ],
    usageTips:
      'Use o carregador original na tomada para manter as curvas térmicas seguras do TurboPower 90 W e ative a otimização de carga noturna nas configurações de bateria.',
  },
  {
    id: 'iphone-15-rosa',
    slug: 'iphone-15-rosa-o-que-voce-precisa-saber',
    indexLabel: '04',
    title: 'iPhone 15 Rosa: Ainda é o iPhone de entrada mais inteligente para comprar?',
    shortTitle: 'iPhone 15 Rosa',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    readTime: '5 min',
    rating: 9.4,
    popularity: 96,
    summary:
      'Com Dynamic Island, porta USB-C universal, câmera principal de 48 MP e acabamento em vidro fosco colorido, o iPhone 15 segue extremamente competitivo.',
    verdict:
      'A melhor porta de entrada custo-benefício no ecossistema Apple para quem quer câmera confiável, vídeo de referência e anos de atualizações garantidas.',
    idealFor: 'Quem busca um iPhone moderno com USB-C e ótima revenda sem pagar preço de lançamento Pro.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48Xf2z4',
    originalPostPath: '/iphone-15-rosa-o-que-voce-precisa-saber/',
    image: '/src/assets/images/review_iphone_15_1798433181700.jpg',
    imageAlt: 'Smartphone rosa claro em alumínio e vidro fosco sobre bancada de mármore branco iluminada por janela',
    featured: true,
    paragraphs: [
      'A adoção do USB-C e da Dynamic Island na linha padrão transformou o iPhone 15 no salto mais relevante entre gerações recentes da Apple. No acabamento Rosa, a cor é integrada diretamente ao vidro traseiro fosco, resultando em um toque suave e visual bem menos suscetível a marcas de dedo.',
      'A câmera principal de 48 MP trouxe ganho real em nitidez e permite retratos com zoom de 2x de qualidade óptica recortada, resolvendo praticamente todas as situações cotidianas com a consistência de vídeo que ainda diferencia o iPhone.',
      'Mesmo com opções mais novas na vitrine, quando aparece em promoção verificada, o iPhone 15 entrega longevidade de atualizações do iOS, brilho excelente ao ar livre e valor de revenda elevado no mercado brasileiro.',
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
      { label: 'Segurança', value: 'Face ID e Ceramic Shield' },
    ],
    usageTips:
      'Para aproveitar ao máximo a câmera de 48 MP sem lotar a memória interna, mantenha a captura padrão em 24 MP e reserve o modo máximo para viagens e fotos que você pretende ampliar.',
  },
  {
    id: 'colchao-emma-original',
    slug: 'colchao-casal-emma-original-vale-a-pena',
    indexLabel: '05',
    title: 'Colchão Casal Emma Original (138×188 cm): Conforto ortopédico e 10 anos de garantia',
    shortTitle: 'Colchão Casal Emma Original',
    category: 'Casa',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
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
    image: '/src/assets/images/review_emma_mattress_1798433182029.jpg',
    imageAlt: 'Quarto minimalista iluminado com colchão de espuma macio e roupa de cama de linho branco em base de carvalho',
    featured: true,
    paragraphs: [
      'O Emma Original ganhou popularidade no Brasil por resolver duas reclamações frequentes de quem dorme em casal: o afundamento descontrolado e a transferência de movimento durante a madrugada. Sua combinação de camadas distribui o peso corporal de modo uniforme e mantém a coluna alinhada.',
      'A camada superior de espuma Airgocell favorece a respirabilidade em noites quentes, enquanto a base de alta densidade sustenta ombros e quadris sem perder firmeza ao longo dos anos.',
      'Outro ponto prático é a logística: o colchão chega enrolado e selado a vácuo na caixa, facilitando a subida por elevadores e escadas estreitas antes de recuperar seu formato completo em poucas horas.',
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
      { label: 'Certificação', value: 'Internacional de espumas' },
      { label: 'Capa', value: 'Removível e lavável' },
      { label: 'Entrega', value: 'Compactado a vácuo na caixa' },
    ],
    usageTips:
      'Gire o colchão 180 graus a cada 3 meses nos primeiros dois anos para garantir desgaste completamente uniforme das camadas internas de espuma.',
  },
  {
    id: 'geladeira-electrolux-480l',
    slug: 'geladeira-electrolux-480l-vale-a-pena',
    indexLabel: '06',
    title: 'Geladeira Electrolux 480L Inverter Inox: Espaço de sobra e economia silenciosa',
    shortTitle: 'Geladeira Electrolux 480L Inox',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-12',
    dateFormatted: '12 jan 2026',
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
    image: '/src/assets/images/review_electrolux_fridge_1798433182128.jpg',
    imageAlt: 'Geladeira moderna em aço inox escovado integrada a cozinha minimalista em carvalho claro',
    featured: true,
    paragraphs: [
      'Escolher uma geladeira grande costuma envolver o receio de disparar o consumo mensal de energia. A Electrolux 480L contorna essa preocupação com o compressor Inverter, que regula a velocidade continuamente em vez de ligar e desligar em picos bruscos.',
      'No interior, a distribuição de prateleiras ajustáveis e gavetões preserva melhor frutas e hortaliças durante a semana, acomodando travessas largas e garrafas altas sem malabarismos.',
      'O visual em aço inox traz presença limpa e contemporânea à cozinha, operando com nível de ruído discreto mesmo em apartamentos de planta integrada.',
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
      { label: 'Categoria', value: 'Eletrodoméstico linha branca' },
    ],
    usageTips:
      'Respeite o espaço mínimo de ventilação lateral e traseira recomendado pelo manual para garantir a máxima eficiência energética do compressor Inverter.',
  },
  {
    id: 'roku-streaming-stick',
    slug: 'roku-streaming-stick-review-completo-e-guia-de-compra-2026',
    indexLabel: '07',
    title: 'Roku Streaming Stick HD 2025: A forma mais simples de modernizar qualquer TV',
    shortTitle: 'Roku Streaming Stick HD 2025',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-28',
    dateFormatted: '28 jan 2026',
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
    plateVariant: 'streaming-stick',
    plateSubtitle: 'Streaming HD / FHD · Voz',
    paragraphs: [
      'O Roku Streaming Stick continua sendo a solução mais direta para escapar de sistemas lentos em TVs antigas. Basta plugar na entrada HDMI, conectar ao Wi-Fi e fazer login nos aplicativos que você já utiliza.',
      'Um dos pontos mais elogiados no modelo HD 2025 é o controle remoto com comando de voz e integração com Alexa, Siri e Google Assistente. Isso agiliza a busca por filmes e séries sem digitar letra por letra na tela.',
      'Pelo formato compacto que desaparece atrás do painel, também funciona muito bem como companheiro de viagens: em qualquer hotel ou casa alugada com TV HDMI, sua biblioteca inteira vai junto.',
    ],
    highlights: [
      'Instalação plug-and-play em TVs HD e Full HD via HDMI',
      'Controle remoto com comando de voz (Alexa, Siri e Google)',
      'Interface direta com acesso rápido aos principais streamings e TV ao vivo',
    ],
    pros: [
      'Sistema muito fluido mesmo em hardware compacto',
      'Portátil e simples de levar em viagens',
      'Excelente preço quando comparado a TVs novas',
    ],
    cons: [
      'Versão HD/FHD não é voltada para reprodução 4K HDR nativa',
      'Alguns recursos de voz dependem da configuração de app complementar',
    ],
    specs: [
      { label: 'Resolução', value: 'HD / Full HD (1080p)' },
      { label: 'Assistentes', value: 'Alexa, Siri e Google' },
      { label: 'Conexão', value: 'HDMI + Wi-Fi' },
      { label: 'Formato', value: 'Stick compacto portátil' },
    ],
    usageTips:
      'Use o aplicativo oficial do Roku no celular para ouvir o áudio da TV em fones de ouvido Bluetooth — recurso perfeito para assistir à noite sem incomodar ninguém.',
  },
  {
    id: 'playstation-portal',
    slug: 'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    indexLabel: '08',
    title: 'Reprodutor Remoto PlayStation Portal: Vale cada centavo para quem tem PS5?',
    shortTitle: 'PlayStation Portal',
    category: 'Games',
    kind: 'Achadinho',
    datePublished: '2026-01-15',
    dateFormatted: '15 jan 2026',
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
    plateVariant: 'console-handheld',
    plateSubtitle: 'Remote Play · DualSense',
    paragraphs: [
      'O PlayStation Portal não tenta substituir um console portátil independente — ele faz uma coisa específica com capricho raro: entregar a experiência exata do PS5, incluindo gatilhos adaptáveis e feedback tátil do DualSense, em uma tela grande na palma das mãos.',
      'Para quem divide a sala de estar ou prefere encerrar o dia jogando um RPG na cama antes de dormir, o dispositivo resolve a disputa pela TV imediatamente. Em uma rede Wi-Fi 5 GHz bem posicionada e com o PS5 ligado no cabo Ethernet, a resposta é surpreendentemente estável.',
    ],
    highlights: [
      'Ergonomia idêntica ao DualSense oficial do PlayStation 5',
      'Gatilhos adaptáveis e feedback tátil preservados no formato portátil',
      'Libera a TV da sala enquanto você joga sua biblioteca completa',
    ],
    pros: [
      'Pegada extremamente confortável para longas sessões',
      'Tela grande e nítida para leitura de menus e legendas',
      'Integração nativa rápida com o PS5',
    ],
    cons: [
      'Depende totalmente da qualidade da conexão Wi-Fi',
      'Não executa jogos localmente sem internet/console',
    ],
    specs: [
      { label: 'Função', value: 'Reprodutor remoto para PS5' },
      { label: 'Controle', value: 'DualSense integrado com hápticos' },
      { label: 'Conectividade', value: 'Wi-Fi (recomendado 5 GHz)' },
      { label: 'Saída de áudio', value: 'Alto-falantes + P2 3,5 mm' },
    ],
    usageTips:
      'Conectar o PS5 diretamente ao roteador via cabo de rede Ethernet reduz a latência perceptível e deixa o streaming significativamente mais liso.',
  },
  {
    id: 'nintendo-switch-bundle',
    slug: 'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
    indexLabel: '09',
    title: 'Nintendo Switch Bundle Super Mario Bros. Wonder: Diversão imediata para a família',
    shortTitle: 'Nintendo Switch + Mario Wonder',
    category: 'Games',
    kind: 'Achadinho',
    datePublished: '2026-01-14',
    dateFormatted: '14 jan 2026',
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
    plateVariant: 'switch-joy',
    plateSubtitle: 'Console + Wonder + 3m Online',
    paragraphs: [
      'Mesmo após anos no mercado, o Nintendo Switch continua imbatível na proposta híbrida: sair da TV para o modo portátil em dois segundos e destacar os dois Joy-Con para jogar com amigos em qualquer lugar.',
      'Este bundle agrega ótimo valor porque já acompanha Super Mario Bros. Wonder — aclamado pela criatividade das fases e excelente no cooperativo local — além de 3 meses de assinatura Nintendo Switch Online para explorar clássicos retrô e jogatina em rede.',
    ],
    highlights: [
      'Inclui Super Mario Bros. Wonder no pacote',
      '3 meses de Nintendo Switch Online inclusos',
      'Joy-Con neon versáteis para partidas em até dois jogadores',
    ],
    pros: [
      'Pronto para jogar em grupo logo ao abrir a caixa',
      'Catálogo exclusivo vasto e atemporal',
      'Garantia oficial e excelente custo do bundle completo',
    ],
    cons: [
      'Hardware focado em gameplay e arte, não em gráficos fotorrealistas 4K',
      'Jogos físicos adicionais raramente entram em promoções profundas',
    ],
    specs: [
      { label: 'Modos', value: 'TV, portátil e semiportátil' },
      { label: 'Jogo incluso', value: 'Super Mario Bros. Wonder' },
      { label: 'Assinatura', value: '3 meses Switch Online' },
      { label: 'Controles', value: 'Par Joy-Con neon' },
    ],
    usageTips:
      'Considere adquirir uma película de vidro temperado simples e um cartão microSD de 128 GB para manter seus downloads digitais organizados.',
  },
  {
    id: 'asus-tuf-gaming-a15',
    slug: 'notebook-asus-tuf-gaming-a15-e-bom-mesmo',
    indexLabel: '10',
    title: 'Notebook ASUS TUF Gaming A15: Robustez militar e desempenho confiável',
    shortTitle: 'ASUS TUF Gaming A15',
    category: 'Tech',
    kind: 'Review',
    datePublished: '2026-01-17',
    dateFormatted: '17 jan 2026',
    readTime: '6 min',
    rating: 9.0,
    popularity: 84,
    summary:
      'Chassi com durabilidade reforçada, teclado confortável e hardware voltado para aguentar horas seguidas de jogos e tarefas acadêmicas ou profissionais.',
    verdict:
      'Boa alternativa para quem valoriza construção resistente e refrigeração consistente em notebooks intermediários-avançados.',
    idealFor: 'Gamers e estudantes que transportam o notebook diariamente na mochila.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48LvvaR',
    originalPostPath: '/notebook-asus-tuf-gaming-a15-e-bom-mesmo/',
    plateVariant: 'laptop-tuf',
    plateSubtitle: 'Linha TUF · 15,6"',
    paragraphs: [
      'A família TUF Gaming consolidou reputação pela durabilidade acima da média no segmento de entrada e intermediário. O A15 combina construção firme, boa dissipação de calor e desempenho estável para rodar títulos competitivos e suítes profissionais exigentes.',
      'Outro trunfo é a facilidade de manutenção: expandir memória RAM ou instalar um segundo SSD exige apenas a remoção da tampa inferior, prolongando a vida útil do investimento por vários anos.',
    ],
    highlights: [
      'Construção robusta pensada para transporte diário',
      'Sistema térmico eficiente em longas sessões de jogo',
      'Acesso direto para upgrades de RAM e armazenamento',
    ],
    pros: [
      'Sensação de durabilidade superior a modelos plásticos básicos',
      'Bom conforto de digitação no teclado retroiluminado',
      'Excelente margem de atualização futura',
    ],
    cons: [
      'Peso maior que o de ultrabooks ultrafinos',
      'Fonte robusta ocupa espaço extra na mochila',
    ],
    specs: [
      { label: 'Linha', value: 'ASUS TUF Gaming' },
      { label: 'Tela', value: '15,6" antirreflexo' },
      { label: 'Upgrade', value: 'RAM e SSD expansíveis' },
      { label: 'Perfil', value: 'Durabilidade e alto desempenho' },
    ],
    usageTips:
      'Mantenha o aplicativo Armoury Crate atualizado para alternar entre o modo silencioso em reuniões e o modo desempenho nos jogos.',
  },
  {
    id: 'lava-e-seca-philco-11kg',
    slug: 'lava-e-seca-philco-11kg-vale-a-pena',
    indexLabel: '11',
    title: 'Lava e Seca Philco 11kg Inverter: 16 programas e economia na lavanderia',
    shortTitle: 'Lava e Seca Philco 11kg',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-10',
    dateFormatted: '10 jan 2026',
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
    plateVariant: 'washer-dryer',
    plateSubtitle: '11 kg · Inverter · 16 programas',
    paragraphs: [
      'Para quem mora em apartamento, trocar duas máquinas por uma Lava e Seca de 11 kg economiza espaço valioso e tempo nos dias chuvosos. A Philco entrega um pacote bem completo nesta faixa de preço, trazendo motor Inverter para reduzir ruído e consumo.',
      'Os 16 programas cobrem desde ciclos rápidos para roupas do dia a dia até lavagens delicadas e secagem automática por sensor, evitando encolhimento excessivo de peças mais sensíveis.',
    ],
    highlights: [
      'Motor Inverter mais silencioso e econômico',
      '16 programas de lavagem e secagem para diferentes tecidos',
      'Capacidade de 11 kg ideal para rotinas residenciais',
    ],
    pros: [
      'Ótimo custo-benefício entre as lava e seca de 11 kg',
      'Design frontal moderno com boa variedade de ciclos',
      'Facilita drasticamente a rotina em semanas chuvosas',
    ],
    cons: [
      'Capacidade de secagem é naturalmente menor que a de lavagem',
      'Ciclos completos com secagem levam mais tempo',
    ],
    specs: [
      { label: 'Capacidade', value: '11 kg' },
      { label: 'Motor', value: 'Inverter' },
      { label: 'Programas', value: '16 opções pré-definidas' },
      { label: 'Tipo', value: 'Abertura frontal (Lava e Seca)' },
    ],
    usageTips:
      'Retire os parafusos de transporte traseiros antes do primeiro uso e realize a limpeza mensal do filtro de fiapos para preservar o fluxo de água e secagem.',
  },
  {
    id: 'liquidificador-philips-walita',
    slug: 'liquidificador-philips-walita-serie-5000-vale-a-pena-2',
    indexLabel: '12',
    title: 'Liquidificador Philips Walita Série 5000: Praticidade e força no uso diário',
    shortTitle: 'Philips Walita Série 5000',
    category: 'Casa',
    kind: 'Achadinho',
    datePublished: '2026-01-09',
    dateFormatted: '09 jan 2026',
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
    plateVariant: 'blender',
    plateSubtitle: 'Cozinha · Série 5000',
    paragraphs: [
      'A Série 5000 da Philips Walita ocupa o ponto ideal entre preço acessível e robustez. O conjunto de lâminas dá conta de frutas congeladas, castanhas e sopas quentes com textura homogênea sem exigir esforço excessivo do motor.',
      'A desmontagem rápida da base agiliza a limpeza após o uso — detalhe pequeno que faz toda a diferença para quem realmente usa o aparelho todos os dias.',
    ],
    highlights: [
      'Construção confiável da linha Série 5000',
      'Tritura ingredientes densos e bebidas geladas com rapidez',
      'Fácil montagem e higienização diária',
    ],
    pros: [
      'Excelente durabilidade e disponibilidade de peças de reposição',
      'Bom equilíbrio entre potência e estabilidade na bancada',
      'Trava de segurança prática no encaixe da jarra',
    ],
    cons: [
      'Ruído típico de motores potentes em velocidade máxima',
      'Verifique a voltagem correta (127 V ou 220 V) antes de finalizar',
    ],
    specs: [
      { label: 'Linha', value: 'Philips Walita Série 5000' },
      { label: 'Uso indicado', value: 'Sucos, massas, molhos e gelo' },
      { label: 'Limpeza', value: 'Base e lâminas práticas' },
    ],
    usageTips:
      'Adicione sempre os ingredientes líquidos primeiro na jarra antes dos sólidos congelados para prolongar a vida útil das lâminas e obter mistura mais lisa.',
  },
  {
    id: 'oral-b-io2',
    slug: 'escova-de-dente-eletrica-oral-b-io2-vale-a-pena',
    indexLabel: '13',
    title: 'Escova de Dente Elétrica Oral-B iO2: Vale migrar para a tecnologia iO?',
    shortTitle: 'Oral-B iO2',
    category: 'Cuidados',
    kind: 'Review',
    datePublished: '2026-01-11',
    dateFormatted: '11 jan 2026',
    readTime: '4 min',
    rating: 9.1,
    popularity: 83,
    summary:
      'Limpeza suave e profunda com microvibrações, sensor de pressão para proteger a gengiva e operação simples com apenas um botão.',
    verdict:
      'A forma mais acessível de experimentar a tecnologia iO da Oral-B com impacto imediato na sensação de limpeza diária.',
    idealFor: 'Quem tem gengivas sensíveis ou está fazendo a transição da escova manual para a elétrica.',
    storeName: 'Amazon Brasil',
    affiliateUrl: 'https://amzn.to/48g62FY',
    originalPostPath: '/escova-de-dente-eletrica-oral-b-io2-vale-a-pena/',
    plateVariant: 'toothbrush',
    plateSubtitle: 'Cuidado bucal · Série iO',
    paragraphs: [
      'Quem nunca usou uma escova elétrica da linha iO costuma se surpreender já no primeiro dia com a sensação de limpeza próxima à de uma consulta odontológica. A Oral-B iO2 simplifica os recursos premium da série em um corpo mais acessível.',
      'O sensor de pressão automático ajuda a corrigir o hábito comum de apertar demais a escova contra a gengiva, enquanto o temporizador integrado garante os dois minutos completos recomendados pelos dentistas.',
    ],
    highlights: [
      'Sensor de pressão automático para proteção da gengiva',
      'Temporizador de 2 minutos dividido por quadrantes',
      'Cabeça redonda com microvibrações suaves da linha iO',
    ],
    pros: [
      'Curva de adaptação imediata com operação intuitiva',
      'Sensação perceptível de limpeza superior à escova manual',
      'Excelente porta de entrada para o ecossistema iO',
    ],
    cons: [
      'Refis iO custam mais que escovas manuais convencionais',
      'Recarga completa leva algumas horas na base',
    ],
    specs: [
      { label: 'Tecnologia', value: 'Oral-B iO (microvibrações)' },
      { label: 'Segurança', value: 'Sensor automático de pressão' },
      { label: 'Temporizador', value: '2 minutos integrados' },
      { label: 'Perfil', value: 'Higiene diária e gengivas sensíveis' },
    ],
    usageTips:
      'Não faça movimentos de vaivém vigorosos como na escova manual: deslize suavemente cada dente por alguns segundos e deixe as cerdas fazerem o trabalho.',
  },
  {
    id: 'fralda-huggies-supreme-care',
    slug: 'fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026',
    indexLabel: '14',
    title: 'Fralda Huggies Supreme Care M (196 unidades): Economia real para a rotina noturna',
    shortTitle: 'Huggies Supreme Care M 196un',
    category: 'Bebê',
    kind: 'Review',
    datePublished: '2026-01-21',
    dateFormatted: '21 jan 2026',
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
    plateVariant: 'baby-huggies',
    plateSubtitle: 'Tamanho M · 196 unidades',
    paragraphs: [
      'No orçamento mensal de quem tem bebê em casa, comparar apenas o preço da embalagem engana — a métrica que importa é o custo por unidade somado à taxa de vazamentos durante a madrugada. É justamente aí que o pacote econômico de 196 unidades da Huggies Supreme Care M se destaca.',
      'A tecnologia Xtra-Flex acompanha melhor os movimentos do bebê quando começa a rolar e engatinhar, enquanto os canais internos distribuem o líquido sem formar volume desconfortável.',
    ],
    highlights: [
      'Pacote econômico com 196 unidades tamanho M',
      'Tecnologia Xtra-Flex que se adapta aos movimentos',
      'Alta absorção voltada para proteção noturna',
    ],
    pros: [
      'Custo por tira competitivo nas promoções recorrentes da Amazon',
      'Excelente conforto ao toque e bom ajuste na cintura',
      'Ótimo desempenho contra vazamentos noturnos',
    ],
    cons: [
      'Pacote grande ocupa bastante espaço no armário',
      'Vale conferir a faixa de peso antes de estocar para evitar sobras',
    ],
    specs: [
      { label: 'Tamanho', value: 'M' },
      { label: 'Quantidade', value: '196 unidades' },
      { label: 'Diferencial', value: 'Tecnologia Xtra-Flex' },
      { label: 'Indicação', value: 'Uso diurno e noturno' },
    ],
    usageTips:
      'Sempre ajuste suavemente as abas elásticas e verifique se as barreiras laterais ficaram voltadas para fora após fechar a fralda.',
  },
  {
    id: 'fralda-turma-da-monica-baby',
    slug: 'fralda-turma-da-monica-baby-a-melhor-para-bebes-em-2026-review-e-dicas-de-uso',
    indexLabel: '15',
    title: 'Fralda Turma da Mônica Baby Jumbo M (28 unidades): Vale a pena no dia a dia?',
    shortTitle: 'Turma da Mônica Baby M 28un',
    category: 'Bebê',
    kind: 'Guia',
    datePublished: '2026-01-29',
    dateFormatted: '29 jan 2026',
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
    plateVariant: 'baby-monica',
    plateSubtitle: 'Tamanho M · 28 unidades',
    paragraphs: [
      'A linha Turma da Mônica Baby segue entre as favoritas das famílias brasileiras pelo equilíbrio entre preço acessível e conforto para peles sensíveis no uso diurno. A embalagem Jumbo M com 28 unidades facilita muito a compra de teste ou para viagens curtas.',
      'Durante o dia, quando as trocas são mais frequentes, o ajuste macio e a absorção rápida garantem boa liberdade de movimento sem pesar no orçamento.',
    ],
    highlights: [
      'Embalagem prática com 28 unidades tamanho M',
      'Boa opção de teste antes de investir em pacotes gigantes',
      'Conforto leve pensado para a rotina diurna',
    ],
    pros: [
      'Preço de entrada baixo para experimentar o ajuste',
      'Fácil de carregar em malas de passeio e viagens',
      'Toque macio e estampas lúdicas',
    ],
    cons: [
      'Embalagem menor costuma ter custo por tira ligeiramente acima dos fardos econômicos',
    ],
    specs: [
      { label: 'Tamanho', value: 'M' },
      { label: 'Quantidade', value: '28 unidades (Jumbo)' },
      { label: 'Indicação', value: 'Dia a dia e viagens' },
    ],
    usageTips:
      'Mantenha um pacote Jumbo sempre na mochila de passeio ou na casa dos avós e reserve os fardos econômicos para o trocador principal em casa.',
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
      'roku-streaming-stick-review-completo-e-guia-de-compra-2026',
    ],
  },
  {
    id: 'casa',
    label: 'Casa & Família',
    slugs: [
      'colchao-casal-emma-original-vale-a-pena',
      'geladeira-electrolux-480l-vale-a-pena',
      'lava-e-seca-philco-11kg-vale-a-pena',
      'fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026',
    ],
  },
] as const;
