import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useSushiStore } from '../store/useSushiStore';

interface LazyCanvasProps {
  children: React.ReactNode;
  fallbackImage: string;
  fallbackAlt: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  showContactShadow?: boolean;
  shadowColor?: string;
  alwaysMount?: boolean;
}

export function LazyCanvas({
  children,
  fallbackImage,
  fallbackAlt,
  cameraPosition = [0, 2.3, 5.2],
  fov = 38,
  className = '',
  showContactShadow = true,
  shadowColor = '#1a120b',
  alwaysMount = false
}: LazyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(alwaysMount);
  const [contextLost, setContextLost] = useState(false);
  const webglSupported = useSushiStore((s) => s.webglSupported);
  const setWebglSupported = useSushiStore((s) => s.setWebglSupported);

  useEffect(() => {
    if (alwaysMount) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0].isIntersecting);
      },
      { rootMargin: '60px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [alwaysMount]);

  const showFallback = !webglSupported || contextLost;

  return (
    <div ref={containerRef} className={`lazy-canvas-wrap ${className}`}>
      {showFallback ? (
        <img src={fallbackImage} alt={fallbackAlt} className="lazy-canvas-fallback" />
      ) : inView ? (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: cameraPosition, fov }}
          gl={{
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: 'default',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
          onError={() => setWebglSupported(false)}
        >
          <ambientLight intensity={0.68} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={2.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
            color="#fff6e8"
          />
          <directionalLight position={[-5, 3, -4]} intensity={0.75} color="#ffe0c2" />
          <Environment preset="studio" />
          {children}
          {showContactShadow && (
            <ContactShadows
              position={[0, -0.35, 0]}
              opacity={0.42}
              scale={10}
              blur={2.2}
              far={4}
              color={shadowColor}
            />
          )}
        </Canvas>
      ) : (
        <img src={fallbackImage} alt={fallbackAlt} className="lazy-canvas-fallback is-idle" />
      )}
    </div>
  );
}
