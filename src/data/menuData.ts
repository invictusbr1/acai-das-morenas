export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  badge?: string;
  variants: { label: string; price: string }[];
}

export interface AddonColumn {
  title: string;
  subtitle: string;
  items: { name: string; price: string }[];
}

export const WHATSAPP_NUMBER = '5521999999999';
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

export function buildOrderLink(itemName: string) {
  const msg = encodeURIComponent(
    `Olá, Açaí das Morenas! Quero pedir: ${itemName}.`
  );
  return `${WHATSAPP_BASE}${msg}`;
}

export const HERO_CALLOUTS = [
  {
    id: 'topo',
    label: 'MORANGO FRESCO & CALDA TRUFADA',
    detail: 'Frutas selecionadas do dia + fio de chocolate',
    side: 'right' as const,
    topPercent: 17,
  },
  {
    id: 'frutas',
    label: 'BANANA & MORANGO FATIADOS',
    detail: 'Corte fresco na hora da montagem',
    side: 'left' as const,
    topPercent: 30,
  },
  {
    id: 'acai',
    label: 'AÇAÍ PURO ULTRA-CREMOSO',
    detail: 'Textura densa de verdade, zero cristais de gelo',
    side: 'right' as const,
    topPercent: 42,
  },
  {
    id: 'granola',
    label: 'GRANOLA ARTESANAL CROCANTE',
    detail: 'Aveia tostada, mel e castanhas selecionadas',
    side: 'left' as const,
    topPercent: 54,
  },
  {
    id: 'creme',
    label: 'CREME DE LEITE NINHO AVELUDADO',
    detail: 'Receita exclusiva da casa em camada generosa',
    side: 'right' as const,
    topPercent: 66,
  },
  {
    id: 'base',
    label: 'BASE DE AÇAÍ 500ML',
    detail: 'Camadas equilibradas da primeira à última colherada',
    side: 'right' as const,
    topPercent: 80,
  },
];

const BASE = import.meta.env.BASE_URL;

export const FEATURED_MENU: MenuItem[] = [
  {
    id: 'classico',
    name: 'CLÁSSICO DAS MORENAS',
    subtitle: 'O MAIS PEDIDO EM XERÉM',
    description:
      'Camadas generosas de açaí puro, creme de Leite Ninho aveludado, granola crocante, morango e banana frescos.',
    image: `${BASE}images/menu_classico.jpg`,
    badge: 'BEST-SELLER',
    variants: [
      { label: 'COPO 300ML', price: 'R$ 18,00' },
      { label: 'COPO 500ML', price: 'R$ 24,00' },
      { label: 'COPO 700ML', price: 'R$ 31,00' },
    ],
  },
  {
    id: 'taca-trufada',
    name: 'TAÇA GOURMET TRUFADA',
    subtitle: 'BORDA DE AVELÃ & TUBETE',
    description:
      'Nossa taça assinatura servida com borda trufada de chocolate com avelã, açaí cremoso, chantilly, morangos e tubete.',
    image: `${BASE}images/menu_taca.jpg`,
    badge: 'ASSINATURA',
    variants: [
      { label: 'TAÇA 450ML', price: 'R$ 32,00' },
      { label: 'TAÇA SUPREME', price: 'R$ 39,00' },
      { label: 'COMBO + COPO 500ML', price: 'R$ 54,00' },
    ],
  },
  {
    id: 'camadas-premium',
    name: 'COPO CAMADAS PREMIUM',
    subtitle: 'DUPLO CREME + TRUFADO',
    description:
      'Montagem vertical em 6 camadas: açaí puro, duplo creme de Ninho, calda trufada escura, granola artesanal e frutas.',
    image: `${BASE}images/menu_camadas.jpg`,
    variants: [
      { label: 'COPO 300ML', price: 'R$ 21,00' },
      { label: 'COPO 500ML', price: 'R$ 28,00' },
      { label: 'COPO 700ML', price: 'R$ 35,00' },
    ],
  },
];

export const ADDON_COLUMNS: AddonColumn[] = [
  {
    title: 'CREMES & COBERTURAS',
    subtitle: 'CAMADAS AVELUDADAS',
    items: [
      { name: 'Creme de Leite Ninho', price: '+ R$ 4,00' },
      { name: 'Creme de Avelã / Nutella', price: '+ R$ 6,00' },
      { name: 'Leite Condensado', price: '+ R$ 3,00' },
      { name: 'Calda de Chocolate Trufado', price: '+ R$ 4,50' },
    ],
  },
  {
    title: 'FRUTAS FRESCAS',
    subtitle: 'CORTADAS NA HORA',
    items: [
      { name: 'Morango Selecionado', price: '+ R$ 4,50' },
      { name: 'Banana Prata', price: '+ R$ 2,50' },
      { name: 'Kiwi Fresco', price: '+ R$ 4,50' },
      { name: 'Manga Palmer', price: '+ R$ 4,00' },
    ],
  },
  {
    title: 'CROCANTES & DOCES',
    subtitle: 'TEXTURA & CONTRASTE',
    items: [
      { name: 'Granola Artesanal', price: '+ R$ 3,00' },
      { name: 'Paçoca Triturada', price: '+ R$ 3,00' },
      { name: 'Ovomaltine Crocante', price: '+ R$ 4,50' },
      { name: 'Tubete / Bis / KitKat', price: '+ R$ 4,00' },
    ],
  },
];
