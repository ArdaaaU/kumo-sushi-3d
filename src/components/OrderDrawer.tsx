import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, PackageCheck } from 'lucide-react';
import { useSushiStore } from '../store/useSushiStore';

export function OrderDrawer() {
  const cartOpen = useSushiStore((s) => s.cartOpen);
  const setCartOpen = useSushiStore((s) => s.setCartOpen);
  const order = useSushiStore((s) => s.order);
  const updateQty = useSushiStore((s) => s.updateQty);
  const removeLine = useSushiStore((s) => s.removeLine);
  const customerName = useSushiStore((s) => s.customerName);
  const customerNote = useSushiStore((s) => s.customerNote);
  const setCustomerName = useSushiStore((s) => s.setCustomerName);
  const setCustomerNote = useSushiStore((s) => s.setCustomerNote);
  const startPackingOrder = useSushiStore((s) => s.startPackingOrder);
  const [error, setError] = useState('');

  if (!cartOpen) return null;

  const totalGrams = order.reduce((acc, l) => acc + l.weightGrams * l.qty, 0);
  const totalPrice = order.reduce((acc, l) => acc + l.unitPrice * l.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (order.length === 0) {
      setError('Lütfen önce menüden en az bir ürün ekle.');
      return;
    }
    if (!customerName.trim()) {
      setError('Lütfen sipariş sahibi için bir isim gir.');
      return;
    }
    setError('');
    startPackingOrder();
  };

  return (
    <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Sipariş Fişi"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">KUMO SUSHI · MUTFAK FİŞİ</span>
            <h3>Sipariş Özeti</h3>
          </div>
          <button
            type="button"
            className="icon-circle-btn dark-circle"
            onClick={() => setCartOpen(false)}
            aria-label="Sipariş fişini kapat"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-lines">
          {order.length === 0 ? (
            <div className="drawer-empty">
              <span className="empty-seal">雲</span>
              <p>Fişin şimdilik boş. Kombolardan, kitaptan ya da teraziden suşi ekle.</p>
            </div>
          ) : (
            order.map((line) => (
              <div key={line.sku} className="drawer-line">
                {line.image && (
                  <img src={line.image} alt={line.label} className="drawer-line-thumb" />
                )}
                <div className="drawer-line-info">
                  <strong>{line.label}</strong>
                  <small className="mono">
                    {line.weightGrams * line.qty}g · ₺{line.unitPrice * line.qty}
                  </small>
                </div>
                <div className="drawer-line-qty">
                  <button
                    type="button"
                    onClick={() => updateQty(line.sku, -1)}
                    aria-label={`${line.label} azalt`}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="mono">{line.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(line.sku, 1)}
                    aria-label={`${line.label} artır`}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    className="trash-btn"
                    onClick={() => removeLine(line.sku)}
                    aria-label={`${line.label} sil`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <form className="drawer-form" onSubmit={handleSubmit}>
          <div className="drawer-totals">
            <div>
              <span>Toplam Ağırlık</span>
              <strong className="mono">{totalGrams}g</strong>
            </div>
            <div className="grand-total">
              <span>Genel Toplam</span>
              <strong className="mono">₺{totalPrice}</strong>
            </div>
          </div>

          <label className="drawer-field">
            <span>İsim</span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Adın Soyadın"
            />
          </label>

          <label className="drawer-field">
            <span>Mutfak Notu</span>
            <input
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="Wasabi, zencefil, çubuk notu..."
            />
          </label>

          {error && <p className="drawer-error">{error}</p>}

          <button type="submit" className="primary-cta pack-cta" disabled={order.length === 0}>
            <PackageCheck size={18} />
            <span>Siparişi Hazırla (3D Paketle)</span>
          </button>

          <p className="drawer-demo-note">
            Demo menüdür — gerçek sipariş veya ödeme alınmaz.
          </p>
        </form>
      </aside>
    </div>
  );
}
