import { ArrowUpRight, Clock, Instagram, MapPin, Star } from 'lucide-react';
import { buildOrderLink } from '../data/menuData';

const METRICS = [
  { value: '7+', label: 'ANOS EM XERÉM' },
  { value: '+120KG', label: 'AÇAÍ POR SEMANA' },
  { value: '8.9K+', label: 'CLIENTES NO INSTAGRAM' },
  { value: '14H—00H', label: 'TODOS OS DIAS' },
];

const REVIEWS = [
  {
    quote:
      'O melhor açaí de Xerém sem comparação. Vem super cremoso, sem gelo e o creme de Ninho faz toda a diferença.',
    author: 'Cliente verificado · Xerém',
    rating: 5,
  },
  {
    quote:
      'A taça gourmet com borda trufada chega impecável e muito bem servida. Virou parada obrigatória no fim de semana.',
    author: 'Cliente verificado · Duque de Caxias',
    rating: 5,
  },
  {
    quote:
      'Atendimento rápido no delivery e montagem caprichada em camadas de verdade — não é só cobertura por cima.',
    author: 'Cliente verificado · Google Maps',
    rating: 5,
  },
];

export function BrandStory() {
  return (
    <>
      {/* Editorial Story & Google Proof Section */}
      <section
        id="historia"
        className="relative z-20 bg-[#f4f1ec] text-[#141018] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 md:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6">
              <p className="font-mono-price text-xs uppercase tracking-[0.26em] text-[#4a1259]">
                NOSSA HISTÓRIA · XERÉM, RJ
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.9] text-[#141018]">
                7 ANOS FAZENDO
                <br />
                DO JEITO CERTO.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#473f50]">
                O Açaí das Morenas nasceu em Xerém com uma regra simples: servir
                açaí de textura densa, ingredientes frescos e camadas generosas
                do fundo até a tampa. São mais de 120 kg de açaí servidos toda
                semana para quem valoriza sabor de verdade.
              </p>

              {/* Typographic Metrics Bar */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#141018]/15 pt-8 sm:grid-cols-4">
                {METRICS.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-3xl text-[#4a1259] md:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-1 font-mono-price text-[10px] uppercase tracking-[0.16em] text-[#544b5c]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Wide Photo + Reviews */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-[#141018]">
                <img
                  src={`${import.meta.env.BASE_URL}images/menu_combo_wide.jpg`}
                  alt="Combo Açaí das Morenas com taça trufada e copo em camadas"
                  loading="lazy"
                  className="h-64 w-full object-cover md:h-80"
                />
              </div>

              {/* Google Reviews Strip */}
              <div className="mt-8 border-t border-[#141018]/15 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#d97706]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono-price text-xs font-semibold uppercase tracking-[0.14em] text-[#141018]">
                      AVALIAÇÕES NO GOOGLE
                    </span>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Acai+das+Morenas+Xerem"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-price text-[11px] uppercase tracking-[0.16em] text-[#4a1259] hover:underline"
                  >
                    Ver no Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {REVIEWS.map((review, i) => (
                    <blockquote
                      key={i}
                      className="flex flex-col justify-between border border-[#141018]/12 bg-white/70 p-4"
                    >
                      <p className="text-xs leading-relaxed text-[#2c2533]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                      <footer className="mt-3 font-mono-price text-[10px] uppercase tracking-[0.12em] text-[#645c6b]">
                        {review.author}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Cinema Final CTA + Clean Architectural Footer */}
      <footer
        id="delivery"
        className="relative z-20 bg-[#0e0c10] text-[#f4f1ec] pt-24 pb-12"
      >
        <div className="mx-auto max-w-[1380px] px-6 md:px-14">
          <div className="grid grid-cols-1 items-end gap-10 border-b border-white/12 pb-16 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="font-mono-price text-xs uppercase tracking-[0.26em] text-[#a855f7]">
                DELIVERY &amp; RETIRADA EM XERÉM
              </p>
              <h2 className="mt-3 font-display text-[clamp(3rem,6.5vw,6rem)] leading-[0.88] text-[#f4f1ec]">
                BATEU A VONTADE?
                <br />
                PEÇA AGORA MESMO.
              </h2>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <a
                href={buildOrderLink('Meu pedido no Açaí das Morenas')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#f4f1ec] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#141018] transition hover:bg-white md:w-auto"
              >
                Pedir no WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="font-mono-price text-[11px] uppercase tracking-[0.18em] text-white/55">
                Entrega rápida · 14:00 às 00:00
              </span>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 text-xs text-white/60 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#a855f7]" />
                Xerém, Duque de Caxias — RJ
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#a855f7]" />
                Aberto todos os dias · 14h às 00h
              </span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                @acaidasmorenas
              </a>
            </div>

            <p className="font-mono-price text-[11px] uppercase tracking-[0.14em] text-white/45">
              © 2026 AÇAÍ DAS MORENAS · XERÉM
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
