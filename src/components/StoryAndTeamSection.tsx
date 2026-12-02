import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Instagram, Quote, Sparkles, Users } from 'lucide-react';
import { BRAND, CLIENT_QUOTES } from '../data/acaiData';

gsap.registerPlugin(ScrollTrigger);

export function StoryAndTeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Contadores animados ao entrar na tela (GSAP ScrollTrigger)
      gsap.utils.toArray<HTMLElement>('.story-counter').forEach((el) => {
        const target = Number(el.dataset.target ?? '0');
        const prefix = el.dataset.prefix ?? '';
        const suffix = el.dataset.suffix ?? '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      gsap.from('.story-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="historia" ref={sectionRef} className="px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="story-grid grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* História real */}
          <div className="story-reveal lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-[0.18em] text-morena-green-dark uppercase">
              <Heart className="h-3.5 w-3.5 fill-morena-green text-morena-green" aria-hidden="true" />
              Nossa História &amp; Equipe
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-acai-900 sm:text-4xl">
              De 4 kg por dia para mais de{' '}
              <span className="text-morena-green">120 kg de açaí num único dia.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Há <strong className="font-semibold text-acai-900">7 anos</strong> o Açaí das
              Morenas faz parte dos melhores momentos de Xerém. O que começou com muita
              dedicação e 4 kg vendidos por dia hoje move uma equipe apaixonada por cada
              detalhe — do preparo artesanal do açaí e do Creme de Ninho até o cuidado
              diário depois que a loja fecha.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Também acreditamos em retribuir o carinho da nossa comunidade, com ações
              especiais como a distribuição gratuita de garrafinhas de açaí no Dia das
              Crianças e o Dia do Cliente.
            </p>

            {/* Números com contador GSAP */}
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="acai-card rounded-2xl p-4 text-center">
                <span
                  className="story-counter block font-display text-3xl font-bold text-acai-900"
                  data-target="7"
                  data-suffix="+"
                >
                  7+
                </span>
                <span className="mt-1 block text-xs font-semibold text-ink-subtle">
                  Anos de história
                </span>
              </div>
              <div className="acai-card rounded-2xl p-4 text-center">
                <span
                  className="story-counter block font-display text-3xl font-bold text-morena-green"
                  data-target="120"
                  data-prefix="+"
                  data-suffix="kg"
                >
                  +120kg
                </span>
                <span className="mt-1 block text-xs font-semibold text-ink-subtle">
                  Produção diária
                </span>
              </div>
              <div className="acai-card rounded-2xl p-4 text-center">
                <span
                  className="story-counter block font-display text-3xl font-bold text-acai-900"
                  data-target="8960"
                  data-prefix="+"
                >
                  +8960
                </span>
                <span className="mt-1 block text-xs font-semibold text-ink-subtle">
                  Seguidores reais
                </span>
              </div>
            </div>
          </div>

          {/* Depoimentos reais do Instagram + Equipe */}
          <div className="story-reveal space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-morena-green-soft px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-morena-green text-white">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-acai-900">
                    “Pequenos detalhes constroem grandes negócios.”
                  </p>
                  <p className="text-xs text-ink-muted">
                    Equipe Açaí das Morenas · Xerém 💚
                  </p>
                </div>
              </div>
              <Sparkles className="hidden h-5 w-5 text-morena-green sm:block" aria-hidden="true" />
            </div>

            {CLIENT_QUOTES.map((item) => (
              <blockquote
                key={item.quote}
                className="acai-card rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <Quote className="mt-0.5 h-5 w-5 shrink-0 text-acai-700/40" aria-hidden="true" />
                  <div>
                    <p className="text-sm leading-relaxed font-medium text-ink">
                      “{item.quote}”
                    </p>
                    <footer className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-subtle">
                      <Instagram className="h-3.5 w-3.5 text-berry" aria-hidden="true" />
                      {item.source} · {BRAND.handle}
                    </footer>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
