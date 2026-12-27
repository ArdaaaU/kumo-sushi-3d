import React, { useState } from 'react';
import { GALLERY_SCENES } from '../data/menuData';

const COLS = 6;
const ROWS = 4;

export function GalleryWallSection() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [frontSceneIdx, setFrontSceneIdx] = useState(0);
  const [backSceneIdx, setBackSceneIdx] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [origin, setOrigin] = useState<{ r: number; c: number }>({ r: 1, c: 2 });
  const [busy, setBusy] = useState(false);

  const activeScene = GALLERY_SCENES[sceneIdx];

  const triggerRipple = (r: number, c: number) => {
    if (busy) return;
    setBusy(true);
    setOrigin({ r, c });
    const nextSceneIdx = (sceneIdx + 1) % GALLERY_SCENES.length;
    if (!flipped) {
      setBackSceneIdx(nextSceneIdx);
      setFlipped(true);
    } else {
      setFrontSceneIdx(nextSceneIdx);
      setFlipped(false);
    }
    setSceneIdx(nextSceneIdx);

    window.setTimeout(() => setBusy(false), 950);
  };

  return (
    <section id="galeri" className="room-section gallery-room">
      <div className="section-container">
        <div className="gallery-header">
          <div>
            <span className="room-eyebrow dark-eyebrow">07 · MOZAİK DUVAR · 光</span>
            <h2>HERHANGİ BİR KAREYE DOKUN</h2>
          </div>
          <div className="gallery-caption">
            <strong>{activeScene.title}</strong>
            <span>{activeScene.caption}</span>
          </div>
        </div>

        <div className="ripple-grid" role="group" aria-label="İnteraktif restoran fotoğraf duvarı">
          {Array.from({ length: ROWS * COLS }).map((_, idx) => {
            const r = Math.floor(idx / COLS);
            const c = idx % COLS;
            const dist = Math.hypot(r - origin.r, c - origin.c);
            const delayMs = Math.round(dist * 65);
            const posX = `${(c / (COLS - 1)) * 100}%`;
            const posY = `${(r / (ROWS - 1)) * 100}%`;

            return (
              <button
                key={idx}
                type="button"
                className="ripple-cell"
                onClick={() => triggerRipple(r, c)}
                aria-label={`${activeScene.title} karesi ${idx + 1}, sonraki sahneye çevir`}
              >
                <div
                  className={`ripple-card ${flipped ? 'is-flipped' : ''}`}
                  style={{ transitionDelay: `${delayMs}ms` }}
                >
                  <div
                    className="ripple-face ripple-front"
                    style={{
                      backgroundImage: `url(${GALLERY_SCENES[frontSceneIdx].image})`,
                      backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                      backgroundPosition: `${posX} ${posY}`
                    }}
                  />
                  <div
                    className="ripple-face ripple-back"
                    style={{
                      backgroundImage: `url(${GALLERY_SCENES[backSceneIdx].image})`,
                      backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                      backgroundPosition: `${posX} ${posY}`
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="gallery-dots">
          {GALLERY_SCENES.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className={`gallery-scene-btn ${i === sceneIdx ? 'is-active' : ''}`}
              onClick={() => triggerRipple(1, i * 2)}
            >
              {sc.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
