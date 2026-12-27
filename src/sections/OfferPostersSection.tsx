import React, { useState } from 'react';
import { Plus, Scissors } from 'lucide-react';
import { OFFER_POSTERS } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';

export function OfferPostersSection() {
  const [index, setIndex] = useState(0);
  const [tearing, setTearing] = useState(false);
  const addLine = useSushiStore((s) => s.addLine);

  const current = OFFER_POSTERS[index];
  const nextIndex = (index + 1) % OFFER_POSTERS.length;
  const nextPoster = OFFER_POSTERS[nextIndex];

  const handleTear = () => {
    if (tearing) return;
    setTearing(true);
    window.setTimeout(() => {
      setIndex(nextIndex);
      setTearing(false);
    }, 620);
  };

  const handleClaim = () => {
    addLine({
      sku: current.sku,
      label: `${current.headlineTop} ${current.headlineBottom}`,
      subtitle: current.tag,
      weightGrams: current.weightGrams,
      unitPrice: current.price,
      category: 'offer',
      image: current.image
    });
  };

  return (
    <section id="firsatlar" className="room-section poster-room">
      {/* Underlying next poster */}
      <div
        className="poster-layer poster-next"
        style={{ backgroundColor: nextPoster.bgHex, color: nextPoster.inkHex }}
      >
        <div className="poster-content">
          <span className="poster-tag">{nextPoster.tag}</span>
          <h2>
            <span>{nextPoster.headlineTop}</span>
            <span>{nextPoster.headlineBottom}</span>
          </h2>
          <p>{nextPoster.subline}</p>
        </div>
        <div className="poster-photo">
          <img src={nextPoster.image} alt={nextPoster.headlineTop} />
        </div>
      </div>

      {/* Foreground tear-off halves */}
      <div
        className={`poster-active-wrap ${tearing ? 'is-tearing' : ''}`}
        style={{ color: current.inkHex }}
      >
        <div
          className="poster-half poster-half-left"
          style={{ backgroundColor: current.bgHex }}
        >
          <div className="poster-content">
            <span className="room-eyebrow" style={{ color: current.inkHex }}>
              06 · {current.tag}
            </span>
            <h2>
              <span>{current.headlineTop}</span>
              <span>{current.headlineBottom}</span>
            </h2>
            <p>{current.subline}</p>

            <div className="poster-cta-row">
              <button
                type="button"
                className="primary-cta"
                style={{ backgroundColor: current.accentHex, color: '#181410' }}
                onClick={handleClaim}
              >
                <Plus size={18} />
                <span>Fırsatı Sepete Ekle</span>
                <span className="mono cta-price">₺{current.price}</span>
              </button>
              <button
                type="button"
                className="tear-btn"
                onClick={handleTear}
                aria-label="Afişi yırt ve sonraki fırsatı gör"
              >
                <Scissors size={16} />
                <span>Afişi Yırt ({index + 1}/{OFFER_POSTERS.length})</span>
              </button>
            </div>
          </div>
        </div>

        <div
          className="poster-half poster-half-right"
          style={{ backgroundColor: current.bgHex }}
        >
          <div className="poster-photo">
            <img src={current.image} alt={current.headlineTop} />
            <div
              className="price-circle"
              style={{ backgroundColor: current.accentHex, color: '#181410' }}
            >
              <small className="mono">₺{current.oldPrice}</small>
              <strong className="mono">₺{current.price}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
