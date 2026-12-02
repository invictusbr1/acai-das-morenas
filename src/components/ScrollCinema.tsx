import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_CALLOUTS, buildOrderLink } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 177;

function frameUrl(index: number) {
  const num = String(Math.min(Math.max(index + 1, 1), TOTAL_FRAMES)).padStart(
    4,
    '0'
  );
  return `${import.meta.env.BASE_URL}frames/frame_${num}.webp`;
}

export function ScrollCinema() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const currentFrameRef = useRef(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  // Refs for GSAP-controlled overlays (zero React re-renders during scroll)
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);
  const transitionOverlayRef = useRef<HTMLDivElement | null>(null);
  const explodedOverlayRef = useRef<HTMLDivElement | null>(null);
  const comboOverlayRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const frameCounterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let isDestroyed = false;

    const drawFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
      // Find nearest loaded frame if exact frame still decoding
      let img = framesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 12; offset++) {
          const prev = framesRef.current[clamped - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = framesRef.current[clamped + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) return;

      const targetW = Math.round(cw * dpr);
      const targetH = Math.round(ch * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      // object-fit: cover math
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
        offsetY = (targetH - drawH) / 2;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
        offsetX = (targetW - drawW) / 2;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    // Prioritize key frames first (0, every 6th frame, then rest) for instant visual readiness
    const priorityOrder: number[] = [0];
    for (let i = 1; i < TOTAL_FRAMES; i += 6) priorityOrder.push(i);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (i % 6 !== 1) priorityOrder.push(i);
    }

    let loadedCount = 0;
    const loadOne = (idx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(idx);
      img.onload = () => {
        if (isDestroyed) return;
        framesRef.current[idx] = img;
        loadedCount++;
        if (idx === 0) {
          setHeroReady(true);
          drawFrame(0);
        }
        if (loadedCount % 6 === 0 || loadedCount === TOTAL_FRAMES) {
          setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        }
        if (Math.round(currentFrameRef.current) === idx) {
          drawFrame(idx);
        }
      };
    };

    // Staggered parallel loading in batches to avoid saturating browser decode queue
    let cursor = 0;
    const batchSize = 18;
    const loadNextBatch = () => {
      if (isDestroyed || cursor >= priorityOrder.length) return;
      const slice = priorityOrder.slice(cursor, cursor + batchSize);
      cursor += batchSize;
      slice.forEach(loadOne);
      if (cursor < priorityOrder.length) {
        window.setTimeout(loadNextBatch, 60);
      }
    };
    loadNextBatch();

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', handleResize);

    // GSAP ScrollTrigger Master Choreography
    const mm = gsap.matchMedia();
    const gsapCtx = gsap.context(() => {
      const state = { frame: 0 };

      // Master frame scrubbing
      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: (self) => {
            currentFrameRef.current = state.frame;
            drawFrame(state.frame);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (frameCounterRef.current) {
              const pct = Math.round(self.progress * 100);
              frameCounterRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
            }
          },
        },
      });

      // Synchronized editorial overlays timeline mapped 0 -> 1
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      // 0.00 - 0.14: Hero fades out as cup lifts
      tl.to(
        heroOverlayRef.current,
        { opacity: 0, y: -36, duration: 0.12, ease: 'power2.in' },
        0.04
      );

      // 0.18 - 0.34: Mid-transition editorial statement (brightening background)
      tl.fromTo(
        transitionOverlayRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
        0.18
      ).to(
        transitionOverlayRef.current,
        { opacity: 0, y: -24, duration: 0.06, ease: 'power2.in' },
        0.31
      );

      // 0.36 - 0.64: Exploded View ("AS CAMADAS") + staggered callouts
      tl.fromTo(
        explodedOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.05, ease: 'power2.out' },
        0.36
      );

      const calloutEls = section.querySelectorAll('.exploded-callout');
      tl.fromTo(
        calloutEls,
        { opacity: 0, x: (i) => (i % 2 === 0 ? 22 : -22) },
        {
          opacity: 1,
          x: 0,
          duration: 0.05,
          stagger: 0.009,
          ease: 'power2.out',
        },
        0.38
      );

      tl.to(
        explodedOverlayRef.current,
        { opacity: 0, duration: 0.06, ease: 'power2.in' },
        0.61
      );

      // 0.74 - 0.98: Combo Finale ("A EXPERIÊNCIA COMPLETA")
      tl.fromTo(
        comboOverlayRef.current,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.09, ease: 'power2.out' },
        0.74
      );
    }, section);

    return () => {
      isDestroyed = true;
      window.removeEventListener('resize', handleResize);
      gsapCtx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="experiencia"
      ref={sectionRef}
      className="relative h-[580vh] w-full bg-[#0e0c10]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0e0c10]">
        {/* HiDPI Canvas Frame Player */}
        <canvas
          ref={canvasRef}
          className="h-full w-full block"
          aria-label="Animação cinematográfica interativa do Açaí das Morenas"
        />

        {/* Subtle top/bottom vignette for legibility on dark acts */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35"
          aria-hidden="true"
        />

        {/* Loading indicator if first frame still loading */}
        {!heroReady && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0e0c10] text-[#f4f1ec]">
            <p className="font-display text-3xl tracking-wider">
              AÇAÍ DAS MORENAS
            </p>
            <p className="mt-2 font-mono-price text-xs uppercase tracking-[0.25em] text-white/60">
              Carregando experiência · {loadProgress}%
            </p>
          </div>
        )}

        {/* ============================================================
            ACT 1: HERO OVERLAY (0% - 16%)
           ============================================================ */}
        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 pb-10 pt-24 md:px-14 md:pb-12 md:pt-28"
        >
          <div className="flex items-start justify-between">
            <div className="inline-flex items-center gap-2 border border-white/15 bg-black/45 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#22c55e] animate-pulse" />
              <span className="font-mono-price text-[11px] uppercase tracking-[0.2em] text-white/90">
                XERÉM · RJ · ABERTO 14H ÀS 00H
              </span>
            </div>

            <div className="hidden text-right md:block">
              <p className="font-mono-price text-[11px] uppercase tracking-[0.22em] text-white/60">
                7 ANOS DE TRADIÇÃO
              </p>
              <p className="mt-1 font-mono-price text-xs font-semibold text-white/90">
                +120 KG BATIDOS / SEMANA
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <h1 className="font-display text-[clamp(3.2rem,6.4vw,6.2rem)] leading-[0.9] text-[#f4f1ec] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
                FEITO COMO
                <br />
                UM CLÁSSICO.
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80 md:text-base">
                Açaí puro ultra-cremoso, camadas artesanais de Leite Ninho,
                frutas frescas e granola crocante. Sem gelo. Sem economia.
              </p>

              <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#cardapio"
                  className="inline-flex items-center gap-2 bg-[#f4f1ec] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#141018] transition hover:bg-white"
                >
                  Ver Cardápio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildOrderLink('Copo Clássico das Morenas 500ml')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 bg-black/45 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md transition hover:border-white hover:bg-black/70"
                >
                  Pedir Delivery
                </a>
              </div>
            </div>

            <div className="hidden justify-end md:col-span-7 md:flex">
              <div className="flex items-center gap-3 text-white/75">
                <span className="font-mono-price text-[11px] uppercase tracking-[0.25em]">
                  ROLE PARA EXPLORAR AS CAMADAS
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40">
                  <ArrowDown className="h-4 w-4 animate-bounce" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            ACT 2: LIFT & BRIGHTEN TRANSITION (18% - 36%)
           ============================================================ */}
        <div
          ref={transitionOverlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-end px-6 opacity-0 md:px-16"
        >
          <div className="max-w-sm text-right">
            <p className="font-mono-price text-[11px] uppercase tracking-[0.26em] text-[#4a1259]">
              TEXTURA &amp; TEMPERATURA
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.92] text-[#141018]">
              CREMOSIDADE
              <br />
              SEM ATALHOS.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3b3342]">
              Cada copo é montado camada por camada na hora do pedido para
              manter o contraste perfeito entre o açaí gelado e a granola
              crocante.
            </p>
          </div>
        </div>

        {/* ============================================================
            ACT 3: EXPLODED VIEW — "AS CAMADAS" (38% - 64%)
           ============================================================ */}
        <div
          ref={explodedOverlayRef}
          id="camadas"
          className="pointer-events-none absolute inset-0 z-10 opacity-0"
        >
          {/* Editorial Title Bottom-Left (identical placement to "THE STACK") */}
          <div className="absolute bottom-10 left-6 md:bottom-14 md:left-14">
            <p className="font-mono-price text-[11px] uppercase tracking-[0.26em] text-[#4a1259]">
              ENGENHARIA DO SABOR · 6 CAMADAS
            </p>
            <h2 className="mt-1 font-display text-[clamp(2.8rem,5.5vw,5.4rem)] leading-[0.9] text-[#141018]">
              AS CAMADAS
            </h2>
          </div>

          {/* Synchronized Layer Callouts (Desktop) */}
          <div className="hidden md:block">
            {HERO_CALLOUTS.map((item) => {
              const isRight = item.side === 'right';
              return (
                <div
                  key={item.id}
                  style={{ top: `${item.topPercent}%` }}
                  className={`exploded-callout absolute flex items-center gap-3 ${
                    isRight
                      ? 'left-[61%] right-8 flex-row'
                      : 'left-8 right-[61%] flex-row-reverse text-right'
                  }`}
                >
                  <div className="flex items-center shrink-0">
                    <span className="h-2 w-2 rounded-full bg-[#4a1259]" />
                    <span className="h-[1px] w-12 bg-[#141018]/35 lg:w-20" />
                  </div>
                  <div className="max-w-[240px]">
                    <p className="font-mono-price text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141018]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#544b5c]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            ACT 4: COMBO FINALE OVERLAY (74% - 100%)
           ============================================================ */}
        <div
          ref={comboOverlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 pb-12 pt-24 opacity-0 md:px-14 md:pb-16 md:pt-28"
        >
          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 bg-[#4a1259] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              <Sparkles className="h-3.5 w-3.5" />
              TAÇA GOURMET + COPO 500ML
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,5.2vw,5rem)] leading-[0.9] text-[#f4f1ec] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
              A EXPERIÊNCIA
              <br />
              COMPLETA.
            </h2>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Borda trufada de avelã, tubete crocante, potinho de granola extra
              e leite condensado servido à parte. Perfeito para dividir — ou
              não.
            </p>
            <a
              href={buildOrderLink('Combo Taça Gourmet + Copo 500ml')}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 bg-[#f4f1ec] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#141018] transition hover:bg-white"
            >
              Pedir o Combo Agora
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom Cinema Scrubber Progress Bar */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-6 pb-2.5 md:px-14">
          <div className="h-[2px] flex-1 bg-white/15 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#7c2ae8]"
            />
          </div>
          <span
            ref={frameCounterRef}
            className="ml-4 font-mono-price text-[10px] tracking-[0.2em] text-white/60"
          >
            00%
          </span>
        </div>
      </div>
    </section>
  );
}
