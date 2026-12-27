import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { useSushiStore } from '../store/useSushiStore';
import { LazyCanvas } from '../three/LazyCanvas';
import { BentoPacking3D } from '../three/SushiMeshes';

const STAGE_COPY = {
  boxing: 'Lake bento kutusuna özenle yerleştiriliyor...',
  bagging: 'Bento kapağı kapatılıyor...',
  sealing: 'Kraft kuşak ve kırmızı hanko mührü basılıyor...',
  done: 'Siparişin hazır! Afiyet olsun.'
} as const;

export function PackingFinale() {
  const stage = useSushiStore((s) => s.packingStage);
  const order = useSushiStore((s) => s.order);
  const orderNumber = useSushiStore((s) => s.orderNumber);
  const customerName = useSushiStore((s) => s.customerName);
  const resetPacking = useSushiStore((s) => s.resetPacking);
  const clearOrder = useSushiStore((s) => s.clearOrder);
  const [mount3d, setMount3d] = useState(false);

  useEffect(() => {
    if (stage === 'idle') {
      setMount3d(false);
      return;
    }
    const id = window.setTimeout(() => setMount3d(true), 90);
    return () => window.clearTimeout(id);
  }, [stage]);

  if (stage === 'idle') return null;

  const totalGrams = order.reduce((acc, l) => acc + l.weightGrams * l.qty, 0);
  const totalPrice = order.reduce((acc, l) => acc + l.unitPrice * l.qty, 0);
  const totalCount = order.reduce((acc, l) => acc + l.qty, 0);

  const handleCloseNewOrder = () => {
    clearOrder();
    resetPacking();
  };

  return (
    <div className="finale-overlay" role="dialog" aria-modal="true" aria-label="Sipariş Paketleme">
      <button
        type="button"
        className="finale-close"
        onClick={resetPacking}
        aria-label="Kapat"
      >
        <X size={20} />
      </button>

      <div className="finale-grid">
        <div className="finale-canvas">
          {mount3d ? (
            <LazyCanvas
              alwaysMount
              fallbackImage="./images/scene-tokyo-table.png"
              fallbackAlt="Hazırlanan bento kutusu"
              cameraPosition={[0.6, 2.9, 5.2]}
              fov={38}
              shadowColor="#0e0906"
            >
              <BentoPacking3D stage={stage} itemCount={totalCount} />
            </LazyCanvas>
          ) : (
            <img
              src="./images/scene-tokyo-table.png"
              alt="Hazırlanan bento kutusu"
              className="lazy-canvas-fallback"
            />
          )}
        </div>

        <div className="finale-receipt-card">
          <div className="receipt-top">
            <span className="rail-seal">雲</span>
            <div>
              <strong className="mono">#{orderNumber}</strong>
              <small>{customerName || 'Misafir'}</small>
            </div>
            {stage === 'done' && (
              <div className="receipt-hanko">
                <span>HAZIR</span>
              </div>
            )}
          </div>

          <p className="finale-status">{STAGE_COPY[stage]}</p>

          <ul className="finale-checklist">
            {order.map((item, idx) => {
              const checked =
                stage === 'done' ||
                stage === 'sealing' ||
                (stage === 'bagging' && idx <= order.length) ||
                (stage === 'boxing' && idx === 0);
              return (
                <li key={item.sku} className={checked ? 'is-checked' : ''}>
                  <span className="check-box">{checked && <Check size={12} />}</span>
                  <span className="check-label">
                    {item.qty}× {item.label}
                  </span>
                  <span className="mono">₺{item.unitPrice * item.qty}</span>
                </li>
              );
            })}
          </ul>

          <div className="finale-total-row">
            <span className="mono">{totalGrams}g</span>
            <strong className="mono">₺{totalPrice}</strong>
          </div>

          <div className="finale-actions">
            <button type="button" className="primary-cta dark-cta" onClick={handleCloseNewOrder}>
              <RotateCcw size={16} />
              <span>Yeni Sipariş Başlat</span>
            </button>
            <button type="button" className="ghost-btn" onClick={resetPacking}>
              Menüye Dön
            </button>
          </div>
          <p className="drawer-demo-note">
            Simüle edilmiş demo paketleme animasyonudur — hiçbir ücret alınmaz.
          </p>
        </div>
      </div>
    </div>
  );
}
