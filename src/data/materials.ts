export interface MaterialInfo {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  advantages: string[];
  careTip: string;
}

export const YARN_MATERIALS: MaterialInfo[] = [
  {
    id: 'nautical-yarn',
    title: 'Fio Náutico Premium de Alta Tenacidade',
    subtitle: 'Estrutura firme, toque aveludado e resistência à umidade',
    badge: 'Mais Resistente & Durável',
    description: 'Composto por fibras de poliéster de alta tenacidade com alma interna macia, o fio náutico é a referência absoluta em bolsas de luxo. Ele garante pontos milimetricamente definidos e uma bolsa que não deforma, não desbota sob o sol e não cria bolinhas (pilling).',
    advantages: [
      'Não absorve umidade nem odores do ambiente',
      'Estrutura encorpada que mantém o shape da bolsa ereto',
      'Secagem rápida e facilidade ímpar de limpeza',
      'Cores vibrantes e resistentes aos raios UV',
    ],
    careTip: 'Pode ser higienizado com esponja macia ou pano de microfibra com sabão neutro.',
  },
  {
    id: 'cotton-cord',
    title: 'Cordão 100% Algodão Puro Penteado',
    subtitle: 'Toque natural, textura orgânica e estética boho chic',
    badge: '100% Natural & Ecológico',
    description: 'Fibras de algodão natural selecionadas de fiação brasileira sustentável. Oferece um toque orgânico, aconchegante e respirável, ideal para modelos de passeio, praia sofisticada e composições diurnas leves.',
    advantages: [
      'Sensação térmica agradável e toque suave na pele',
      'Fibras biodegradáveis e tingimento ecológico livre de metais pesados',
      'Textura encorpada que valoriza pontos em relevo como o ponto pipoca e favo',
    ],
    careTip: 'Evite imersão prolongada em água; limpe a seco ou com pano levemente umedecido.',
  },
  {
    id: 'metallic-lurex',
    title: 'Fio com Trama Metalizada (Lurex Nobre)',
    subtitle: 'Brilho acetinado e sofisticação para noites e eventos',
    badge: 'Coleção Festa & Noite',
    description: 'Fio especial tramado com microfilamentos metálicos que refletem a luz ambiente de maneira sutil e refinada, sem aspecto ríspido ou áspero ao toque.',
    advantages: [
      'Brilho sofisticado que não solta purpurina',
      'Leveza e caimento impecável para clutches e bolsas de mão',
      'Acabamento premium que valoriza joias e acessórios dourados ou prateados',
    ],
    careTip: 'Guarde sempre no saquinho de cetim para evitar atrito com zíperes externos.',
  },
];

export const LEATHER_MATERIALS: MaterialInfo[] = [
  {
    id: 'leather-floater',
    title: 'Couro Bovino Legítimo Floater',
    subtitle: 'Textura granulada clássica, maciez extrema e alta durabilidade',
    badge: 'Couro Genuíno de Alta Gama',
    description: 'O couro Floater passa por um processo especial de tamboreamento contínuo que realça os poros naturais e o relevo característico. É extremamente resistente a arranhões e marcas de uso diário, sendo a escolha ideal para alças confortáveis e bases de bolsas.',
    advantages: [
      'Super macio nos ombros e nas mãos, sem rigidez incômoda',
      'Oculta micro-riscos graças ao grão natural texturizado',
      'Curtimento com insumos vegetais que não ressecam com facilidade',
    ],
    careTip: 'Aplique hidratante neutro ou cera de carnaúba a cada 6 meses para manter o brilho.',
  },
  {
    id: 'leather-vaqueta',
    title: 'Couro Vaqueta Liso Premium',
    subtitle: 'Superfície acetinada uniforme, elegância clássica e firmeza',
    badge: 'Acabamento Alta Costura',
    description: 'Com toque liso e acabamento nobre acetinado, a vaqueta proporciona linhas retas, abas estruturadas e cortes precisos que emolduram o crochê com refinamento arquitetônico.',
    advantages: [
      'Visual minimalista e atemporal',
      'Bordas com acabamento italiano selado e lixado à mão',
      'Perfeito para detalhes de fechamento, abas e etiquetas de monograma',
    ],
    careTip: 'Evite contato direto com álcool em gel ou perfumes.',
  },
  {
    id: 'leather-waxed',
    title: 'Couro Rústico com Toque Cera',
    subtitle: 'Envelhecimento nobre com pátina única ao longo dos anos',
    badge: 'Edições Limitadas Heritage',
    description: 'Tratado com ceras naturais de abelha que reagem à temperatura e ao manuseio, desenvolvendo marcas de vida e tons sombreados deslumbrantes que tornam cada bolsa uma peça exclusiva no mundo.',
    advantages: [
      'Ganha beleza e história conforme é usado',
      'Cheiro inconfundível de couro tradicional nobre',
      'Espessura reforçada que suporta anos de tração sem ceder',
    ],
    careTip: 'Pequenos riscos podem ser amenizados apenas esfregando a ponta dos dedos aquecida.',
  },
];

export const CRAFTING_STEPS = [
  {
    step: '01',
    title: 'Curadoria de Fios e Matérias-Primas',
    description: 'Selecionamos manualmente novelos de fio náutico sem emendas e couros legítimos de curtumes certificados, com controle de espessura e tonalidade uniforme.',
  },
  {
    step: '02',
    title: 'Ponto a Ponto: O Tecimento Manual',
    description: 'Cada bolsa leva entre 12 e 40 horas de crochê executado por artesãs mestras, aplicando tensão precisa nos pontos baixos centrados para garantir simetria milimétrica e corpo auto-sustentável.',
  },
  {
    step: '03',
    title: 'Corte, Furação e Pesponto do Couro',
    description: 'As peças de couro (fundos, alças, fechos) são cortadas a navalha, têm as bordas seladas e são perfuradas artesanalmente para permitir a junção perfeita com a trama de crochê através de costura manual encerada.',
  },
  {
    step: '04',
    title: 'Forração Nobre e Aplicação de Ferragens',
    description: 'Adicionamos forros internos em linho ou sarja com bolsos funcionais e montamos as ferragens em banho ouro com verniz cataforético protetor contra maresia e oxidação.',
  },
];
