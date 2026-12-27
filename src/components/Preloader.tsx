import React, { useEffect, useState } from 'react';
import { useSushiStore } from '../store/useSushiStore';

const LAYERS = [
  { id: 'base', label: 'NORI', color: '#1F2A22', width: 120, height: 14 },
  { id: 'rice', label: 'SHARI', color: '#F6F0E3', width: 112, height: 22 },
  { id: 'avo', label: 'AVOKADO', color: '#7FA844', width: 102, height: 12 },
  { id: 'salmon', label: 'SAKE', color: '#F06F4A', width: 116, height: 20 },
  { id: 'tobiko', label: 'TOBIKO', color: '#FF561D', width: 88, height: 11 }
];

export function Preloader() {
  const preloaderDone = useSushiStore((s) => s.preloaderDone);
  const setPreloaderDone = useSushiStore((s) => s.setPreloaderDone);
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    LAYERS.forEach((_, idx) => {
      timers.push(window.setTimeout(() => setStep(idx + 1), 150 + idx * 140));
    });
    timers.push(window.setTimeout(() => setExiting(true), 1100));
    timers.push(window.setTimeout(() => setPreloaderDone(true), 1650));

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [setPreloaderDone]);

  if (preloaderDone) return null;

  return (
    <div className={`preloader ${exiting ? 'is-exiting' : ''}`} aria-live="polite">
      <div className="preloader-inner">
        <div className="preloader-stack">
          {LAYERS.map((layer, idx) => (
            <div
              key={layer.id}
              className={`preloader-layer ${idx < step ? 'is-landed' : ''}`}
              style={{
                width: `${layer.width}px`,
                height: `${layer.height}px`,
                backgroundColor: layer.color,
                transitionDelay: `${idx * 25}ms`
              }}
            />
          ))}
        </div>
        <div className="preloader-wordmark">
          <span>KUMO</span>
          <small>SUSHI · 雲寿司</small>
        </div>
        <div className="preloader-bar">
          <div
            className="preloader-bar-fill"
            style={{ width: `${Math.min(100, (step / LAYERS.length) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
