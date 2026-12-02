import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { CupSizeId } from '../data/acaiData';

interface InteractiveAcaiCupProps {
  size: CupSizeId;
  toppings: readonly string[];
  /** Incrementar para disparar replay da cascata de montagem */
  replayKey?: number;
  compact?: boolean;
}

const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 18,
  mass: 0.7,
};

/**
 * InteractiveAcaiCup — O copo (ou taça gourmet) do Açaí das Morenas montado AO VIVO!
 * Cada ingrediente selecionado cai de cima com gravidade + bounce e forma camadas
 * reais dentro do copo transparente, com colher verde icônica e logo circular da marca.
 */
export function InteractiveAcaiCup({
  size,
  toppings,
  replayKey = 0,
  compact = false,
}: InteractiveAcaiCupProps) {
  const prefersReduced = useReducedMotion();

  const has = (id: string) => toppings.includes(id);
  const isTaca = size === 'taca';
  const scaleFactor =
    size === '300ml' ? 0.88 : size === '700ml' ? 1.08 : size === 'taca' ? 1.03 : 1.0;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        compact ? 'h-[340px] w-full' : 'h-[400px] w-full sm:h-[440px]'
      }`}
    >
      {/* Halo suave de creme e verde atrás do copo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(22,163,74,0.16) 0%, rgba(95,26,99,0.12) 48%, transparent 72%)',
        }}
      />

      <motion.div
        key={`${size}-${replayKey}`}
        animate={{ scale: scaleFactor }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        className="animate-cup-float relative flex items-center justify-center"
      >
        <svg
          viewBox="0 0 280 350"
          className={compact ? 'h-[320px] w-[260px]' : 'h-[375px] w-[300px] sm:h-[410px] sm:w-[330px]'}
          role="img"
          aria-label={`Copo de açaí ${size} com ${toppings.length} acompanhamentos`}
        >
          <defs>
            {/* Recorte interno do copo ou taça */}
            <clipPath id={`cup-clip-${replayKey}`}>
              {isTaca ? (
                <path d="M56 122 C56 218, 92 252, 140 256 C188 252, 224 218, 224 122 Z" />
              ) : (
                <path d="M62 116 L84 294 C86 306, 108 314, 140 314 C172 314, 194 306, 196 294 L218 116 Z" />
              )}
            </clipPath>

            {/* Gradiente rico do açaí cremoso */}
            <linearGradient id="acaiFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D2172" />
              <stop offset="52%" stopColor="#4B124F" />
              <stop offset="100%" stopColor="#2F0A33" />
            </linearGradient>

            {/* Gradiente de brilho do copo transparente */}
            <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0.48)" />
              <stop offset="22%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="78%" stopColor="rgba(255,255,255,0.04)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.34)" />
            </linearGradient>

            {/* Gradiente do logo circular verde das Morenas */}
            <linearGradient id="morenaGreenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>

          {/* Sombra no chão */}
          <ellipse cx="140" cy="326" rx="68" ry="12" fill="rgba(42,10,46,0.14)" />

          {/* Colher verde icônica do Açaí das Morenas entrando pelo topo */}
          <motion.g
            initial={prefersReduced ? false : { y: -40, rotate: -18, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ ...SPRING_BOUNCE, delay: 0.2 }}
            style={{ transformOrigin: '185px 115px' }}
          >
            <path
              d="M174 130 L212 36 C215 29, 224 31, 222 39 L188 134 Z"
              fill="#22C55E"
              stroke="#14532D"
              strokeWidth="2"
            />
            <ellipse
              cx="218"
              cy="33"
              rx="8"
              ry="4"
              transform="rotate(22 218 33)"
              fill="#4ADE80"
            />
          </motion.g>

          {/* Tubete Wafer (quando selecionado) */}
          <AnimatePresence>
            {has('tubete') && (
              <motion.g
                key="tubete"
                initial={prefersReduced ? false : { y: -80, x: -20, rotate: -25, opacity: 0 }}
                animate={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={SPRING_BOUNCE}
              >
                <rect
                  x="76"
                  y="34"
                  width="14"
                  height="96"
                  rx="6"
                  transform="rotate(-22 83 82)"
                  fill="#C68642"
                  stroke="#78350F"
                  strokeWidth="1.8"
                />
                <path
                  d="M74 52 L92 60 M79 70 L97 78 M84 88 L102 96"
                  stroke="#78350F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Base / haste da taça quando modo Taça Gourmet */}
          {isTaca && (
            <g>
              <path
                d="M128 254 L152 254 L147 308 L178 318 L102 318 L133 308 Z"
                fill="rgba(255,255,255,0.82)"
                stroke="#D8C9BA"
                strokeWidth="2"
              />
              <ellipse cx="140" cy="318" rx="40" ry="6" fill="rgba(255,255,255,0.9)" stroke="#D8C9BA" strokeWidth="1.5" />
            </g>
          )}

          {/* CONTEÚDO INTERNO DO COPO (camadas animadas dentro do clipPath) */}
          <g clipPath={`url(#cup-clip-${replayKey})`}>
            {/* 1. Massa principal de Açaí Cremoso subindo com onda */}
            <motion.g
              initial={prefersReduced ? false : { y: 185 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect x="40" y="128" width="200" height="200" fill="url(#acaiFill)" />
              <path
                className="animate-acai-wave"
                d="M30 132 Q65 120 100 132 T170 132 T240 132 T310 132 L310 160 L30 160 Z"
                fill="#5F1A63"
              />
            </motion.g>

            {/* 2. Camada intercalada de Creme de Ninho (meio do copo) */}
            <AnimatePresence>
              {has('creme-ninho') && (
                <motion.g
                  key="layer-ninho"
                  initial={prefersReduced ? false : { y: -90, opacity: 0, scaleY: 0.4 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  exit={{ opacity: 0, scaleY: 0.2 }}
                  transition={SPRING_BOUNCE}
                  style={{ transformOrigin: '140px 210px' }}
                >
                  <path
                    d="M45 202 Q90 192 140 204 T235 200 L235 232 Q185 242 140 230 T45 234 Z"
                    fill="#FFF6E3"
                  />
                  <path
                    d="M45 205 Q95 198 140 207 T235 204"
                    stroke="#FDE68A"
                    strokeWidth="2.5"
                    fill="none"
                    opacity="0.7"
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {/* 3. Camada de Granola / Paçoca no fundo/meio */}
            <AnimatePresence>
              {(has('granola') || has('pacoca')) && (
                <motion.g
                  key="layer-crunch"
                  initial={prefersReduced ? false : { y: -70, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={SPRING_BOUNCE}
                >
                  <rect
                    x="55"
                    y="256"
                    width="170"
                    height="15"
                    rx="6"
                    fill={has('pacoca') ? '#D9A066' : '#C58B3B'}
                    opacity="0.88"
                  />
                  <circle cx="96" cy="263" r="3" fill="#92400E" />
                  <circle cx="122" cy="266" r="2.5" fill="#FEF3C7" />
                  <circle cx="152" cy="262" r="3.2" fill="#92400E" />
                  <circle cx="178" cy="265" r="2.8" fill="#FEF3C7" />
                </motion.g>
              )}
            </AnimatePresence>

            {/* 4. Ganache de Chocolate escorrendo pela borda interna */}
            <AnimatePresence>
              {has('ganache') && (
                <motion.path
                  key="layer-ganache"
                  initial={prefersReduced ? false : { y: -60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ ...SPRING_BOUNCE, damping: 22 }}
                  d="M45 120 L235 120 L235 148 C222 148, 218 176, 206 176 C194 176, 192 146, 178 146 C164 146, 160 192, 146 192 C132 192, 130 150, 114 150 C98 150, 94 182, 82 182 C70 182, 66 146, 45 148 Z"
                  fill="#3F1D0D"
                  opacity="0.94"
                />
              )}
            </AnimatePresence>
          </g>

          {/* Borda trufada de chocolate e amendoim na Taça Gourmet */}
          {isTaca && (
            <g>
              <path
                d="M52 122 C52 138, 228 138, 228 122 C228 112, 52 112, 52 122 Z"
                fill="#4A2511"
              />
              {[68, 86, 106, 126, 148, 168, 188, 208].map((cx, idx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={124 + (idx % 2) * 4}
                  r="3"
                  fill={idx % 2 === 0 ? '#E6B87A' : '#C88D4B'}
                />
              ))}
            </g>
          )}

          {/* TOPO DO COPO — INGREDIENTES CAINDO COM GRAVIDADE + QUICANDO */}
          {/* Nuvem de Leite em Pó no topo */}
          <AnimatePresence>
            {has('leite-po') && (
              <motion.g
                key="top-leite-po"
                initial={prefersReduced ? false : { y: -55, opacity: 0, scale: 0.7 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={SPRING_BOUNCE}
              >
                <ellipse cx="140" cy="118" rx="68" ry="16" fill="#FFFBEB" />
                <ellipse cx="115" cy="112" rx="34" ry="12" fill="#FEF3C7" opacity="0.8" />
                <ellipse cx="166" cy="113" rx="30" ry="11" fill="#FFFBEB" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Espiral de Chantilly no topo */}
          <AnimatePresence>
            {has('chantilly') && (
              <motion.g
                key="top-chantilly"
                initial={prefersReduced ? false : { y: -70, scale: 0.4, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={SPRING_BOUNCE}
                style={{ transformOrigin: '140px 98px' }}
              >
                <path
                  d="M94 114 C94 96, 186 96, 186 114 C186 124, 94 124, 94 114 Z"
                  fill="#FFFFFF"
                  stroke="#E7DFD7"
                  strokeWidth="1.5"
                />
                <path
                  d="M108 100 C108 82, 172 82, 172 100 C172 108, 108 108, 108 100 Z"
                  fill="#FFFFFF"
                  stroke="#E7DFD7"
                  strokeWidth="1.5"
                />
                <path
                  d="M124 84 C124 68, 148 64, 152 74 C156 84, 158 88, 152 90 C138 94, 124 92, 124 84 Z"
                  fill="#FFFFFF"
                  stroke="#E7DFD7"
                  strokeWidth="1.5"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Cubos de Brownie caindo */}
          <AnimatePresence>
            {has('brownie') && (
              <motion.g
                key="top-brownie"
                initial={prefersReduced ? false : { y: -110, rotate: -14, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={SPRING_BOUNCE}
              >
                <rect x="86" y="96" width="22" height="18" rx="4" transform="rotate(-12 97 105)" fill="#3E1F13" stroke="#241008" strokeWidth="1.5" />
                <rect x="158" y="94" width="22" height="18" rx="4" transform="rotate(14 169 103)" fill="#4A2511" stroke="#241008" strokeWidth="1.5" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Fatias de Banana caindo */}
          <AnimatePresence>
            {has('banana') && (
              <motion.g
                key="top-banana"
                initial={prefersReduced ? false : { y: -120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ ...SPRING_BOUNCE, delay: 0.03 }}
              >
                <ellipse cx="106" cy="108" rx="14" ry="9" transform="rotate(-15 106 108)" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
                <ellipse cx="176" cy="109" rx="14" ry="9" transform="rotate(18 176 109)" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Cubos de Manga caindo */}
          <AnimatePresence>
            {has('manga') && (
              <motion.g
                key="top-manga"
                initial={prefersReduced ? false : { y: -115, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={SPRING_BOUNCE}
              >
                <rect x="126" y="96" width="16" height="14" rx="4" transform="rotate(10 134 103)" fill="#FB923C" stroke="#EA580C" strokeWidth="1.5" />
                <rect x="148" y="102" width="15" height="13" rx="4" transform="rotate(-12 155 108)" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Morangos frescos pousando no topo */}
          <AnimatePresence>
            {has('morango') && (
              <motion.g
                key="top-morango"
                initial={prefersReduced ? false : { y: -135, scale: 0.75, opacity: 0 }}
                animate={{ y: 0, scale: 1, opacity: 1 }}
                exit={{ y: -45, opacity: 0 }}
                transition={{ ...SPRING_BOUNCE, delay: 0.05 }}
              >
                {/* Morango esquerdo */}
                <g transform="translate(110 82) rotate(-14)">
                  <path d="M14 4 C24 4, 28 16, 14 30 C0 16, 4 4, 14 4 Z" fill="#E11D48" stroke="#9F1239" strokeWidth="1.4" />
                  <path d="M8 6 L14 0 L20 6 L14 8 Z" fill="#16A34A" />
                  <circle cx="10" cy="14" r="1.1" fill="#FDE68A" />
                  <circle cx="17" cy="16" r="1.1" fill="#FDE68A" />
                  <circle cx="13" cy="22" r="1.1" fill="#FDE68A" />
                </g>
                {/* Morango direito */}
                <g transform="translate(148 80) rotate(14)">
                  <path d="M14 4 C24 4, 28 16, 14 30 C0 16, 4 4, 14 4 Z" fill="#E11D48" stroke="#9F1239" strokeWidth="1.4" />
                  <path d="M8 6 L14 0 L20 6 L14 8 Z" fill="#16A34A" />
                  <circle cx="10" cy="14" r="1.1" fill="#FDE68A" />
                  <circle cx="17" cy="16" r="1.1" fill="#FDE68A" />
                  <circle cx="13" cy="22" r="1.1" fill="#FDE68A" />
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* Gotas Chocshow & Confetes Coloridos chovendo */}
          <AnimatePresence>
            {has('chocshow') && (
              <motion.g
                key="top-chocshow"
                initial={prefersReduced ? false : { y: -90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={SPRING_BOUNCE}
              >
                {[92, 118, 138, 162, 184].map((cx, i) => (
                  <circle key={cx} cx={cx} cy={112 - (i % 2) * 8} r="4.2" fill="#4A2511" />
                ))}
              </motion.g>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {has('confetes') && (
              <motion.g
                key="top-confetes"
                initial={prefersReduced ? false : { y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={SPRING_BOUNCE}
              >
                <circle cx="96" cy="116" r="4.5" fill="#EC4899" />
                <circle cx="122" cy="108" r="4.5" fill="#38BDF8" />
                <circle cx="144" cy="118" r="4.5" fill="#FACC15" />
                <circle cx="164" cy="108" r="4.5" fill="#22C55E" />
                <circle cx="186" cy="116" r="4.5" fill="#F97316" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Contorno e reflexo do copo transparente / taça */}
          {isTaca ? (
            <path
              d="M56 122 C56 218, 92 252, 140 256 C188 252, 224 218, 224 122 Z"
              fill="url(#glassShine)"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3"
            />
          ) : (
            <>
              <path
                d="M62 116 L84 294 C86 306, 108 314, 140 314 C172 314, 194 306, 196 294 L218 116 Z"
                fill="url(#glassShine)"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="3"
              />
              {/* Borda superior arredondada do copo */}
              <ellipse
                cx="140"
                cy="116"
                rx="80"
                ry="11"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="3"
              />
            </>
          )}

          {/* Adesivo Circular Verde Oficial da Marca no centro do copo */}
          <g transform={isTaca ? 'translate(140 194)' : 'translate(140 218)'}>
            <circle r="31" fill="url(#morenaGreenGrad)" stroke="#14532D" strokeWidth="2.2" />
            <circle r="27" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            {/* Frutinhas de açaí no canto superior direito do selo */}
            <circle cx="14" cy="-14" r="3.6" fill="#461249" stroke="#FFFFFF" strokeWidth="0.9" />
            <circle cx="19" cy="-10" r="3.2" fill="#5F1A63" stroke="#FFFFFF" strokeWidth="0.9" />
            <circle cx="12" cy="-9" r="3.2" fill="#2A0A2E" stroke="#FFFFFF" strokeWidth="0.9" />
            <text
              x="0"
              y="-3"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              AÇAÍ
            </text>
            <text
              x="0"
              y="7"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.8"
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              DAS MORENAS
            </text>
            <text
              x="0"
              y="16"
              textAnchor="middle"
              fill="#DCFCE7"
              fontSize="6.4"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="1.2"
            >
              XERÉM
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
