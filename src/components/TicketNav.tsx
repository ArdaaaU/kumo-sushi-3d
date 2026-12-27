import React, { useEffect, useState } from 'react';
import { Receipt } from 'lucide-react';
import { useSushiStore } from '../store/useSushiStore';

const NAV_ITEMS = [
  { id: 'kombolar', label: 'Kombolar', jp: '01' },
  { id: 'katmanlar', label: 'Katmanlar', jp: '02' },
  { id: 'menu', label: 'Menü', jp: '03' },
  { id: 'bento', label: 'Bento', jp: '04' },
  { id: 'terazi', label: 'Terazi', jp: '05' },
  { id: 'firsatlar', label: 'Fırsatlar', jp: '06' },
  { id: 'galeri', label: 'Galeri', jp: '07' }
];

export function TicketNav() {
  const order = useSushiStore((s) => s.order);
  const lastAddedTick = useSushiStore((s) => s.lastAddedTick);
  const setCartOpen = useSushiStore((s) => s.setCartOpen);
  const [bump, setBump] = useState(false);

  const totalGrams = order.reduce((acc, l) => acc + l.weightGrams * l.qty, 0);
  const totalPrice = order.reduce((acc, l) => acc + l.unitPrice * l.qty, 0);
  const totalCount = order.reduce((acc, l) => acc + l.qty, 0);

  useEffect(() => {
    if (!lastAddedTick) return;
    setBump(true);
    const id = window.setTimeout(() => setBump(false), 380);
    return () => window.clearTimeout(id);
  }, [lastAddedTick]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="ticket-rail-wrap">
        <div className="ticket-rail-bar" aria-hidden="true" />
        <div className="ticket-rail-inner">
          <a
            href="#kombolar"
            className="rail-brand"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('kombolar');
            }}
          >
            <span className="rail-seal">雲</span>
            <span className="rail-name">KUMO</span>
          </a>

          <nav className="ticket-links" aria-label="Menü bölümleri">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="order-ticket-link"
                onClick={() => scrollTo(item.id)}
              >
                <span className="ticket-pin" aria-hidden="true" />
                <span className="ticket-num">{item.jp}</span>
                <span className="ticket-label">{item.label}</span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={`rail-cart-btn ${bump ? 'is-bumping' : ''}`}
            onClick={() => setCartOpen(true)}
            aria-label={`Sipariş fişi: ${totalCount} ürün, ${totalGrams} gram, ${totalPrice} TL`}
          >
            <Receipt size={16} />
            <span className="rail-cart-label">Fiş ({totalCount})</span>
            <span className="rail-cart-meta">
              {totalGrams}g · ₺{totalPrice}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile thumb-zone floating pill nav */}
      <div className="mobile-thumb-bar">
        <button type="button" onClick={() => scrollTo('menu')}>
          Menü
        </button>
        <button type="button" onClick={() => scrollTo('terazi')}>
          Terazi
        </button>
        <button
          type="button"
          className={`mobile-thumb-cart ${bump ? 'is-bumping' : ''}`}
          onClick={() => setCartOpen(true)}
        >
          <Receipt size={15} />
          <span>
            {totalCount} · ₺{totalPrice}
          </span>
        </button>
      </div>
    </>
  );
}
