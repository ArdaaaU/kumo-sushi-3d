import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { BENTO_CATEGORIES, type BentoItem } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';

export function BentoRangeSection() {
  const [catId, setCatId] = useState<'nigiri' | 'maki' | 'sashimi' | 'drinks'>('nigiri');
  const [flipping, setFlipping] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const addLine = useSushiStore((s) => s.addLine);

  const activeCat = BENTO_CATEGORIES.find((c) => c.id === catId) ?? BENTO_CATEGORIES[0];

  const handleCategory = (nextId: typeof catId) => {
    if (nextId === catId) return;
    setFlipping(true);
    window.setTimeout(() => {
      setCatId(nextId);
      setFlipping(false);
    }, 180);
  };

  const handleAdd = (item: BentoItem) => {
    addLine({
      sku: item.sku,
      label: item.name,
      subtitle: activeCat.label,
      weightGrams: item.weightGrams,
      unitPrice: item.price,
      category: activeCat.id,
      image: item.image
    });
    setJustAdded(item.sku);
    window.setTimeout(() => setJustAdded((cur) => (cur === item.sku ? null : cur)), 550);
  };

  return (
    <section
      id="bento"
      className="room-section bento-room"
      style={{ backgroundColor: activeCat.themeHex, color: activeCat.inkHex }}
    >
      <div className="section-container">
        <div className="bento-header">
          <div>
            <span className="room-eyebrow">04 · BENTO SEÇKİSİ · 弁当箱</span>
            <h2>KATEGORİ SEÇ, KARTLAR DÖNSÜN</h2>
          </div>

          <div className="bento-tabs" role="tablist" aria-label="Menü kategorileri">
            {BENTO_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={cat.id === catId}
                className={`bento-tab ${cat.id === catId ? 'is-active' : ''}`}
                onClick={() => handleCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <small>{cat.jpLabel}</small>
              </button>
            ))}
          </div>
        </div>

        <div className={`bento-grid ${flipping ? 'is-flipping' : ''}`}>
          {activeCat.items.map((item, idx) => (
            <button
              key={item.sku}
              type="button"
              className={`bento-card ${item.hero ? 'is-hero' : ''} ${
                justAdded === item.sku ? 'is-launching' : ''
              }`}
              style={{ transitionDelay: `${idx * 35}ms` }}
              onClick={() => handleAdd(item)}
            >
              <div className="bento-img-wrap">
                <img src={item.image} alt={item.name} />
                {item.badge && <span className="bento-badge">{item.badge}</span>}
              </div>
              <div className="bento-body">
                <div className="bento-title-row">
                  <div>
                    <h3>{item.name}</h3>
                    <small>{item.jpName}</small>
                  </div>
                  <span className="mono bento-price">₺{item.price}</span>
                </div>
                <p>{item.desc}</p>
                <div className="bento-foot">
                  <span className="mono">{item.weightGrams}g</span>
                  <span className="bento-add-pill">
                    <Plus size={14} />
                    Ekle
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
