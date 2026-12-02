import { ArrowUpRight } from 'lucide-react';
import {
  ADDON_COLUMNS,
  FEATURED_MENU,
  buildOrderLink,
} from '../data/menuData';

const MARQUEE_WORDS = [
  'AÇAÍ PURO',
  'CREME DE NINHO',
  'BORDA TRUFADA',
  'GRANOLA ARTESANAL',
  'FRUTAS FRESCAS',
  'XERÉM · RJ',
];

export function EditorialMenu() {
  return (
    <section
      id="cardapio"
      className="relative z-20 bg-[#f4f1ec] text-[#141018] pt-24 pb-10 md:pt-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-14">
        {/* Section Header — "THE LINEUP" style */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#141018]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-price text-xs uppercase tracking-[0.26em] text-[#4a1259]">
              CARDÁPIO ASSINATURA · MONTADO NA HORA
            </p>
            <h2 className="mt-2 font-display text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.88] text-[#141018]">
              O CARDÁPIO
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#544b5c]">
            Escolha entre nossos clássicos em camadas ou a taça gourmet com
            borda trufada. Todos disponíveis para retirada em Xerém ou delivery
            rápido.
          </p>
        </div>

        {/* 3-Column Studio Product Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {FEATURED_MENU.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between"
            >
              <div>
                {/* 4:3 Studio Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6e1d8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute left-3 top-3 bg-[#141018] px-2.5 py-1 font-mono-price text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f4f1ec]">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Title & Editorial Copy */}
                <div className="mt-5">
                  <p className="font-mono-price text-[11px] uppercase tracking-[0.2em] text-[#4a1259]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl leading-[1.08] text-[#141018] md:text-[2.1rem]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#544b5c]">
                    {item.description}
                  </p>
                </div>

                {/* Price Variants Table (All-Star Burgers inspired) */}
                <div className="mt-5 border-t border-[#141018]/15 pt-3">
                  {item.variants.map((variant) => (
                    <div
                      key={variant.label}
                      className="flex items-center justify-between border-b border-[#141018]/10 py-2 text-xs"
                    >
                      <span className="font-mono-price uppercase tracking-[0.14em] text-[#3b3342]">
                        {variant.label}
                      </span>
                      <span className="font-mono-price font-semibold text-[#141018]">
                        {variant.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={buildOrderLink(item.name)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-between border border-[#141018] px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#141018] transition hover:bg-[#141018] hover:text-[#f4f1ec]"
              >
                <span>Pedir {item.name.split(' ')[0]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        {/* Second Row — Add-ons & Extras (Editorial 3-column list like "TIMEOUT FRIES / MILKSHAKES") */}
        <div className="mt-20 border-t border-[#141018]/15 pt-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {ADDON_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="font-mono-price text-[11px] uppercase tracking-[0.22em] text-[#4a1259]">
                  {col.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl text-[#141018] md:text-3xl">
                  {col.title}
                </h3>
                <ul className="mt-5 divide-y divide-[#141018]/12 border-t border-b border-[#141018]/12">
                  {col.items.map((addon) => (
                    <li
                      key={addon.name}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <span className="text-[#2c2533]">{addon.name}</span>
                      <span className="font-mono-price text-xs font-semibold text-[#141018]">
                        {addon.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Giant Typographic Marquee Strip (matching All-Star Burgers bottom ticker) */}
      <div className="mt-20 overflow-hidden border-y border-[#141018]/12 bg-[#ece7de] py-5">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
            (word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="flex items-center gap-10 font-display text-4xl text-[#141018]/18 md:text-6xl"
              >
                <span>{word}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#4a1259]/40" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
