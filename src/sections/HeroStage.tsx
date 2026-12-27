import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus, RotateCw } from 'lucide-react';
import { HERO_COMBOS } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';
import { LazyCanvas } from '../three/LazyCanvas';
import { HeroPlatter3D } from '../three/SushiMeshes';

export function HeroStage() {
  const activeIndex = useSushiStore((s) => s.activeHeroIndex);
  const setActiveHeroIndex = useSushiStore((s) => s.setActiveHeroIndex);
  const addLine = useSushiStore((s) => s.addLine);
  const packingStage = useSushiStore((s) => s.packingStage);
  const touchStartX = useRef<number | null>(null);

  const combo = HERO_COMBOS[activeIndex];

  const handleAdd = () => {
    addLine({
      sku: combo.sku,
      label: combo.title,
      subtitle: `${combo.pieces} parça · İmza Kombo`,
      weightGrams: combo.weightGrams,
      unitPrice: combo.price,
      category: 'combo',
      image: combo.image
    });
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 50) setActiveHeroIndex(activeIndex - 1);
    else if (dx < -50) setActiveHeroIndex(activeIndex + 1);
    touchStartX.current = null;
  };

  return (
    <section
      id="kombolar"
      className="room-section hero-stage"
      style={{
        backgroundColor: combo.themeHex,
        color: combo.textHex
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Drifting bamboo leaf ambient shadows */}
      <div className="ambient-leaves" aria-hidden="true">
        <span className="leaf leaf-a" />
        <span className="leaf leaf-b" />
        <span className="leaf leaf-c" />
      </div>

      {/* Giant condensed typography behind the 3D platter */}
      <div className="hero-bg-type" aria-hidden="true">
        <span className="hero-jp-bg">{combo.jpLabel}</span>
        <h1>{combo.displayWord}</h1>
      </div>

      {/* Interactive 3D platter */}
      <div className="hero-canvas-stage">
        {packingStage === 'idle' ? (
          <LazyCanvas
            alwaysMount
            fallbackImage={combo.image}
            fallbackAlt={combo.title}
            cameraPosition={[0, 2.7, 5.4]}
            fov={36}
            shadowColor="#120906"
          >
            <HeroPlatter3D preset={combo.preset} />
          </LazyCanvas>
        ) : (
          <img src={combo.image} alt={combo.title} className="lazy-canvas-fallback" />
        )}
        <div className="spin-hint">
          <RotateCw size={13} />
          <span>Sürükle ve döndür</span>
        </div>
      </div>

      {/* Calm, compact HUD anchored at bottom */}
      <div className="hero-bottom-hud">
        <div className="hero-info-card">
          <div className="hero-kicker">
            <span>0{activeIndex + 1} / 0{HERO_COMBOS.length}</span>
            <span className="hero-dot">·</span>
            <span>{combo.pieces} parça</span>
            <span className="hero-dot">·</span>
            <span className="mono">{combo.weightGrams}g</span>
          </div>
          <h2>{combo.title}</h2>
          <p>{combo.description}</p>
        </div>

        <div className="hero-actions">
          <div className="hero-switcher">
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setActiveHeroIndex(activeIndex - 1)}
              aria-label="Önceki kombo"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="hero-dots">
              {HERO_COMBOS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`hero-dot-btn ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveHeroIndex(idx)}
                  aria-label={`${c.title} kombosunu göster`}
                />
              ))}
            </div>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setActiveHeroIndex(activeIndex + 1)}
              aria-label="Sonraki kombo"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <button
            type="button"
            className="primary-cta"
            style={{ backgroundColor: combo.accentHex, color: '#181410' }}
            onClick={handleAdd}
          >
            <Plus size={18} />
            <span>Sepete Ekle</span>
            <span className="mono cta-price">₺{combo.price}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
