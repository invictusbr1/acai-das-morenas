import { MotionConfig } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CupBuilderSection } from './components/CupBuilderSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { StoryAndTeamSection } from './components/StoryAndTeamSection';
import { DeliveryAndFooter } from './components/DeliveryAndFooter';
import { BRAND } from './data/acaiData';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-cream text-ink">
        <Navbar />

        <main>
          <HeroSection />
          <CupBuilderSection />
          <ShowcaseSection />
          <StoryAndTeamSection />
          <DeliveryAndFooter />
        </main>

        {/* Botão flutuante de Delivery */}
        <div className="fixed right-5 bottom-5 z-30">
          <a
            href={BRAND.deliveryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir no delivery do Açaí das Morenas Xerém"
            className="inline-flex items-center gap-2 rounded-full bg-morena-green px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-morena-green-dark sm:px-5"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Pedir Agora</span>
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
