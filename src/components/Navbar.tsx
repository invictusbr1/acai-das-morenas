import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Clock, Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND, getAcaiOpenStatus } from '../data/acaiData';

const NAV_LINKS = [
  { href: '#montar', label: 'Monte seu Açaí' },
  { href: '#vitrine', label: 'Copo & Taça' },
  { href: '#historia', label: 'Nossa História' },
  { href: '#delivery', label: 'Delivery & Horários' },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const status = getAcaiOpenStatus();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 shadow-[0_1px_2px_rgba(42,10,46,0.04)]">
      <div className="bg-acai-900 px-4 py-1.5 text-center text-[11px] font-medium text-acai-100 sm:text-xs">
        <span className="inline-flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-morena-green-bright" aria-hidden="true" />
          <span>Loja física e delivery em Xerém · {BRAND.hoursLabel}</span>
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#topo" className="flex items-center gap-3">
          {/* Logo circular verde inspirada no selo oficial */}
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-morena-green-dark bg-gradient-to-br from-morena-green-bright to-morena-green text-xs font-extrabold text-white shadow-sm">
            AM
          </span>
          <div>
            <span className="block font-display text-lg leading-none font-bold text-acai-900">
              Açaí das <span className="text-morena-green">Morenas</span>
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-subtle">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpen ? 'bg-morena-green' : 'bg-amber-500'
                }`}
              />
              {status.label}
            </span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink-muted transition-colors hover:text-acai-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BRAND.deliveryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-morena-green px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-morena-green-dark"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Pedir Delivery
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-cream text-acai-900 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-cream-alt"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.deliveryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-morena-green px-4 py-3 text-sm font-bold text-white"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Pedir no Delivery Online
            </a>
          </nav>
        </div>
      )}

      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-acai-800 via-berry to-morena-green"
      />
    </header>
  );
}
