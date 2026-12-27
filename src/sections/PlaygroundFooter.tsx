import React from 'react';
import { MapPin, Clock, Instagram } from 'lucide-react';
import { LazyCanvas } from '../three/LazyCanvas';
import { PlaygroundScene3D } from '../three/SushiMeshes';

export function PlaygroundFooter() {
  return (
    <footer className="room-section playground-footer">
      <div className="playground-canvas-wrap">
        <LazyCanvas
          fallbackImage="./images/scene-omakase-counter.png"
          fallbackAlt="Kumo Sushi"
          cameraPosition={[0, 1.2, 6.4]}
          fov={42}
          showContactShadow
          shadowColor="#9a8364"
        >
          <PlaygroundScene3D />
        </LazyCanvas>
      </div>

      <div className="footer-bar">
        <div className="footer-brand">
          <span className="rail-seal">雲</span>
          <div>
            <strong>KUMO SUSHI ATÖLYE</strong>
            <small>Moda · Kadıköy · İstanbul</small>
          </div>
        </div>

        <div className="footer-info">
          <span>
            <MapPin size={14} /> Caferağa Mah. Moda Cad. No: 42
          </span>
          <span>
            <Clock size={14} /> Her gün 12:00 – 23:30
          </span>
          <span>
            <Instagram size={14} /> @kumosushi.ist
          </span>
        </div>

        <p className="footer-disclaimer">
          Demo amaçlı 3D menü konseptidir — gerçek sipariş veya ödeme alınmaz.
        </p>
      </div>
    </footer>
  );
}
