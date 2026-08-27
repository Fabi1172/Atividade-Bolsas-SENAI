export type BagCategory = 'all' | 'tote' | 'crossbody' | 'bucket' | 'clutch' | 'backpack';

export type LeatherColor = 'cognac' | 'cafe' | 'preto' | 'nude' | 'terracota';

export type YarnType = 'Fio Náutico Premium 5mm' | 'Cordão 100% Algodão' | 'Fio de Malha Selecionado' | 'Fio com Brilho Metalizado';

export type LeatherType = 'Couro Bovino Floater Legítimo' | 'Couro Vaqueta Liso' | 'Couro Rústico com Toque Cera';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: BagCategory;
  price: number;
  installments: string;
  image: string;
  gallery: string[];
  yarnType: YarnType;
  leatherType: LeatherType;
  leatherColorName: string;
  leatherColorHex: string;
  crochetColorName: string;
  crochetColorHex: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  strapType: string;
  hardware: string;
  lining: string;
  weight: string;
  description: string;
  details: string[];
  inStock: boolean;
  craftingTimeDays: number;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface CustomBagConfig {
  modelId: string;
  modelName: string;
  crochetColor: {
    id: string;
    name: string;
    hex: string;
    textureUrl?: string;
  };
  leatherColor: {
    id: string;
    name: string;
    hex: string;
  };
  hardwareFinish: {
    id: string;
    name: string;
    hex: string;
  };
  liningPattern: {
    id: string;
    name: string;
    desc: string;
  };
  monogramText: string;
  strapOption: string;
  basePrice: number;
  estimatedDays: number;
}

export interface CartItem {
  id: string;
  productId?: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  isCustom?: boolean;
  customDetails?: {
    crochetColor: string;
    leatherColor: string;
    hardware: string;
    monogram?: string;
  };
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  bagModel: string;
  comment: string;
  verifiedPurchase: boolean;
}
