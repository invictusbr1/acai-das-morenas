import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/acaiData';

const SHOWCASE_CARDS = [
  {
    tag: 'Na loja física',
    title: 'Taças Gourmet com Borda Trufada',
    desc: 'Servida geladinha com borda de chocolate, amendoim triturado, creme de Ninho, morango fresco, chantilly e tubete.',
    img: './imagens/taca-gourmet.jpg',
    alt: 'Taça gourmet de açaí com borda de chocolate, morangos, creme de ninho, chantilly e tubete',
  },
  {
    tag: 'Delivery ou balcão',
    title: 'Copos em Camadas Caprichadas',
    desc: 'Açaí cremoso artesanal intercalado com creme de Ninho, brownie, leite em pó, banana, morango e granola.',
    img: './imagens/copo-camadas.jpg',
    alt: 'Copo transparente de açaí em camadas com creme de ninho, brownie, banana, morango e granola',
  },
  {
    tag: 'Ambiente acolhedor',
    title: 'Vitrine Fresca & Atendimento Próximo',
    desc: 'Espaço pensado para curtir com a família e amigos das 14h até meia-noite em Xerém, com acompanhamentos sempre frescos.',
    img: './imagens/loja-ambiente.jpg',
    alt: 'Ambiente acolhedor de açaiteria com parede branca, luzes quentes e vitrine de acompanhamentos frescos',
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function ShowcaseSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="vitrine" className="border-y border-line bg-white px-4 py-18 sm:px-6 sm:py-22 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-morena-green-dark uppercase">
              Copo ou Taça?
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-acai-900 sm:text-4xl">
              Feito na hora, cremoso de verdade e{' '}
              <span className="text-morena-green">caprichado em cada camada.</span>
            </h2>
          </div>

          <a
            href={BRAND.deliveryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-acai-900 hover:text-morena-green-dark"
          >
            Ver cardápio completo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SHOWCASE_CARDS.map((card, idx) => (
            <motion.article
              key={card.title}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE }}
              className="acai-card group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-alt">
                <img
                  src={card.img}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-acai-900 shadow-xs">
                  {card.tag}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-acai-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-4 text-right text-[11px] text-ink-subtle">
          * Imagens ilustrativas inspiradas nos formatos e acompanhamentos servidos pela loja.
        </p>
      </div>
    </section>
  );
}
