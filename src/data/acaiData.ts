export type CupSizeId = '300ml' | '500ml' | '700ml' | 'taca';

export interface CupSizeOption {
  id: CupSizeId;
  label: string;
  subtitle: string;
  scale: number;
  heightRatio: number;
}

export type ToppingCategory = 'cremes' | 'frutas' | 'crocantes';

export interface ToppingItem {
  id: string;
  name: string;
  category: ToppingCategory;
  color: string;
  badge?: string;
}

export const BRAND = {
  name: 'Açaí das Morenas',
  city: 'Xerém',
  handle: '@acai.dasmorenasxerem',
  instagramUrl: 'https://www.instagram.com/acai.dasmorenasxerem/',
  deliveryUrl: 'https://pedir.delivery/acaidasmorenas-xerem',
  whatsappRaw: '5521979467946',
  whatsappDisplay: '(21) 97946-7946',
  followers: '8,9 mil+',
  years: 7,
  dailyKg: 120,
  hoursLabel: 'Todos os dias · 14:00 até 00:00',
  tagline: '7 anos fazendo parte dos seus melhores momentos',
  location: 'Xerém · Duque de Caxias, RJ',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Acai+das+Morenas+Xerem+Duque+de+Caxias+RJ',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá, Açaí das Morenas Xerém! 💚 Vim pelo site e gostaria de fazer um pedido.';
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}

export function getAcaiOpenStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const hour = now.getHours();
  if (hour >= 14 && hour <= 23) {
    return { isOpen: true, label: 'Aberto agora · até 00:00' };
  }
  return { isOpen: false, label: 'Abre hoje às 14:00' };
}

export const CUP_SIZES: readonly CupSizeOption[] = [
  { id: '300ml', label: 'Copo 300ml', subtitle: 'Na medida certa', scale: 0.88, heightRatio: 0.9 },
  { id: '500ml', label: 'Copo 500ml', subtitle: 'O favorito da galera', scale: 1.0, heightRatio: 1.0 },
  { id: '700ml', label: 'Copo 700ml', subtitle: 'Caprichado ao extremo', scale: 1.09, heightRatio: 1.08 },
  { id: 'taca', label: 'Taça Gourmet', subtitle: 'Borda trufada na loja', scale: 1.05, heightRatio: 1.02 },
];

export const TOPPINGS: readonly ToppingItem[] = [
  // Cremes & Coberturas
  { id: 'creme-ninho', name: 'Creme de Ninho', category: 'cremes', color: '#FFF4DC', badge: 'Sucesso' },
  { id: 'ganache', name: 'Ganache de Chocolate', category: 'cremes', color: '#4A2511' },
  { id: 'chantilly', name: 'Chantilly', category: 'cremes', color: '#FFFFFF' },
  { id: 'leite-po', name: 'Leite em Pó', category: 'cremes', color: '#FEF9EC' },

  // Frutas Frescas
  { id: 'morango', name: 'Morango', category: 'frutas', color: '#E11D48', badge: 'Fresco' },
  { id: 'banana', name: 'Banana', category: 'frutas', color: '#FACC15' },
  { id: 'manga', name: 'Manga', category: 'frutas', color: '#FB923C' },

  // Crocantes & Especiais (dos posts reais)
  { id: 'brownie', name: 'Brownie', category: 'crocantes', color: '#3E1F13', badge: 'Top' },
  { id: 'chocshow', name: 'Chocshow (Gotas)', category: 'crocantes', color: '#5C3317' },
  { id: 'granola', name: 'Granola', category: 'crocantes', color: '#C58B3B' },
  { id: 'pacoca', name: 'Paçoca', category: 'crocantes', color: '#D4A373' },
  { id: 'confetes', name: 'Confetes Coloridos', category: 'crocantes', color: '#EC4899' },
  { id: 'tubete', name: 'Tubete Wafer', category: 'crocantes', color: '#B45309' },
];

export const PRESET_COMBOS = [
  {
    id: 'morenas-classic',
    name: 'Clássico das Morenas',
    desc: 'Creme de Ninho, Morango, Banana, Leite em Pó e Granola',
    size: '500ml' as CupSizeId,
    toppings: ['creme-ninho', 'morango', 'banana', 'leite-po', 'granola'],
  },
  {
    id: 'chocolatra',
    name: 'Taça Chocolatra',
    desc: 'Ganache, Brownie, Chocshow, Chantilly, Morango e Tubete',
    size: 'taca' as CupSizeId,
    toppings: ['ganache', 'brownie', 'chocshow', 'chantilly', 'morango', 'tubete'],
  },
  {
    id: 'tropical',
    name: 'Explosão Tropical',
    desc: 'Creme de Ninho, Morango, Manga, Paçoca e Confetes',
    size: '700ml' as CupSizeId,
    toppings: ['creme-ninho', 'morango', 'manga', 'pacoca', 'confetes'],
  },
] as const;

export const CLIENT_QUOTES = [
  {
    quote: 'O melhor açaí de Xerém! Bem cremoso e sempre caprichado nos recheios.',
    source: 'Comentário de cliente no Instagram',
  },
  {
    quote: 'Super indico, amei o atendimento! Nosso ponto favorito de fim de tarde.',
    source: 'Comentário de cliente no Instagram',
  },
  {
    quote: 'Tudo muito gostoso — o creme de Ninho fica perfeito em qualquer combinação.',
    source: 'Comentário de cliente no Instagram',
  },
] as const;

export const MARQUEE_TAGS = [
  'AÇAÍ CREMOSO ARTESANAL',
  'CREME DE NINHO',
  'TAÇA GOURMET',
  'MORANGO & BANANA FRESCOS',
  'BROWNIE & CHOCSHOW',
  'LOJA FÍSICA & DELIVERY',
  '14:00 ATÉ 00:00',
  '7 ANOS EM XERÉM 💚',
] as const;
