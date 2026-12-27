import React from 'react';
import { Plus, RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import { SCALE_ITEMS } from '../data/menuData';
import { useSushiStore } from '../store/useSushiStore';
import { LazyCanvas } from '../three/LazyCanvas';
import { WeighingScale3D } from '../three/SushiMeshes';

export function ScaleSection() {
  const scaleItems = useSushiStore((s) => s.scaleItems);
  const addScaleItem = useSushiStore((s) => s.addScaleItem);
  const removeLastScaleItem = useSushiStore((s) => s.removeLastScaleItem);
  const clearScale = useSushiStore((s) => s.clearScale);
  const getScaleStats = useSushiStore((s) => s.getScaleStats);
  const addScaleToOrder = useSushiStore((s) => s.addScaleToOrder);

  const stats = getScaleStats();

  return (
    <section id="terazi" className="room-section scale-room">
      <div className="section-container scale-grid">
        <div className="scale-canvas-col">
          <LazyCanvas
            fallbackImage="./images/scene-tokyo-table.png"
            fallbackAlt="Kumo mutfak terazisi"
            cameraPosition={[0.4, 2.5, 5.2]}
            fov={38}
            shadowColor="#294037"
          >
            <WeighingScale3D itemIds={scaleItems} totalGrams={stats.totalGrams} />
          </LazyCanvas>
        </div>

        <div className="scale-copy">
          <span className="room-eyebrow dark-eyebrow">05 Â· MUTFAK TERAZÄ°SÄ° Â· ç§¤</span>
          <h2>
            KENDÄ° TABAÄINI TART,
            <br />
            KOMBAYI YAKALA
          </h2>
          <p className="room-lead">
            ParÃ§alara tÄ±kla, 3D kefeye dÃ¼ÅŸsÃ¼nler. Ä°bre dÃ¶ndÃ¼kÃ§e gramaj ve fiyat yÃ¼kselir;
            2 farklÄ± kategori veya 3 parÃ§a eklediÄŸinde otomatik kombo indirimi aÃ§Ä±lÄ±r.
          </p>

          <div className="scale-readout">
            <div className="readout-box">
              <small>AÄŸÄ±rlÄ±k</small>
              <strong className="mono">{stats.totalGrams}g</strong>
            </div>
            <div className="readout-box">
              <small>ParÃ§a</small>
              <strong className="mono">{scaleItems.length} / 8</strong>
            </div>
            <div className="readout-box highlight">
              <small>Toplam</small>
              <strong className="mono">â‚º{stats.total}</strong>
            </div>
          </div>

          {stats.discount ? (
            <div className="combo-banner">
              <Sparkles size={16} />
              <span>
                <strong>{stats.discount.label}:</strong> âˆ’â‚º{stats.discount.amount} uygulandÄ±
              </span>
            </div>
          ) : (
            <div className="combo-banner is-muted">
              <span>En az 2 farklÄ± kategori ekleyerek âˆ’â‚º120 kombo indirimi aÃ§.</span>
            </div>
          )}

          <div className="scale-tray">
            {SCALE_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="scale-item-btn"
                onClick={() => addScaleItem(item.id)}
                disabled={scaleItems.length >= 8}
              >
                <span className="scale-dot" style={{ backgroundColor: item.color }} />
                <span className="scale-item-name">{item.name}</span>
                <span className="mono scale-item-meta">
                  {item.weightGrams}g Â· â‚º{item.price}
                </span>
              </button>
            ))}
          </div>

          <div className="scale-actions">
            <button
              type="button"
              className="primary-cta dark-cta"
              onClick={addScaleToOrder}
              disabled={scaleItems.length === 0}
            >
              <Plus size={18} />
              <span>Terazidekileri Sepete At</span>
              <span className="mono cta-price">â‚º{stats.total}</span>
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={removeLastScaleItem}
              disabled={scaleItems.length === 0}
              aria-label="Son parÃ§ayÄ± geri al"
            >
              <Undo2 size={16} />
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={clearScale}
              disabled={scaleItems.length === 0}
              aria-label="Teraziyi sÄ±fÄ±rla"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
