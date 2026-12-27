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
          <span className="rail-seal">é›²</span>
          <div>
            <strong>KUMO SUSHI ATÃ–LYE</strong>
            <small>Moda Â· KadÄ±kÃ¶y Â· Ä°stanbul</small>
          </div>
        </div>

        <div className="footer-info">
          <span>
            <MapPin size={14} /> CaferaÄŸa Mah. Moda Cad. No: 42
          </span>
          <span>
            <Clock size={14} /> Her gÃ¼n 12:00 â€“ 23:30
          </span>
          <span>
            <Instagram size={14} /> @kumosushi.ist
          </span>
        </div>

        <p className="footer-disclaimer">
          Demo amaÃ§lÄ± 3D menÃ¼ konseptidir â€” gerÃ§ek sipariÅŸ veya Ã¶deme alÄ±nmaz.
        </p>
      </div>
    </footer>
  );
}
