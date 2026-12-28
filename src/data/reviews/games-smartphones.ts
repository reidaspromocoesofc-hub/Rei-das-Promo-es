import { SITE_CONFIG } from '../site';
import { amazonCanonical, type ReviewItem } from './types';

const UPDATED_DATE = SITE_CONFIG.currentUpdateDate;
const UPDATED_LABEL = SITE_CONFIG.currentUpdateFormatted;
const AUTHOR_ID = 'carlos-andrade';

export const GAMES_AND_SMARTPHONES_REVIEWS: ReviewItem[] = [
  {
    id: 'ps5-slim-digital',
    slug: 'ps5-slim-digital-vale-a-pena',
    indexLabel: '01',
    authorId: AUTHOR_ID,
    asin: 'B0FPGF9J2J',
    modelCode: 'CFI-2000 Digital 825GB (Bundle)',
    title: 'PlayStation 5 Slim Digital 825GB: Vale a pena o bundle com ASTRO BOT e Gran Turismo 7?',
    shortTitle: 'PS5 Slim Digital 825GB',
    category: 'Games',
    kind: 'Review',
    datePublished: '2026-01-13',
    dateFormatted: '13 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '9 min',
    rating: 9.6,
    popularity: 99,
    summary:
      'Análise completa da edição Slim Digital de 825 GB com ASTRO BOT e Gran Turismo 7 inclusos: desempenho real em 4K, consumo de espaço, modularidade do leitor de disco e quando faz mais sentido que o Nintendo Switch.',
    verdict:
      'Melhor porta de entrada para a geração PlayStation em 2026 quando aparece em promoção: dois exclusivos excelentes reduzem o custo real de entrada e o chassi Slim permite adicionar leitor de disco no futuro.',
    idealFor:
      'Quem já compra jogos digitais na PlayStation Store, assina PS Plus Extra ou Deluxe e busca desempenho 4K silencioso.',
    notRecommendedFor:
      'Colecionadores de mídia física ou quem costuma revender/emprestar discos de jogos com frequência — nesse caso, some o preço do leitor avulso na conta antes de fechar.',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0FPGF9J2J'),
    originalPostPath: '/ps5-slim-digital-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/hero_ps5_slim_1798433179329.jpg',
    imageAlt: 'PlayStation 5 Slim Digital branco ao lado do controle DualSense sem fio',
    hero: true,
    featured: true,
    keywords: ['ps5', 'console', 'games', 'dualsense', 'sony', 'bundle', 'gran turismo 7', 'astro bot'],
    contextualTerms: ['PS5 Slim Digital', 'PlayStation 5 Slim Digital'],
    comparisonSlugs: [
      'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
      'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    ],
    paragraphs: [
      'O PlayStation 5 Slim Digital representa o estágio mais maduro da nona geração da Sony. Diferente dos primeiros anos, quando o console sofria com tamanho exagerado na estante e escassez de estoque, a revisão Slim encolheu o volume físico em cerca de 30% sem sacrificar potência gráfica, taxa de quadros ou eficiência térmica.',
    ],
    sections: [
      {
        id: 'valor-do-bundle',
        heading: 'O peso real de ASTRO BOT e Gran Turismo 7 no preço',
        paragraphs: [
          'Avaliar um console pelo preço da caixa isolada costuma enganar. Neste bundle específico (ASIN B0FPGF9J2J), ASTRO BOT e Gran Turismo 7 vêm inclusos sem custo extra — e não se trata de jogos genéricos de preenchimento. Comprados separadamente em preço cheio na PlayStation Store, os dois facilmente superam várias centenas de reais.',
          'Enquanto ASTRO BOT entrega uma das melhores demonstrações táteis já feitas para o controle DualSense, Gran Turismo 7 oferece longevidade real com modos online, coleções semanais e suporte a 60 fps estáveis em 4K. Na prática, você já começa com dezenas de horas garantidas antes mesmo de assinar qualquer serviço.',
        ],
      },
      {
        id: 'desempenho-e-armazenamento',
        heading: 'Desempenho em jogos atuais e gestão do SSD de 825 GB',
        paragraphs: [
          'O SSD NVMe interno entrega carregamentos quase instantâneos em exclusivos e encurta telas de transição em jogos de mundo aberto. Por outro lado, depois do sistema operacional, o espaço livre real gira abaixo dos 825 GB nominais — o suficiente para manter cerca de 6 a 10 títulos grandes instalados simultaneamente.',
          'Se você joga muitos títulos pesados como Call of Duty, GTA e RPGs de 100 GB+, vale planejar um SSD M.2 PCIe 4.0 com dissipador no futuro. A boa notícia é que o slot de expansão é oficial, fácil de acessar sem anular a garantia e não exige adaptadores externos.',
        ],
      },
      {
        id: 'construcao-e-dualsense',
        heading: 'Construção Slim, ruído e uso com acessórios',
        paragraphs: [
          'Na sala de estar, o ganho ergonômico aparece rápido: o console cabe em nichos mais estreitos e mantém operação bem discreta na maioria dos jogos. Lembre-se apenas de deixar respiro traseiro no móvel para não recircular ar quente.',
          'O DualSense continua sendo o grande trunfo da plataforma, combinando feedback tátil preciso e gatilhos adaptáveis que mudam a sensação de freio em Gran Turismo e de superfícies em ASTRO BOT. E se a televisão principal costuma ser disputada em casa, o PlayStation Portal funciona como extensão direta muito confortável via Wi-Fi 5 GHz.',
        ],
      },
      {
        id: 'concorrentes-e-decisao',
        heading: 'PS5 Slim Digital ou Nintendo Switch?',
        paragraphs: [
          'Se o foco da casa for gráficos em 4K na TV da sala, jogos cinematográficos e corrida realista, o PS5 Slim Digital leva vantagem folgada. Já para famílias que priorizam partidas locais no sofá, crianças e portabilidade real fora de casa, o Nintendo Switch Bundle com Super Mario Bros. Wonder continua entregando uma proposta imbatível em diversão imediata.',
        ],
      },
    ],
    highlights: [
      'Pacote completo com dois exclusivos de alto nível: ASTRO BOT e Gran Turismo 7',
      'Design Slim mais compacto, silencioso e compatível com leitor de disco modular vendido à parte',
      'Controle DualSense com feedback tátil avançado e gatilhos adaptáveis',
      'Slot interno M.2 PCIe 4.0 para expansão simples de armazenamento',
    ],
    pros: [
      'Custo efetivo muito atraente quando o valor dos dois jogos inclusos é abatido da conta',
      'Mesmo desempenho gráfico (4K, HDR, Ray Tracing e até 120 Hz) da versão mais cara com leitor',
      'Retrocompatibilidade ampla com jogos digitais de PS4, preservando bibliotecas antigas',
      'Possibilidade real de acoplar o leitor de disco oficial posteriormente se o hábito mudar',
    ],
    cons: [
      'Não inclui base vertical na caixa (fica na horizontal com pezinhos plásticos inclusos)',
      'Espaço livre do SSD de 825 GB pede organização para quem alterna muitos jogos acima de 80 GB',
      'Sem leitor físico de fábrica, você depende exclusivamente das promoções da PlayStation Store',
    ],
    specs: [
      { label: 'Modelo / Variante', value: 'PlayStation 5 Slim Digital 825GB (Bundle)' },
      { label: 'ASIN verificado', value: 'B0FPGF9J2J' },
      { label: 'Armazenamento', value: 'SSD NVMe 825 GB (expansível via slot M.2 PCIe 4.0)' },
      { label: 'Saída de vídeo', value: 'HDMI 2.1 — até 4K / 120 Hz com HDR e VRR' },
      { label: 'Jogos inclusos', value: 'ASTRO BOT e Gran Turismo 7 (digitais)' },
      { label: 'Controle na caixa', value: '1x DualSense sem fio branco' },
      { label: 'Áudio', value: 'Tempest 3D AudioTech' },
      { label: 'Voltagem', value: 'Bivolt automático (100–240 V)' },
    ],
    buyingChecklist: [
      'Confirme se a sua TV possui entrada HDMI 2.1 caso queira aproveitar 120 Hz e VRR (funciona normalmente em HDMI 2.0 em 4K/60 Hz).',
      'Meça a altura e a profundidade do nicho da estante e garanta ao menos 10 cm livres atrás para saída de ar.',
      'Verifique se os dois jogos do anúncio correspondem à edição com ASTRO BOT e Gran Turismo 7 antes de finalizar o pedido.',
      'Considere o valor da assinatura PS Plus Extra caso queira um catálogo pronto logo no primeiro mês.',
    ],
    faq: [
      {
        question: 'Posso adicionar leitor de disco ao PS5 Slim Digital no futuro?',
        answer:
          'Sim. A linha Slim foi projetada com tampas laterais removíveis que permitem acoplar o leitor oficial Ultra HD Blu-ray vendido separadamente, sem necessidade de ferramentas.',
      },
      {
        question: 'O PS5 Slim Digital vem com o cabo HDMI certo?',
        answer:
          'Sim, acompanha cabo HDMI compatível com 4K/120 Hz, cabo de energia bivolt e cabo USB para recarregar e parear o controle DualSense.',
      },
      {
        question: 'Qual é a diferença de gráficos para a versão com leitor?',
        answer:
          'Nenhuma. Processador, GPU, memória e SSD operam exatamente no mesmo nível de desempenho.',
      },
    ],
    usageTips:
      'Ative o modo de repouso com downloads automáticos nas configurações do sistema para que atualizações grandes baixem de madrugada. Se usar o PlayStation Portal depois, prefira conectar o PS5 ao roteador via cabo de rede Ethernet.',
  },
  {
    id: 'playstation-portal',
    slug: 'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    indexLabel: '02',
    authorId: AUTHOR_ID,
    asin: 'B0DSWLN6FM',
    modelCode: 'PlayStation Portal Midnight Black',
    title: 'PlayStation Portal Midnight Black: Vale a pena para jogar PS5 fora da TV da sala?',
    shortTitle: 'PlayStation Portal Midnight Black',
    category: 'Games',
    kind: 'Review',
    datePublished: '2026-01-15',
    dateFormatted: '15 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '7 min',
    rating: 8.7,
    popularity: 86,
    summary:
      'Análise honesta da edição Midnight Black do reprodutor remoto da Sony: estabilidade no Wi-Fi, ergonomia idêntica ao DualSense, limitações de áudio Bluetooth e para quem o investimento compensa de verdade.',
    verdict:
      'Excelente acessório para donos de PS5 que dividem a TV principal e possuem boa rede Wi-Fi 5 GHz em casa. Péssima escolha se você procura um console portátil autônomo para usar sem internet.',
    idealFor:
      'Quem já tem um PS5, divide a sala com a família e quer jogar campanhas, RPGs e esportes na cama ou no escritório.',
    notRecommendedFor:
      'Quem não possui PS5, depende de Wi-Fi fraco ou quer jogar competitivo online (FPS de reflexo) com latência zero fora de casa.',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0DSWLN6FM'),
    originalPostPath: '/reprodutor-remoto-playstation-portal-vale-cada-centavo/',
    coverStatus: 'plate',
    plateVariant: 'console-handheld',
    plateSubtitle: 'Midnight Black · Remote Play',
    keywords: ['playstation', 'portal', 'ps5', 'midnight black', 'remote play', 'games'],
    contextualTerms: ['PlayStation Portal', 'Portal Midnight Black'],
    comparisonSlugs: [
      'ps5-slim-digital-vale-a-pena',
      'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
    ],
    paragraphs: [
      'O PlayStation Portal é um dos acessórios mais polarizadores da Sony — e quase toda a frustração de quem compra errado vem de esperar que ele seja um sucessor independente do PS Vita. Ele não executa jogos localmente: sua função é transmitir em tempo real o sinal do seu PS5 Slim Digital para uma tela dedicada com um DualSense inteiro acoplado nas laterais.',
    ],
    sections: [
      {
        id: 'ergonomia-e-acabamento',
        heading: 'Acabamento Midnight Black e ergonomia do DualSense',
        paragraphs: [
          'A edição Midnight Black (ASIN B0DSWLN6FM) resolve uma crítica comum do modelo branco original: é muito mais discreta, disfarça melhor o desgaste natural do uso e combina com setups escuros. Ao segurar o aparelho, a pegada lembra imediatamente o controle oficial do PS5, mantendo gatilhos adaptáveis, feedback tátil e analógicos confortáveis.',
          'Diferente de usar um celular preso em suporte genérico, a distribuição de peso é equilibrada mesmo em sessões acima de uma hora na cama ou no sofá, e a tela ampla torna legendas pequenas de RPGs perfeitamente legíveis.',
        ],
      },
      {
        id: 'rede-e-latencia',
        heading: 'O fator decisivo: como a sua rede Wi-Fi define a experiência',
        paragraphs: [
          'O Portal brilha quando o PS5 está ligado via cabo Ethernet direto ao roteador e o portátil conectado a uma rede Wi-Fi de 5 GHz com bom sinal. Nesse cenário, jogos de história, ação em terceira pessoa e esportes fluem com imagem limpa e atraso mínimo.',
          'Em redes 2,4 GHz congestionadas ou cômodos com sinal fraco através de várias paredes, aparecem quedas de nitidez e pequenos engasgos. Ou seja: antes de culpar o aparelho, teste o app Remote Play no celular no mesmo cômodo onde pretende jogar.',
        ],
      },
      {
        id: 'limitacoes-importantes',
        heading: 'Áudio sem Bluetooth comum e uso em viagens',
        paragraphs: [
          'A limitação prática mais importante é a ausência de Bluetooth padrão para fones comuns (como os AirPods 4). Você precisa usar fones com fio na saída P2 de 3,5 mm ou acessórios compatíveis com a tecnologia PlayStation Link.',
          'Em viagens, funciona quando a conexão de hotel é estável e com bom upload em casa — mas ainda não oferece a confiabilidade off-line de um Nintendo Switch Bundle dentro de um avião ou carro.',
        ],
      },
    ],
    highlights: [
      'Edição Midnight Black com acabamento fosco elegante',
      'Gatilhos adaptáveis e feedback tátil genuínos do DualSense',
      'Tela grande ideal para leitura confortável de interfaces e legendas',
      'Saída P2 de 3,5 mm integrada para fones com fio',
    ],
    pros: [
      'Conforto muito superior a combos de smartphone + controle Bluetooth',
      'Resolve imediatamente a disputa pela TV principal da sala',
      'Acorda o PS5 em modo de repouso rapidamente pela rede',
    ],
    cons: [
      'Não possui Bluetooth padrão para conectar fones sem fio comuns',
      'Inútil sem conexão de rede estável e sem acesso ao ecossistema PlayStation',
      'Pequena latência adicional pode incomodar em shooters competitivos',
    ],
    specs: [
      { label: 'Modelo / Cor', value: 'PlayStation Portal — Midnight Black' },
      { label: 'ASIN verificado', value: 'B0DSWLN6FM' },
      { label: 'Tipo de uso', value: 'Reprodutor remoto via Wi-Fi para PS5' },
      { label: 'Controles', value: 'DualSense integrado com feedback tátil' },
      { label: 'Áudio', value: 'Alto-falantes frontais + P2 (3,5 mm) + PlayStation Link' },
      { label: 'Requisito de rede', value: 'Wi-Fi (mín. 5 Mbps; ideal 15 Mbps+ em 5 GHz)' },
    ],
    buyingChecklist: [
      'Teste o aplicativo gratuito PS Remote Play no seu celular no quarto onde pretende jogar.',
      'Confirme se consegue deixar o PS5 em modo de repouso conectado ao roteador por cabo Ethernet.',
      'Separe um fone com fio (P2) caso pretenda jogar à noite sem usar os alto-falantes.',
    ],
    faq: [
      {
        question: 'O PlayStation Portal funciona sem ter um PS5?',
        answer:
          'Ele foi desenvolvido primariamente para espelhar o seu PS5 pela rede. Antes de comprar, verifique a disponibilidade oficial dos recursos de streaming em nuvem para a sua conta na região Brasil.',
      },
      {
        question: 'Consigo usar fones Bluetooth comuns no Portal?',
        answer:
          'Não diretamente. O Portal suporta fones com fio via conector P2 de 3,5 mm ou fones sem fio com protocolo proprietário PlayStation Link.',
      },
      {
        question: 'Posso usar fora de casa?',
        answer:
          'Sim, desde que o PS5 fique em modo de repouso em casa com boa taxa de upload e o Portal esteja em uma rede Wi-Fi estável.',
      },
    ],
    usageTips:
      'Se notar engasgos dentro de casa, separe o nome da rede 5 GHz da rede 2,4 GHz no roteador para impedir que o Portal alterne automaticamente para a faixa mais lenta.',
  },
  {
    id: 'nintendo-switch-bundle',
    slug: 'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
    indexLabel: '03',
    authorId: AUTHOR_ID,
    asin: 'B0FR6N4WWH',
    modelCode: 'Switch Padrão Neon + Super Mario Bros. Wonder + 3m Online',
    title: 'Nintendo Switch Bundle Super Mario Bros. Wonder: Vale a pena o pacote completo?',
    shortTitle: 'Nintendo Switch + Mario Wonder',
    category: 'Games',
    kind: 'Review',
    datePublished: '2026-01-14',
    dateFormatted: '14 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '8 min',
    rating: 9.0,
    popularity: 88,
    summary:
      'Análise do pacote oficial com Joy-Con neon, Super Mario Bros. Wonder e 3 meses de Nintendo Switch Online: diversão em grupo imediata, portabilidade sem depender de internet e pontos de atenção antes de comprar.',
    verdict:
      'O melhor ponto de entrada econômico no universo Nintendo para famílias, casais e fãs de jogos cooperativos no sofá que querem abrir a caixa e já jogar em dupla.',
    idealFor:
      'Famílias com crianças, casais e quem viaja com frequência e valoriza jogos divertidos sem depender de Wi-Fi.',
    notRecommendedFor:
      'Quem exige gráficos realistas em 4K, altas taxas de quadros em lançamentos multiplataforma ou bibliotecas baratas de jogos físicos.',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0FR6N4WWH'),
    originalPostPath: '/nintendo-switch-bundle-super-mario-wonder-vale-a-pena/',
    coverStatus: 'plate',
    plateVariant: 'switch-joy',
    plateSubtitle: 'Console + Wonder + 3m Online',
    keywords: ['nintendo', 'switch', 'super mario wonder', 'games', 'bundle', 'portatil'],
    contextualTerms: ['Nintendo Switch Bundle', 'Nintendo Switch'],
    comparisonSlugs: [
      'ps5-slim-digital-vale-a-pena',
      'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    ],
    paragraphs: [
      'Poucos consoles na história sobreviveram tão bem à passagem do tempo quanto o Nintendo Switch. Enquanto máquinas mais potentes disputam resolução e ray tracing na TV da sala, a Nintendo venceu pelo fator praticidade: tirar o console do dock para continuar a fase no sofá ou destacar os controles Joy-Con para chamar outra pessoa imediatamente.',
    ],
    sections: [
      {
        id: 'o-que-vem-no-bundle',
        heading: 'Economia real do pacote com Super Mario Bros. Wonder',
        paragraphs: [
          'Os exclusivos da Nintendo raramente caem muito de preço no varejo brasileiro. Por isso, este bundle (ASIN B0FR6N4WWH) faz tanta diferença na planilha: ele já inclui Super Mario Bros. Wonder — amplamente elogiado por renovar a fórmula 2D do Mario com fases criativas e modo cooperativo caótico — mais 3 meses de assinatura Nintendo Switch Online.',
          'Na prática, a assinatura libera multiplayer em rede e uma biblioteca retrô nostálgica com clássicos de NES, Super Nintendo e Game Boy, multiplicando o valor das primeiras semanas sem custo adicional.',
        ],
      },
      {
        id: 'tres-modos-e-bateria',
        heading: 'Modos TV, portátil e semiportátil na rotina',
        paragraphs: [
          'O encaixe na base ligada à TV leva menos de dois segundos para espelhar a partida em Full HD. Em viagens longas, a bateria segura várias horas de jogos 2D e indies, sem depender de conexão de rede como acontece com o PlayStation Portal.',
          'Como os Joy-Con neon já funcionam como dois controles independentes na horizontal, você não precisa gastar mais dinheiro logo de cara para jogar Mario Kart ou Mario Wonder em dupla.',
        ],
      },
      {
        id: 'pontos-de-atencao',
        heading: 'Limitações de armazenamento e preço dos jogos',
        paragraphs: [
          'O armazenamento interno é enxuto para bibliotecas digitais modernas — investir em um cartão microSD confiável de 128 GB ou 256 GB logo nos primeiros meses evita ficar apagando jogos. Além disso, quem pretende jogar apenas gráficos fotorrealistas deve olhar para o PS5 Slim Digital ou para notebooks como o Acer Nitro V15.',
        ],
      },
    ],
    highlights: [
      'Super Mario Bros. Wonder incluso sem custo extra',
      '3 meses de Nintendo Switch Online na embalagem',
      'Joy-Con neon que permitem jogo em dupla imediato',
      'Portabilidade real que funciona totalmente off-line',
    ],
    pros: [
      'Excelente valor agregado frente à compra avulsa de console + jogo + assinatura',
      'Catálogo exclusivo familiar e cooperativo sem equivalente direto no mercado',
      'Transição instantânea entre TV, modo mesa e portátil',
    ],
    cons: [
      'Armazenamento interno exige compra futura de cartão microSD para quem baixa muitos jogos',
      'Tela e potência gráfica bem mais modestas que consoles de mesa atuais',
      'Exclusivos da Nintendo mantêm preço elevado mesmo anos após o lançamento',
    ],
    specs: [
      { label: 'Modelo / Variante', value: 'Nintendo Switch Padrão Neon (Bundle Nacional)' },
      { label: 'ASIN verificado', value: 'B0FR6N4WWH' },
      { label: 'Jogo incluso', value: 'Super Mario Bros. Wonder' },
      { label: 'Serviço incluso', value: '3 meses de Nintendo Switch Online' },
      { label: 'Controles', value: 'Par Joy-Con Neon Azul e Vermelho' },
      { label: 'Modos de jogo', value: 'TV (Dock HDMI), Portátil e Semiportátil' },
      { label: 'Expansão', value: 'Slot microSD / microSDHC / microSDXC' },
    ],
    buyingChecklist: [
      'Adicione uma película protetora de vidro na mesma compra para evitar riscos ao encaixar no dock.',
      'Planeje um cartão microSD de pelo menos 128 GB se optar pela compra de jogos digitais na eShop.',
      'Confira se a garantia e a tomada do carregador seguem o padrão brasileiro.',
    ],
    faq: [
      {
        question: 'Preciso comprar um segundo controle para jogar de dois?',
        answer:
          'Não em jogos compatíveis como Super Mario Bros. Wonder: basta destacar os dois Joy-Con e usar um em cada mão na horizontal.',
      },
      {
        question: 'O bundle funciona em TVs 4K?',
        answer:
          'Sim, funciona normalmente via HDMI em TVs 4K, exibindo imagem em até 1080p escalonada pela televisão.',
      },
      {
        question: 'Os 3 meses de Switch Online renovam sozinhos?',
        answer:
          'Caso ative a renovação automática com cartão na conta Nintendo, lembre-se de gerenciá-la antes do fim do período se não quiser cobrança recorrente.',
      },
    ],
    usageTips:
      'Use as alças de pulso nos Joy-Con ao jogar em dupla para melhorar a pegada nos botões laterais SL e SR e evitar quedas acidentais.',
  },
  {
    id: 'motorola-edge-60-pro',
    slug: 'motorola-edge-60-pro-vale-a-pena',
    indexLabel: '04',
    authorId: AUTHOR_ID,
    asin: 'B0F7J4V7L2',
    modelCode: 'Motorola Edge 60 Pro 5G (6000 mAh / 90W)',
    title: 'Motorola Edge 60 Pro 5G: Bateria de 6000 mAh, tela Quad-Curve e resistência IP68/IP69',
    shortTitle: 'Motorola Edge 60 Pro 5G',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-16',
    dateFormatted: '16 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '9 min',
    rating: 9.2,
    popularity: 94,
    summary:
      'Review aprofundado do Motorola Edge 60 Pro: o que a bateria de 6000 mAh entrega na rua, velocidade real do TurboPower 90W, câmera Sony 50 MP, durabilidade IP68/IP69 e comparação direta com Edge 60 5G e iPhone 15.',
    verdict:
      'Um dos Androids mais completos da faixa intermediária-premium para quem odeia andar com power bank e quer resistência real contra água, poeira e quedas acidentais.',
    idealFor:
      'Quem usa 5G, GPS, chamadas e câmera o dia inteiro e quer autonomia de sobra com carregamento ultrarrápido.',
    notRecommendedFor:
      'Quem prefere telas totalmente planas para aplicar película de vidro rígida sem dificuldade ou prioriza edição de vídeo em ecossistema iOS.',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0F7J4V7L2'),
    originalPostPath: '/motorola-edge-60-pro-vale-a-pena/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_motorola_edge_1798433180470.jpg',
    imageAlt: 'Smartphone ultrafino curvo com módulo triplo de câmeras sobre pedra clara',
    featured: true,
    keywords: ['motorola', 'edge 60 pro', 'smartphone', 'android', '5g', 'bateria', 'sony', 'ip69'],
    contextualTerms: ['Motorola Edge 60 Pro', 'Edge 60 Pro'],
    comparisonSlugs: [
      'motorola-edge-60-5g-review-completa',
      'iphone-15-rosa-o-que-voce-precisa-saber',
    ],
    paragraphs: [
      'Durante anos, comprar um smartphone fino significava aceitar baterias apertadas no fim da tarde. O Motorola Edge 60 Pro (ASIN B0F7J4V7L2) quebra essa regra combinando um corpo elegante de tela Quad-Curve com 6000 mAh de bateria e recarga TurboPower de 90 W — atacando exatamente as duas maiores dores de quem vive conectado.',
    ],
    sections: [
      {
        id: 'bateria-e-recarga',
        heading: 'Bateria de 6000 mAh e recarga TurboPower de 90 W na prática',
        paragraphs: [
          'Em uso real misto — alternando Wi-Fi, 5G, mensagens, streaming e fotos — os 6000 mAh entregam um dia pesado com folga confortável na faixa dos 30% a 40% restantes. Para perfis moderados, chegar ao segundo dia inteiro fora da tomada torna-se rotina.',
          'Quando o nível finalmente baixa, o carregador TurboPower de 90 W resolve uma emergência rapidamente antes de sair de casa. É um alívio enorme quando comparado a concorrentes que limitam a potência ou sequer incluem fonte potente na embalagem.',
        ],
      },
      {
        id: 'tela-e-resistencia',
        heading: 'Tela Quad-Curve de 6,7" e certificações IP68/IP69',
        paragraphs: [
          'A tela curva nos quatro lados cria efeito visual muito sofisticado e bordas mínimas para assistir a séries e navegar em redes sociais. Em contrapartida, merece atenção extra na hora de escolher capa com borda elevada e película flexível compatível com curvas.',
          'As certificações IP68 e IP69 elevam o nível de tranquilidade: além de aguentar chuva forte e submersão acidental, o aparelho oferece resistência reforçada a jatos d’água de alta pressão e poeira fina.',
        ],
      },
      {
        id: 'camera-e-comparativo',
        heading: 'Câmera Sony de 50 MP vs. Edge 60 5G e iPhone 15',
        paragraphs: [
          'O sensor principal Sony de 50 MP acerta bem no alcance dinâmico em luz natural e controla ruído com competência em cenas noturnas. Para quem grava muito vídeo vertical para redes sociais e quer consistência absoluta entre lentes, o iPhone 15 Rosa ainda leva pequena vantagem em estabilização e vídeo.',
          'Já dentro da própria marca, o Edge 60 Pro supera o Motorola Edge 60 5G em velocidade de recarga e proposta de autonomia/desempenho, enquanto o irmão não-Pro brilha quando a prioridade absoluta é levar 512 GB de espaço por menos.',
        ],
      },
    ],
    highlights: [
      'Bateria de 6000 mAh para até dois dias de uso moderado',
      'Carregamento ultrarrápido TurboPower de 90 W',
      'Sensor principal Sony de 50 MP com bom desempenho noturno',
      'Proteção avançada IP68 e IP69 contra água, jatos e poeira',
    ],
    pros: [
      'Autonomia muito acima da média de smartphones finos',
      'Recarga rápida que elimina ansiedade de tomada antes de compromissos',
      'Tela Quad-Curve imersiva com excelente nitidez e brilho externo',
      'Ultrarresistência certificada rara na categoria',
    ],
    cons: [
      'Tela curva dificulta a aplicação de películas de vidro rígido comuns',
      'Câmeras auxiliares são boas, mas ficam atrás de topos de linha acima do dobro do preço',
    ],
    specs: [
      { label: 'Modelo', value: 'Motorola Edge 60 Pro 5G' },
      { label: 'ASIN verificado', value: 'B0F7J4V7L2' },
      { label: 'Tela', value: 'Quad-Curve 6,7" de alto brilho' },
      { label: 'Câmera principal', value: 'Sensor Sony 50 MP' },
      { label: 'Bateria', value: '6000 mAh' },
      { label: 'Carregamento', value: 'TurboPower 90 W' },
      { label: 'Resistência', value: 'Certificação IP68 / IP69' },
      { label: 'Conectividade', value: '5G, Wi-Fi, Bluetooth e NFC' },
    ],
    buyingChecklist: [
      'Confirme a capacidade de armazenamento desejada e a cor antes de finalizar o pedido na Amazon.',
      'Inclua uma capa protetora com bordas levemente elevadas para proteger os cantos da tela Quad-Curve.',
      'Se preferir tela curva, opte por película de hidrogel própria para bordas arredondadas.',
    ],
    faq: [
      {
        question: 'A certificação IP68/IP69 permite entrar no mar ou piscina?',
        answer:
          'Não é recomendado. Os testes oficiais são feitos em água doce controlada; sal e cloro podem corroer vedações ao longo do tempo.',
      },
      {
        question: 'A bateria de 6000 mAh deixa o aparelho pesado demais?',
        answer:
          'Não. Mesmo com capacidade acima da média, o chassi mantém espessura fina e ergonomia confortável no uso prolongado.',
      },
      {
        question: 'Qual a diferença principal para o Edge 60 5G comum?',
        answer:
          'O Pro foca em bateria maior, recarga de 90 W e performance superior; o Edge 60 5G destaca-se pelo armazenamento de 512 GB em faixa de preço competitiva.',
      },
    ],
    usageTips:
      'Ative o carregamento otimizado durante a noite para preservar a saúde química da bateria de 6000 mAh ao longo dos anos.',
  },
  {
    id: 'motorola-edge-60-5g',
    slug: 'motorola-edge-60-5g-review-completa',
    indexLabel: '05',
    authorId: AUTHOR_ID,
    asin: 'B0F51KRTX1',
    modelCode: 'Motorola Edge 60 5G (512GB / Quad-Curve)',
    title: 'Motorola Edge 60 5G (512 GB): Vale a pena apostar no espaço gigante e câmeras Sony?',
    shortTitle: 'Motorola Edge 60 5G (512GB)',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '7 min',
    rating: 9.0,
    popularity: 87,
    summary:
      'Análise do Motorola Edge 60 5G com foco em quem nunca quer ver o aviso de memória cheia: 512 GB internos, tela Quad-Curve, resistência elevada e comparativo direto com o Edge 60 Pro.',
    verdict:
      'Ótima escolha racional para quem guarda milhares de fotos, vídeos e apps offline e quer economizar em relação ao modelo Pro sem abrir mão de tela curva e câmera Sony.',
    idealFor:
      'Usuários que acumulam arquivos pesados no WhatsApp, gravam muitos vídeos em 4K e não querem pagar nuvem mensal.',
    notRecommendedFor:
      'Quem faz questão de bateria de 6000 mAh com recarga de 90 W ou prefere o ecossistema Apple (iPhone 15).',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0F51KRTX1'),
    originalPostPath: '/motorola-edge-60-5g-review-completa/',
    coverStatus: 'plate',
    plateVariant: 'smartphone',
    plateSubtitle: '512 GB · 5G · Sony',
    keywords: ['motorola', 'edge 60', '512gb', 'smartphone', '5g', 'sony'],
    contextualTerms: ['Motorola Edge 60 5G'],
    comparisonSlugs: [
      'motorola-edge-60-pro-vale-a-pena',
      'iphone-15-rosa-o-que-voce-precisa-saber',
    ],
    paragraphs: [
      'A falta de slot para cartão microSD na maioria dos smartphones modernos transformou o armazenamento interno em critério crítico de longevidade. O Motorola Edge 60 5G (ASIN B0F51KRTX1) resolve esse problema de forma definitiva oferecendo 512 GB nativos em um chassi curvo sofisticado.',
    ],
    sections: [
      {
        id: 'armazenamento-e-desempenho',
        heading: 'Por que 512 GB + RAM combinada mudam a vida útil do celular',
        paragraphs: [
          'Com meio terabyte de espaço livre, você passa anos sem precisar apagar vídeos de viagens, conversas antigas ou jogos pesados para liberar atualização do sistema. A RAM estendida (chegando a até 24 GB combinados com RAM Boost) também ajuda a segurar aplicativos abertos em segundo plano.',
          'Em uso cotidiano — banco, redes sociais, mapas e streaming — o aparelho entrega fluidez consistente e ótima recepção 5G.',
        ],
      },
      {
        id: 'tela-e-construcao',
        heading: 'Tela Quad-Curve e resistência para o uso real',
        paragraphs: [
          'Assim como o irmão maior, o modelo entrega tela Quad-Curve de visual limpo e proteção reforçada contra água e poeira. É um celular confortável para digitação com uma mão e leitura de conteúdo em ambientes bem iluminados.',
        ],
      },
      {
        id: 'quando-subir-para-pro',
        heading: 'Economizar no Edge 60 ou investir no Edge 60 Pro?',
        paragraphs: [
          'Se a diferença de preço na promoção for pequena, o Motorola Edge 60 Pro compensa pela bateria de 6000 mAh e recarga mais veloz. Se a diferença for grande e você valoriza os 512 GB, o Edge 60 5G entrega excelente equilíbrio financeiro.',
        ],
      },
    ],
    highlights: [
      '512 GB de armazenamento interno sem precisar de nuvem paga',
      'Tela Quad-Curve com design fino e bordas discretas',
      'Conjunto de câmeras com sensor Sony',
      'Ultrarresistência para uso diário sem medo de chuva',
    ],
    pros: [
      'Espaço interno raro nessa faixa de preço',
      'Ótimo custo por gigabyte para quem guarda muitos arquivos',
      'Experiência Android limpa e fluida',
    ],
    cons: [
      'Bateria e velocidade de recarga ficam abaixo do irmão Edge 60 Pro',
      'Películas para tela curva exigem aplicação cuidadosa',
    ],
    specs: [
      { label: 'Modelo', value: 'Motorola Edge 60 5G' },
      { label: 'ASIN verificado', value: 'B0F51KRTX1' },
      { label: 'Armazenamento', value: '512 GB internos' },
      { label: 'Memória', value: 'Até 24 GB (RAM + RAM Boost)' },
      { label: 'Tela', value: 'Quad-Curve' },
      { label: 'Câmeras', value: 'Sensores Sony' },
      { label: 'Conectividade', value: '5G, Wi-Fi e NFC' },
    ],
    buyingChecklist: [
      'Compare o preço exato do dia contra o Motorola Edge 60 Pro antes de fechar.',
      'Confirme que a variação selecionada na Amazon corresponde aos 512 GB.',
      'Use capa protetora compatível com tela curva para preservar as bordas.',
    ],
    faq: [
      {
        question: 'Os 24 GB de RAM são todos físicos?',
        answer:
          'Não. Esse número soma a memória RAM física com a memória virtual (RAM Boost) emprestada do armazenamento interno.',
      },
      {
        question: 'O aparelho tem NFC para pagamento por aproximação?',
        answer:
          'Sim, funciona normalmente com Carteira do Google e apps bancários.',
      },
      {
        question: 'Preciso pagar iCloud ou Google One com 512 GB?',
        answer:
          'Para armazenamento local, não — mas manter backup em nuvem das fotos mais importantes segue recomendável em caso de perda ou roubo.',
      },
    ],
    usageTips:
      'Use o gerenciador de fotos para arquivar vídeos antigos em resolução cheia sem perder a praticidade de ter tudo à mão no bolso.',
  },
  {
    id: 'iphone-15-rosa',
    slug: 'iphone-15-rosa-o-que-voce-precisa-saber',
    indexLabel: '06',
    authorId: AUTHOR_ID,
    asin: 'B0CP69NT2N',
    modelCode: 'Apple iPhone 15 128 GB — Rosa',
    title: 'iPhone 15 Rosa (128 GB): Ainda vale a pena como porta de entrada na Apple?',
    shortTitle: 'iPhone 15 Rosa 128GB',
    category: 'Smartphones',
    kind: 'Review',
    datePublished: '2026-01-18',
    dateFormatted: '18 jan 2026',
    updatedDate: UPDATED_DATE,
    updatedFormatted: UPDATED_LABEL,
    readTime: '8 min',
    rating: 9.4,
    popularity: 96,
    summary:
      'Tudo o que você precisa saber antes de comprar o iPhone 15 Rosa de 128 GB: impacto real do USB-C, câmera de 48 MP com zoom 2x, Dynamic Island, tela 60 Hz e por que ele mantém ótimo valor de revenda.',
    verdict:
      'O ponto de equilíbrio mais inteligente para entrar ou atualizar no ecossistema Apple sem pagar valores de lançamento das linhas Pro.',
    idealFor:
      'Quem busca qualidade de vídeo líder no Instagram/TikTok, USB-C universal e longevidade garantida de atualizações do iOS.',
    notRecommendedFor:
      'Quem faz questão de tela de 120 Hz (ProMotion), grava muito em 4K 60 fps precisando de 256 GB+ ou prefere recarga muito rápida com fonte na caixa.',
    storeName: 'Amazon Brasil',
    affiliateUrl: amazonCanonical('B0CP69NT2N'),
    originalPostPath: '/iphone-15-rosa-o-que-voce-precisa-saber/',
    coverStatus: 'photo',
    image: '/src/assets/images/review_iphone_15_1798433181700.jpg',
    imageAlt: 'iPhone 15 Rosa em alumínio e vidro fosco sobre bancada de mármore claro',
    featured: true,
    keywords: ['iphone', 'iphone 15', 'apple', 'rosa', '128gb', 'smartphone', 'ios', 'usb-c'],
    contextualTerms: ['iPhone 15 Rosa', 'iPhone 15'],
    comparisonSlugs: [
      'motorola-edge-60-pro-vale-a-pena',
      'airpods-4-com-cancelamento-ativo-de-ruido-vale-a-pena',
    ],
    paragraphs: [
      'Entre todas as gerações padrão lançadas pela Apple nos últimos anos, o iPhone 15 (ASIN B0CP69NT2N) foi a que trouxe o pacote de mudanças mais palpável no uso real: abandonou o antigo conector Lightning em favor do USB-C, incorporou a Dynamic Island no topo da tela e saltou para um sensor principal de 48 MP com acabamento traseiro fosco.',
    ],
    sections: [
      {
        id: 'camera-e-video',
        heading: 'Câmera de 48 MP, zoom óptico recortado 2x e vídeo de referência',
        paragraphs: [
          'A mudança de 12 MP para 48 MP não serve apenas para aumentar o tamanho do arquivo. Por padrão, o iPhone 15 salva imagens otimizadas de 24 MP com nitidez visivelmente superior e destrava um corte central em 2x que se comporta como uma segunda lente dedicada para retratos.',
          'Em vídeo, a estabilização e a transição suave de exposição continuam fazendo diferença para quem produz stories, reels e registros de família — especialmente quando combinado com a captação limpa dos AirPods 4 ANC.',
        ],
      },
      {
        id: 'usb-c-e-acabamento',
        heading: 'USB-C universal e acabamento Rosa fosco',
        paragraphs: [
          'Na cor Rosa, o pigmento é fundido diretamente no vidro traseiro fosco. Além de visual discreto e elegante, a textura evita marcas de dedo constantes e reduz a sensação escorregadia. As bordas em alumínio levemente arredondadas também tornaram a pegada mais agradável que a do iPhone 14.',
          'A porta USB-C finalmente permite compartilhar o mesmo carregador de notebooks modernos, iPads e fones sem fio — simplificando viagens.',
        ],
      },
      {
        id: 'limitacoes-e-concorrentes',
        heading: 'Tela de 60 Hz e 128 GB: pontos honestos de atenção',
        paragraphs: [
          'Dois pontos merecem reflexão antes da compra. Primeiro: a tela permanece em 60 Hz. Se você nunca usou um smartphone de 120 Hz, não vai notar incômodo — mas quem vem de um Android fluido como o Motorola Edge 60 Pro sente a diferença inicial nas rolagens.',
          'Segundo: 128 GB atendem bem com iCloud ou limpeza periódica, porém ficam apertados rapidamente para quem grava muitos vídeos longos em 4K.',
        ],
      },
    ],
    highlights: [
      'Câmera principal de 48 MP com retratos automáticos e zoom 2x de ótima nitidez',
      'Porta USB-C compatível com acessórios modernos e carregadores universais',
      'Dynamic Island para acompanhar entregas, música e timers sem abrir apps',
      'Vidro traseiro fosco na cor Rosa com toque suave e menos marcas de dedo',
    ],
    pros: [
      'Consistência fotográfica e de vídeo muito acima da média para redes sociais',
      'Excelente brilho sob sol forte e acabamento impecável',
      'Longos anos de suporte do iOS e alto valor de revenda no Brasil',
    ],
    cons: [
      'Taxa de atualização travada em 60 Hz',
      'Fonte de tomada não vem inclusa na caixa',
      '128 GB exigem gestão de espaço ou nuvem para quem grava muito vídeo em 4K',
    ],
    specs: [
      { label: 'Modelo / Cor', value: 'Apple iPhone 15 — Rosa' },
      { label: 'ASIN verificado', value: 'B0CP69NT2N' },
      { label: 'Armazenamento', value: '128 GB' },
      { label: 'Câmera traseira', value: '48 MP principal + 12 MP ultra-angular' },
      { label: 'Tela', value: 'Super Retina XDR OLED 6,1" (60 Hz)' },
      { label: 'Conector', value: 'USB-C' },
      { label: 'Recursos frontais', value: 'Dynamic Island e Face ID' },
      { label: 'Proteção', value: 'Ceramic Shield + IP68' },
    ],
    buyingChecklist: [
      'Separe um carregador USB-C de pelo menos 20 W (de preferência original ou certificado).',
      'Verifique se o vendedor oferece garantia oficial Apple de 1 ano e nota fiscal.',
      'Confirme se 128 GB atendem seu histórico atual de armazenamento antes de optar por esta versão.',
    ],
    faq: [
      {
        question: 'O carregador antigo de iPhone (Lightning) funciona no iPhone 15?',
        answer:
          'O cabo antigo Lightning não encaixa. A caixa acompanha cabo USB-C para USB-C; basta usar uma fonte USB-C compatível.',
      },
      {
        question: 'A câmera realmente evoluiu muito em relação ao iPhone 13/14?',
        answer:
          'Sim. Além dos 48 MP e do modo retrato automático, o processamento de luz forte (HDR) e o zoom digital 2x mostram salto claro.',
      },
      {
        question: 'Vale a pena pagar mais pelo iPhone 15 Pro?',
        answer:
          'Apenas se você fizer questão de tela de 120 Hz, lente telefoto 3x e recursos de gravação profissional ProRes. Para a maioria das pessoas, o iPhone 15 padrão é o melhor negócio.',
      },
    ],
    usageTips:
      'Mantenha a resolução padrão em 24 MP nos ajustes de câmera para equilibrar nitidez excelente com economia real de espaço nos 128 GB.',
  },
];
