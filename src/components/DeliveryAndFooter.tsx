import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/acaiData';

export function DeliveryAndFooter() {
  return (
    <>
      <section
        id="delivery"
        className="border-t border-line bg-white px-4 py-18 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-3xl border border-purple-200 bg-gradient-to-br from-acai-900 via-acai-800 to-acai-950 p-8 text-white shadow-xl sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-morena-green-bright">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {BRAND.hoursLabel}
                </span>

                <h2 className="mt-4 font-display text-3xl leading-tight font-bold sm:text-4xl">
                  Bateu aquela vontade de açaí?{' '}
                  <span className="text-morena-green-bright">Peça agora mesmo!</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-acai-100/90 sm:text-base">
                  Atendemos na loja física em Xerém e entregamos rapidinho no seu endereço
                  pelo nosso cardápio digital ou WhatsApp.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={BRAND.deliveryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-morena-green px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-morena-green-bright hover:text-acai-950"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Abrir Cardápio Delivery
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4 text-morena-green-bright" aria-hidden="true" />
                    WhatsApp {BRAND.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/8 p-6 lg:col-span-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-morena-green-bright" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold tracking-wider text-acai-100 uppercase">
                      Onde estamos
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{BRAND.location}</p>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-morena-green-bright hover:underline"
                    >
                      Ver no Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/15 pt-3 flex items-start gap-3">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-morena-green-bright" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold tracking-wider text-acai-100 uppercase">
                      Instagram Oficial
                    </p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-morena-green-bright"
                    >
                      {BRAND.handle} ({BRAND.followers})
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-cream px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-acai-900">
              Açaí das <span className="text-morena-green">Morenas</span> · Xerém 💚
            </p>
            <p className="text-xs text-ink-subtle">{BRAND.tagline}</p>
          </div>
          <p className="text-xs text-ink-subtle">
            © {new Date().getFullYear()} {BRAND.name} Xerém · Todos os direitos reservados
          </p>
        </div>
      </footer>
    </>
  );
}
