import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ScrollCinema } from './components/ScrollCinema';
import { EditorialMenu } from './components/EditorialMenu';
import { BrandStory } from './components/BrandStory';
import { buildOrderLink } from './data/menuData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0e0c10] text-[#f4f1ec]">
      {/* Minimalist Solid Editorial Header (matching All-Star Burgers top bar) */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#141018]/10 bg-[#f4f1ec] text-[#141018]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#experiencia"
            className="flex items-center gap-2.5 text-[#141018]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4a1259] font-display text-xs tracking-wider text-white">
              AM
            </span>
            <span className="font-display text-lg tracking-wide">
              AÇAÍ DAS MORENAS
            </span>
          </a>

          <nav className="hidden items-center gap-7 font-mono-price text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3b3342] md:flex">
            <a
              href="#experiencia"
              className="transition hover:text-[#4a1259]"
            >
              A Experiência
            </a>
            <a href="#cardapio" className="transition hover:text-[#4a1259]">
              Cardápio
            </a>
            <a href="#historia" className="transition hover:text-[#4a1259]">
              Nossa História
            </a>
            <a href="#delivery" className="transition hover:text-[#4a1259]">
              Delivery
            </a>
          </nav>

          <a
            href={buildOrderLink('Pedido pelo site Açaí das Morenas')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#4a1259] px-4 py-2 font-mono-price text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#350b41]"
          >
            Pedir Agora
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main>
        <ScrollCinema />
        <EditorialMenu />
        <BrandStory />
      </main>
    </div>
  );
}

export default App;
