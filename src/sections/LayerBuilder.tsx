import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { STACK_LAYERS, TOTAL_STACK_GRAMS } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';
import { LazyCanvas } from '../three/LazyCanvas';
import { ExplodedTower3D } from '../three/SushiMeshes';

export function LayerBuilder() {
  const [activeStep, setActiveStep] = useState(4);
  const addLine = useSushiStore((s) => s.addLine);

  const landedLayers = STACK_LAYERS.slice(0, activeStep + 1);
  const currentGrams = landedLayers.reduce((acc, l) => acc + l.weightGrams, 0);
  const activeLayer = STACK_LAYERS[activeStep];

  const handleAddTower = () => {
    addLine({
      sku: 'TOWER-DRAGON-CUSTOM',
      label: `Dragon Kule (${activeStep + 1} Katman)`,
      subtitle: 'Katman Katman Ä°mza Rulo',
      weightGrams: currentGrams,
      unitPrice: 640,
      category: 'tower',
      image: './images/dish-dragon-maki.png'
    });
  };

  return (
    <section id="katmanlar" className="room-section layer-room">
      <div className="ambient-leaves" aria-hidden="true">
        <span className="leaf leaf-b" />
        <span className="leaf leaf-d" />
      </div>

      {/* Giant background gram counter */}
      <div className="layer-bg-grams" aria-hidden="true">
        <span>{currentGrams}</span>
        <small>g</small>
      </div>

      <div className="section-container layer-grid">
        <div className="layer-copy">
          <span className="room-eyebrow">02 Â· KATMAN MÄ°MARÄ°SÄ° Â· å±¤</span>
          <h2>
            BÄ°R DRAGON RULONUN
            <br />
            {STACK_LAYERS.length} KATMANI
          </h2>
          <p className="room-lead">
            Her katmanÄ± tek tek indir, toplam gramajÄ± canlÄ± takip et ve ÅŸefin malzeme notunu oku.
          </p>

          <div className="layer-active-card">
            <div className="layer-active-head">
              <span
                className="layer-swatch"
                style={{ backgroundColor: activeLayer.color }}
              />
              <div>
                <strong>{activeLayer.name}</strong>
                <small>{activeLayer.jpName}</small>
              </div>
              <span className="mono layer-weight">+{activeLayer.weightGrams}g</span>
            </div>
            <p>{activeLayer.note}</p>
          </div>

          <div className="layer-controls">
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
              disabled={activeStep === 0}
              aria-label="Katman Ã§Ä±kar"
            >
              <Minus size={18} />
            </button>
            <input
              type="range"
              min={0}
              max={STACK_LAYERS.length - 1}
              value={activeStep}
              onChange={(e) => setActiveStep(Number(e.target.value))}
              className="layer-slider"
              aria-label="Katman sayÄ±sÄ±"
            />
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setActiveStep((s) => Math.min(STACK_LAYERS.length - 1, s + 1))}
              disabled={activeStep === STACK_LAYERS.length - 1}
              aria-label="Katman ekle"
            >
              <Plus size={18} />
            </button>
          </div>

          <div className="layer-chips">
            {STACK_LAYERS.map((layer, idx) => (
              <button
                key={layer.id}
                type="button"
                className={`layer-chip ${idx === activeStep ? 'is-active' : ''} ${
                  idx <= activeStep ? 'is-landed' : ''
                }`}
                onClick={() => setActiveStep(idx)}
              >
                <span className="mono">0{idx + 1}</span>
                <span>{layer.name}</span>
              </button>
            ))}
          </div>

          <button type="button" className="primary-cta dark-cta" onClick={handleAddTower}>
            <Plus size={18} />
            <span>Bu Kuleyi Ekle ({currentGrams}g / {TOTAL_STACK_GRAMS}g)</span>
            <span className="mono cta-price">â‚º640</span>
          </button>
        </div>

        <div className="layer-canvas-col">
          <LazyCanvas
            fallbackImage="./images/dish-dragon-maki.png"
            fallbackAlt="Dragon Maki katmanlarÄ±"
            cameraPosition={[3.2, 2.5, 5.2]}
            fov={38}
            shadowColor="#5c3c09"
          >
            <ExplodedTower3D activeStep={activeStep} />
          </LazyCanvas>
        </div>
      </div>
    </section>
  );
}
