import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { BRAND, MARQUEE_TAGS } from '../data/acaiData';
import { InteractiveAcaiCup } from './InteractiveAcaiCup';

const HERO_SEQUENCE = [
  'creme-ninho',
  'granola',
  'morango',
  'banana',
  'chantilly',
  'tubete',
] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [stepCount, setStepCount] = useState(1);

  // Coreografia automática de montagem do copo no Hero (respeita reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStepCount(HERO_SEQUENCE.length);
      return;
    }

    const interval = window.setInterval(() => {
      setStepCount((prev) => (prev >= HERO_SEQUENCE.length ? 1 : prev + 1));
    }, 1150);

    return () => window.clearInterval(interval);
  }, []);

  // Entrada editorial com GSAP
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-badge', { y: 12, opacity: 0, duration: 0.4 })
        .from('.hero-title-line', { yPercent: 100, opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.2')
        .from('.hero-desc', { y: 14, opacity: 0, duration: 0.42 }, '-=0.28')
        .from('.hero-cta', { y: 14, opacity: 0, duration: 0.42 }, '-=0.26')
        .from('.hero-cup-stage', { scale: 0.94, opacity: 0, duration: 0.6 }, 0.1);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const currentToppings = HERO_SEQUENCE.slice(0, stepCount);
  const marqueeItems = [...MARQUEE_TAGS, ...MARQUEE_TAGS];

  return (
    <section
      id="topo"
      ref={heroRef}
      className="bg-gradient-to-b from-white via-cream to-cream"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-16 lg:pb-18">
        {/* Coluna Editorial */}
        <div className="lg:col-span-6">
          <div className="hero-badge inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-morena-green-soft px-3.5 py-1 text-xs font-bold text-morena-green-dark">
              <Heart className="h-3.5 w-3.5 fill-morena-green text-morena-green" aria-hidden="true" />
              7 anos em Xerém
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-acai-100 px-3.5 py-1 text-xs font-bold text-acai-900">
              <Sparkles className="h-3.5 w-3.5 text-acai-700" aria-hidden="true" />
              {BRAND.followers} seguidores no Instagram
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl leading-[1.06] font-bold tracking-tight text-acai-900 sm:text-5xl lg:text-[54px]">
            <span className="block overflow-hidden">
              <span className="hero-title-line block">O açaí mais cremoso</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-title-line block text-morena-green">montado do seu jeito</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-title-line block">em Xerém.</span>
            </span>
          </h1>

          <p className="hero-desc mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Camadas generosas de açaí artesanal, nosso famoso{' '}
            <strong className="font-semibold text-acai-900">Creme de Ninho</strong>, frutas
            fresquinhas, brownie e recheios caprichados — na loja física ou no delivery até
            meia-noite.
          </p>

          <div className="hero-cta mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#montar"
              className="inline-flex items-center gap-2 rounded-full bg-acai-900 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-acai-900/20 transition-colors hover:bg-acai-800 sm:text-base"
            >
              Monte seu copo ao vivo
              <ArrowDown className="h-4 w-4 text-morena-green-bright" aria-hidden="true" />
            </a>

            <a
              href={BRAND.deliveryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-morena-green bg-morena-green-soft px-6 py-3.5 text-sm font-bold text-morena-green-dark transition-colors hover:bg-morena-green hover:text-white sm:text-base"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Pedir Delivery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Métricas reais verificadas */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-line bg-white p-3.5 text-center shadow-xs">
              <p className="font-display text-2xl font-bold text-acai-900">7 anos</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-subtle">De tradição em Xerém</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-3.5 text-center shadow-xs">
              <p className="font-display text-2xl font-bold text-morena-green">+120 kg</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-subtle">Produzidos num só dia</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-3.5 text-center shadow-xs">
              <p className="font-display text-2xl font-bold text-acai-900">14h–00h</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-subtle">Loja física &amp; delivery</p>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Palco do Copo Animado se montando sozinho */}
        <div className="hero-cup-stage lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-xl shadow-acai-900/8 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-acai-100 px-3 py-1 text-[11px] font-bold text-acai-900">
                <span className="h-2 w-2 rounded-full bg-morena-green" />
                Montagem ao vivo · {stepCount}/{HERO_SEQUENCE.length} camadas
              </span>
              <a
                href="#montar"
                className="text-xs font-bold text-morena-green-dark hover:underline"
              >
                Personalizar →
              </a>
            </div>

            <InteractiveAcaiCup size="500ml" toppings={currentToppings} compact />

            {/* Pílulas mostrando o que está caindo no copo agora */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              {HERO_SEQUENCE.map((id, idx) => {
                const added = idx < stepCount;
                const label =
                  id === 'creme-ninho'
                    ? 'Creme de Ninho'
                    : id === 'granola'
                      ? 'Granola'
                      : id === 'morango'
                        ? 'Morango'
                        : id === 'banana'
                          ? 'Banana'
                          : id === 'chantilly'
                            ? 'Chantilly'
                            : 'Tubete';
                return (
                  <span
                    key={id}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      added
                        ? 'bg-acai-900 text-white'
                        : 'bg-cream-alt text-ink-subtle'
                    }`}
                  >
                    {added ? '✓ ' : ''}
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee de Sabores */}
      <div
        aria-label="Destaques do Açaí das Morenas Xerém"
        className="marquee-acai-wrap overflow-hidden border-y border-line bg-white py-3.5"
      >
        <div className="animate-marquee-acai flex items-center gap-8 whitespace-nowrap">
          {marqueeItems.map((tag, idx) => (
            <div key={`${tag}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-xs font-bold tracking-[0.14em] text-acai-900 uppercase sm:text-sm">
                {tag}
              </span>
              <span aria-hidden="true" className="text-xs text-morena-green">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
