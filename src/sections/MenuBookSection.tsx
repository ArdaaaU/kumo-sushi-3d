import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { MENU_SPREADS } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';

export function MenuBookSection() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [stampedIds, setStampedIds] = useState<string[]>([]);
  const [turning, setTurning] = useState(false);
  const addLine = useSushiStore((s) => s.addLine);

  const spread = MENU_SPREADS[spreadIdx];
  const isStamped = stampedIds.includes(spread.id);

  const goTo = (next: number) => {
    const safe = ((next % MENU_SPREADS.length) + MENU_SPREADS.length) % MENU_SPREADS.length;
    setTurning(true);
    window.setTimeout(() => {
      setSpreadIdx(safe);
      setTurning(false);
    }, 180);
  };

  const handleOrder = () => {
    addLine({
      sku: spread.sku,
      label: spread.title,
      subtitle: spread.chapter,
      weightGrams: spread.weightGrams,
      unitPrice: spread.price,
      category: spread.category,
      image: spread.image
    });
    if (!stampedIds.includes(spread.id)) {
      setStampedIds((prev) => [...prev, spread.id]);
    }
  };

  return (
    <section id="menu" className="room-section book-room">
      <div className="section-container">
        <div className="book-header">
          <div>
            <span className="room-eyebrow dark-eyebrow">03 · POP-UP MENÜ KİTABI · 献立</span>
            <h2>HİNOKİ MASADA AÇILAN MENÜ</h2>
          </div>
          <div className="book-nav">
            <button
              type="button"
              className="icon-circle-btn dark-circle"
              onClick={() => goTo(spreadIdx - 1)}
              aria-label="Önceki sayfa"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="mono book-counter">
              0{spreadIdx + 1} / 0{MENU_SPREADS.length}
            </span>
            <button
              type="button"
              className="icon-circle-btn dark-circle"
              onClick={() => goTo(spreadIdx + 1)}
              aria-label="Sonraki sayfa"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* 3D perspective book resting on hinoki table */}
        <div className="popup-book-stage">
          <div className={`popup-book ${turning ? 'is-turning' : ''}`}>
            {/* Left page */}
            <div className="book-page book-page-left">
              <div className="book-page-top">
                <span className="book-chapter" style={{ color: spread.accentHex }}>
                  {spread.chapter}
                </span>
                <span className="book-jp">{spread.jpChapter}</span>
              </div>

              <h3>{spread.title}</h3>
              <p>{spread.description}</p>

              <ul className="book-highlights">
                {spread.highlights.map((h) => (
                  <li key={h}>
                    <span style={{ backgroundColor: spread.accentHex }} />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="book-meta-row">
                <div>
                  <small>Ağırlık</small>
                  <strong className="mono">{spread.weightGrams}g</strong>
                </div>
                <div>
                  <small>Fiyat</small>
                  <strong className="mono">₺{spread.price}</strong>
                </div>
              </div>

              <button
                type="button"
                className="primary-cta"
                style={{ backgroundColor: spread.accentHex, color: '#fff' }}
                onClick={handleOrder}
              >
                {isStamped ? <Check size={18} /> : <Plus size={18} />}
                <span>{isStamped ? 'Bir Tane Daha Ekle' : 'Sayfadan Ekle'}</span>
                <span className="mono cta-price">₺{spread.price}</span>
              </button>

              {isStamped && (
                <div className="hanko-stamp" aria-hidden="true">
                  <span>EKLENDİ</span>
                  <small>済</small>
                </div>
              )}
            </div>

            <div className="book-spine" aria-hidden="true" />

            {/* Right page with pop-up upright photo */}
            <div className="book-page book-page-right">
              <div className="popup-card-frame">
                <img src={spread.image} alt={spread.title} />
              </div>
              <div className="book-page-caption">
                <span className="mono">KUMO ATÖLYE · {spread.sku}</span>
                <span>Taze hazırlanır</span>
              </div>
            </div>
          </div>

          <div className="book-tabs">
            {MENU_SPREADS.map((sp, i) => (
              <button
                key={sp.id}
                type="button"
                className={`book-tab ${i === spreadIdx ? 'is-active' : ''}`}
                onClick={() => goTo(i)}
              >
                {sp.chapter}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
