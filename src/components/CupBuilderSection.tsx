import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  BRAND,
  CUP_SIZES,
  PRESET_COMBOS,
  TOPPINGS,
  buildWhatsAppUrl,
  type CupSizeId,
  type ToppingCategory,
} from '../data/acaiData';
import { InteractiveAcaiCup } from './InteractiveAcaiCup';

const CATEGORY_TABS: readonly { id: ToppingCategory; label: string }[] = [
  { id: 'cremes', label: 'Cremes & Coberturas' },
  { id: 'frutas', label: 'Frutas Frescas' },
  { id: 'crocantes', label: 'Crocantes & Doces' },
];

export function CupBuilderSection() {
  const prefersReduced = useReducedMotion();
  const [size, setSize] = useState<CupSizeId>('500ml');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    'creme-ninho',
    'morango',
    'granola',
    'leite-po',
  ]);
  const [activeCategory, setActiveCategory] = useState<ToppingCategory>('cremes');
  const [replayKey, setReplayKey] = useState(0);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (presetSize: CupSizeId, presetToppings: readonly string[]) => {
    setSize(presetSize);
    setSelectedToppings([...presetToppings]);
    setReplayKey((k) => k + 1);
  };

  const selectedSizeObj = CUP_SIZES.find((s) => s.id === size) ?? CUP_SIZES[1];
  const selectedNames = TOPPINGS.filter((t) => selectedToppings.includes(t.id)).map((t) => t.name);

  const whatsappOrderText = [
    `Olá, Açaí das Morenas Xerém! 💚 Acabei de montar meu açaí no site:`,
    `• Recipiente: ${selectedSizeObj?.label ?? size}`,
    selectedNames.length > 0
      ? `• Recheios e acompanhamentos: ${selectedNames.join(', ')}`
      : `• Recheios: Açaí puro cremoso`,
    `Podem confirmar o valor e o tempo de entrega / retirada?`,
  ].join('\n');

  const visibleToppings = TOPPINGS.filter((t) => t.category === activeCategory);

  return (
    <section id="montar" className="px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-[0.18em] text-morena-green-dark uppercase">
              <Sparkles className="h-4 w-4 text-morena-green" aria-hidden="true" />
              Experiência Interativa
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-acai-900 sm:text-4xl lg:text-[42px]">
              Escolha o tamanho e{' '}
              <span className="text-morena-green">monte seu copo ao vivo.</span>
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              Clique nos cremes, frutas e crocantes para ver cada camada cair no copo em
              tempo real — depois envie sua montagem pronta para o pedido!
            </p>
          </div>

          {/* Combos prontos com 1 clique */}
          <div className="flex flex-wrap gap-2">
            {PRESET_COMBOS.map((combo) => (
              <button
                key={combo.id}
                type="button"
                onClick={() => applyPreset(combo.size, combo.toppings)}
                className="rounded-full border border-line-strong bg-white px-3.5 py-2 text-xs font-bold text-acai-900 shadow-xs transition-colors hover:border-morena-green hover:bg-morena-green-soft hover:text-morena-green-dark"
              >
                ✦ {combo.name}
              </button>
            ))}
          </div>
        </div>

        {/* Palco Interativo (Copo à esquerda + Controles à direita) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Palco do Copo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="acai-card rounded-3xl p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="block font-display text-lg font-bold text-acai-900">
                    {selectedSizeObj?.label}
                  </span>
                  <span className="text-xs text-ink-subtle">
                    {selectedNames.length} {selectedNames.length === 1 ? 'item selecionado' : 'itens selecionados'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setReplayKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-bold text-acai-900 transition-colors hover:border-acai-800 hover:bg-acai-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Animar de novo
                </button>
              </div>

              <InteractiveAcaiCup
                size={size}
                toppings={selectedToppings}
                replayKey={replayKey}
              />

              {/* Resumo dos itens montados */}
              <div className="mt-2 rounded-2xl bg-cream p-4">
                <p className="text-[11px] font-bold tracking-wider text-ink-subtle uppercase">
                  Seu açaí montado
                </p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-ink">
                  {selectedNames.length > 0
                    ? selectedNames.join(' · ')
                    : 'Açaí cremoso puro — clique ao lado para adicionar camadas!'}
                </p>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={buildWhatsAppUrl(whatsappOrderText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-morena-green px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-morena-green-dark"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Pedir no WhatsApp
                  </a>
                  <a
                    href={BRAND.deliveryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-acai-900 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-acai-800"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Cardápio Delivery
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Controles de Montagem */}
          <div className="space-y-6 lg:col-span-7">
            {/* Passo 1: Tamanho / Recipiente */}
            <div className="acai-card rounded-3xl p-6">
              <p className="font-display text-xs font-bold tracking-[0.16em] text-morena-green-dark uppercase">
                Passo 1 · Recipiente
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-acai-900">
                Copo ou Taça Gourmet?
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {CUP_SIZES.map((option) => {
                  const active = size === option.id;
                  return (
                    <motion.button
                      key={option.id}
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      onClick={() => setSize(option.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-acai-900 bg-acai-900 text-white shadow-sm'
                          : 'border-line bg-cream text-ink hover:border-acai-700/40'
                      }`}
                    >
                      <div>
                        <span className="block font-display text-base font-bold">
                          {option.label}
                        </span>
                        <span
                          className={`text-xs ${
                            active ? 'text-acai-100' : 'text-ink-subtle'
                          }`}
                        >
                          {option.subtitle}
                        </span>
                      </div>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          active
                            ? 'bg-morena-green text-white'
                            : 'border border-line-strong bg-white'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Passo 2: Cremes, Frutas e Crocantes */}
            <div className="acai-card rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.16em] text-morena-green-dark uppercase">
                    Passo 2 · Recheios &amp; Camadas
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-acai-900">
                    Toque para jogar no copo
                  </h3>
                </div>

                {selectedToppings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedToppings([])}
                    className="text-xs font-semibold text-ink-subtle underline hover:text-berry"
                  >
                    Limpar recheios
                  </button>
                )}
              </div>

              {/* Abas de categoria com pill animada */}
              <div
                role="tablist"
                aria-label="Categorias de recheios"
                className="mt-5 inline-flex flex-wrap gap-1.5 rounded-2xl border border-line bg-cream p-1.5"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                        active ? 'text-white' : 'text-ink-muted hover:text-acai-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="acai-topping-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-acai-900"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Grid de ingredientes clicáveis */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {visibleToppings.map((item) => {
                  const active = selectedToppings.includes(item.id);
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                      onClick={() => toggleTopping(item.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                        active
                          ? 'border-morena-green bg-morena-green-soft text-acai-950 shadow-xs'
                          : 'border-line bg-white text-ink hover:border-line-strong hover:bg-cream'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 rounded-full border border-black/15 shadow-inner"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <span className="block text-sm font-bold text-acai-900">
                            {item.name}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-bold tracking-wider text-morena-green-dark uppercase">
                              ★ {item.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          active
                            ? 'bg-morena-green text-white'
                            : 'border border-line-strong bg-cream text-ink-subtle'
                        }`}
                      >
                        {active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : '+'}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
