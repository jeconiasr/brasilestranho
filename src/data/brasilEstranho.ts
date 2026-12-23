export interface BookSpread {
  id: string;
  pageLabel: string;
  number: string;
  region: string;
  state: string;
  title: string;
  subtitle: string;
  caption: string;
  image?: string;
  imageAlt: string;
  pin?: { x: number; y: number };
  stats: Array<{ value: string; label: string }>;
  myth: string;
  truth: string;
  tip: string;
  isAtlasBonus?: boolean;
}

export interface PlaceSample {
  number: string;
  name: string;
  state: string;
  region: string;
  hook: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BOOK_SPREADS: BookSpread[] = [
  {
    id: 'fordlandia',
    pageLabel: 'Págs. 18–19',
    number: 'Nº 07',
    region: 'Norte',
    state: 'PA',
    title: 'Fordlândia',
    subtitle: 'A cidade americana que Henry Ford ergueu no meio da Amazônia',
    caption: 'Fordlândia (PA) — história completa, mapa e ruínas industriais.',
    image: '/src/assets/images/pagina_fordlandia_1797985695229.jpg',
    imageAlt: 'Caixa d’água metálica e galpão industrial de Fordlândia cercados pela Amazônia',
    pin: { x: 108, y: 66 },
    stats: [
      { value: '1928', label: 'ano de fundação' },
      { value: '1 mi ha', label: 'área concedida' },
      { value: '0', label: 'quilos de látex úteis' },
    ],
    myth: 'A cidade virou fantasma e ninguém mais mora lá.',
    truth: 'Cerca de mil pessoas ainda vivem em Aveiro, ao lado das ruínas preservadas.',
    tip: 'Acesso de barco pelo rio Tapajós a partir de Santarém ou Itaituba.',
  },
  {
    id: 'lencois',
    pageLabel: 'Págs. 46–47',
    number: 'Nº 21',
    region: 'Nordeste',
    state: 'MA',
    title: 'Lençóis Maranhenses',
    subtitle: 'O deserto de areia branca que enche de lagoas todos os anos',
    caption: 'Lençóis Maranhenses (MA) — por que não é um deserto de verdade.',
    image: '/src/assets/images/pagina_lencois_1797985696201.jpg',
    imageAlt: 'Dunas brancas dos Lençóis Maranhenses com lagoas verdes entre as cristas',
    pin: { x: 170, y: 74 },
    stats: [
      { value: '155 mil ha', label: 'área do parque' },
      { value: '1.200 mm', label: 'chuva por ano' },
      { value: '40 m', label: 'altura das dunas' },
    ],
    myth: 'As lagoas vêm da água do mar filtrada pela areia.',
    truth: 'Toda a água vem da chuva retida pelo subsolo impermeável.',
    tip: 'Melhor época: junho a agosto, com lagoas cheias e céu aberto.',
  },
  {
    id: 'queimada',
    pageLabel: 'Págs. 84–85',
    number: 'Nº 38',
    region: 'Sudeste',
    state: 'SP',
    title: 'Ilha da Queimada Grande',
    subtitle: 'O único lar da jararaca-ilhoa, onde desembarcar é proibido',
    caption: 'Ilha da Queimada Grande (SP) — regras da Marinha e do ICMBio.',
    image: '/src/assets/images/pagina_queimada_1797985695196.jpg',
    imageAlt: 'Vista aérea da Ilha da Queimada Grande cercada pelo mar agitado',
    pin: { x: 162, y: 185 },
    stats: [
      { value: '43 ha', label: 'área total da ilha' },
      { value: '35 km', label: 'da costa paulista' },
      { value: '1985', label: 'proibição de visitas' },
    ],
    myth: 'Há cinco cobras por metro quadrado na ilha inteira.',
    truth: 'Estimativas científicas apontam densidade menor, concentrada na mata.',
    tip: 'Visita permitida apenas a pesquisadores; barcos só chegam ao entorno.',
  },
  {
    id: 'paranapiacaba',
    pageLabel: 'Págs. 86–87',
    number: 'Nº 39',
    region: 'Sudeste',
    state: 'SP',
    title: 'Paranapiacaba',
    subtitle: 'A vila ferroviária inglesa escondida na neblina da Serra do Mar',
    caption: 'Paranapiacaba (SP) — arquitetura britânica a uma hora de São Paulo.',
    image: '/src/assets/images/pagina_paranapiacaba_1797985696341.jpg',
    imageAlt: 'Vila ferroviária de Paranapiacaba sob neblina densa com torre do relógio ao fundo',
    pin: { x: 164, y: 180 },
    stats: [
      { value: '1867', label: 'inauguração da linha' },
      { value: '796 m', label: 'altitude média' },
      { value: '2002', label: 'tombamento Iphan' },
    ],
    myth: 'O relógio é uma réplica exata do Big Ben londrino.',
    truth: 'O mecanismo foi fabricado em Londres, mas a torre tem desenho próprio.',
    tip: 'Acesso fácil por trem até Rio Grande da Serra e ônibus local.',
  },
  {
    id: 'canudos',
    pageLabel: 'Págs. 58–59',
    number: 'Nº 26',
    region: 'Nordeste',
    state: 'BA',
    title: 'Canudos Velha',
    subtitle: 'A cidade histórica que reaparece quando o açude baixa',
    caption: 'Canudos (BA) — história do sertão, barragem e melhor época.',
    image: '/src/assets/images/pagina_canudos_1797985696914.jpg',
    imageAlt: 'Ruínas de igreja de pedra emergindo na água do açude em Canudos',
    pin: { x: 194, y: 112 },
    stats: [
      { value: '1968', label: 'alagamento do açude' },
      { value: '1897', label: 'fim da guerra' },
      { value: '1993', label: 'criação do parque' },
    ],
    myth: 'A igreja atual é a mesma construída por Antônio Conselheiro.',
    truth: 'As ruínas emersas pertencem à segunda Canudos, alagada nos anos 60.',
    tip: 'Ruínas ficam mais visíveis no fim da estação seca, entre outubro e janeiro.',
  },
  {
    id: 'atlas-bonus',
    pageLabel: 'Págs. 116–125',
    number: 'BÔNUS',
    region: 'Brasil inteiro',
    state: 'BR',
    title: 'Mapa Geral & Guia Rápido',
    subtitle: 'Os 54 lugares em um só mapa, tabela de planejamento e checklist',
    caption: 'Bônus finais — mapa geral, tabela de épocas e checklist.',
    imageAlt: 'Mapa geral ilustrado com os 54 lugares do Brasil Estranho',
    pin: { x: 138, y: 132 },
    stats: [
      { value: '54', label: 'pontos georreferenciados' },
      { value: '27', label: 'estados e DF' },
      { value: '5', label: 'partes de Norte a Sul' },
    ],
    myth: 'Você precisa de semanas livres para conhecer esses lugares.',
    truth: 'Vários ficam a poucas horas de capitais e cabem em um fim de semana.',
    tip: 'Use o Guia Rápido para cruzar melhor época e nível de acesso.',
    isAtlasBonus: true,
  },
];

export const PLACE_SAMPLES: PlaceSample[] = [
  {
    number: 'Nº 07',
    name: 'Fordlândia',
    state: 'PA',
    region: 'Norte',
    hook: 'A cidade americana que Henry Ford construiu no meio da Amazônia.',
  },
  {
    number: 'Nº 38',
    name: 'Ilha da Queimada Grande',
    state: 'SP',
    region: 'Sudeste',
    hook: 'A ilha das cobras onde é proibido desembarcar.',
  },
  {
    number: 'Nº 21',
    name: 'Lençóis Maranhenses',
    state: 'MA',
    region: 'Nordeste',
    hook: 'O deserto de areia branca que não é um deserto.',
  },
  {
    number: 'Nº 26',
    name: 'Canudos',
    state: 'BA',
    region: 'Nordeste',
    hook: 'A cidade que reaparece quando a represa seca.',
  },
  {
    number: 'Nº 31',
    name: 'Fernando de Noronha',
    state: 'PE',
    region: 'Nordeste',
    hook: 'O lugar brasileiro onde praticamente não se nasce.',
  },
  {
    number: 'Nº 41',
    name: 'Itaúnas',
    state: 'ES',
    region: 'Sudeste',
    hook: 'A vila inteira que foi engolida pelas dunas em poucas décadas.',
  },
  {
    number: 'Nº 02',
    name: 'Monte Roraima',
    state: 'RR',
    region: 'Norte',
    hook: 'A montanha de topo plano que inspirou o romance "O Mundo Perdido".',
  },
  {
    number: 'Nº 39',
    name: 'Paranapiacaba',
    state: 'SP',
    region: 'Sudeste',
    hook: 'A vila ferroviária inglesa envolta pela neblina da serra paulista.',
  },
  {
    number: 'Nº 29',
    name: 'Pedra do Ingá',
    state: 'PB',
    region: 'Nordeste',
    hook: 'Inscrições esculpidas na rocha que ninguém conseguiu decifrar até hoje.',
  },
  {
    number: 'Nº 48',
    name: 'Guaíra e as Sete Quedas',
    state: 'PR',
    region: 'Sul',
    hook: 'A maior cachoeira em volume do mundo, que sumiu debaixo de uma represa.',
  },
];

export const BONUS_TABLE_PREVIEW = [
  { lugar: 'Monte Roraima (RR)', epoca: 'Out – Abr', acesso: 'Difícil (trilha)' },
  { lugar: 'Lençóis Maranhenses (MA)', epoca: 'Jun – Ago', acesso: 'Fácil (4x4)' },
  { lugar: 'Paranapiacaba (SP)', epoca: 'Mai – Ago', acesso: 'Fácil (trem)' },
  { lugar: 'Canudos Velha (BA)', epoca: 'Out – Jan', acesso: 'Médio (estrada)' },
  { lugar: 'Treze Tílias (SC)', epoca: 'Ano todo', acesso: 'Fácil (carro)' },
];

export const CHECKLIST_PREVIEW = [
  { id: 'c1', label: 'Fordlândia (PA) — ruínas da cidade americana' },
  { id: 'c2', label: 'Lençóis Maranhenses (MA) — lagoas entre dunas' },
  { id: 'c3', label: 'Serra da Capivara (PI) — pinturas rupestres' },
  { id: 'c4', label: 'Paranapiacaba (SP) — vila inglesa na neblina' },
  { id: 'c5', label: 'Treze Tílias (SC) — arquitetura tirolesa no Sul' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como eu recebo o livro depois da compra?',
    answer:
      'O acesso é imediato após a confirmação do pagamento. Você recebe um e-mail com o link para baixar o arquivo PDF completo (colorido, formato A4, 125 páginas).',
  },
  {
    question: 'É um livro físico ou digital?',
    answer:
      'É um livro digital em PDF. Ele foi diagramado em tamanho A4 justamente para funcionar bem tanto na tela quanto se você quiser imprimir em casa ou em uma gráfica.',
  },
  {
    question: 'Funciona bem no celular?',
    answer:
      'Sim. O PDF abre em qualquer celular, tablet ou computador usando o leitor padrão do aparelho. Você pode dar zoom nos mapas e ler off-line durante viagens.',
  },
  {
    question: 'Preciso ter assistido aos vídeos do canal?',
    answer:
      'Não. Cada lugar é contado do zero, com contexto histórico, mapa de localização, números marcantes e guia prático de acesso.',
  },
  {
    question: 'As informações de viagem são atuais?',
    answer:
      'Todos os dados foram conferidos em dezembro de 2026 em fontes oficiais. Como horários, regras de entrada e taxas podem mudar, cada lugar indica onde confirmar antes de sair.',
  },
  {
    question: 'Serve para estudar ou usar em sala de aula?',
    answer:
      'Sim. O material reúne geografia física, história regional, mapas baseados na malha oficial do IBGE e distingue claramente fatos documentados de lendas locais.',
  },
  {
    question: 'E se eu comprar e não gostar?',
    answer:
      'Você tem 7 dias corridos de garantia incondicional, conforme o Código de Defesa do Consumidor. Basta pedir o reembolso dentro do prazo para receber 100% do valor de volta.',
  },
];
