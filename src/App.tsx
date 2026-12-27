import React from 'react';
import { Preloader } from './components/Preloader';
import { TicketNav } from './components/TicketNav';
import { OrderDrawer } from './components/OrderDrawer';
import { PackingFinale } from './components/PackingFinale';
import { HeroStage } from './sections/HeroStage';
import { LayerBuilder } from './sections/LayerBuilder';
import { MenuBookSection } from './sections/MenuBookSection';
import { BentoRangeSection } from './sections/BentoRangeSection';
import { ScaleSection } from './sections/ScaleSection';
import { OfferPostersSection } from './sections/OfferPostersSection';
import { GalleryWallSection } from './sections/GalleryWallSection';
import { PlaygroundFooter } from './sections/PlaygroundFooter';

export function App() {
  return (
    <div className="kumo-app">
      <Preloader />
      <TicketNav />
      <main>
        <HeroStage />
        <LayerBuilder />
        <MenuBookSection />
        <BentoRangeSection />
        <ScaleSection />
        <OfferPostersSection />
        <GalleryWallSection />
      </main>
      <PlaygroundFooter />
      <OrderDrawer />
      <PackingFinale />
    </div>
  );
}

export default App;
