import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import { getSushiTextures } from './textures';
import { SCALE_ITEMS, STACK_LAYERS } from '../data/menuData';
import type { PackingStage } from '../store/useSushiStore';

/* -------------------- Reusable Sushi Primitives -------------------- */

export function NigiriPiece({
  kind = 'salmon',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  withNoriBelt = false
}: {
  kind?: 'salmon' | 'tuna' | 'hamachi';
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  withNoriBelt?: boolean;
}) {
  const tex = useMemo(() => getSushiTextures(), []);
  const fishMap =
    kind === 'tuna' ? tex.tuna : kind === 'hamachi' ? tex.hamachi : tex.salmon;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Shari rice pillow */}
      <RoundedBox
        args={[0.52, 0.28, 1.0]}
        radius={0.12}
        smoothness={4}
        position={[0, 0.14, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#f7f1e4"
          roughness={0.78}
          bumpMap={tex.riceBump}
          bumpScale={0.025}
        />
      </RoundedBox>
      {/* Draped fish slice */}
      <mesh position={[0, 0.30, 0]} scale={[1.06, 0.38, 1.3]} castShadow receiveShadow>
        <sphereGeometry args={[0.36, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
        <meshPhysicalMaterial
          map={fishMap}
          roughness={0.22}
          clearcoat={0.78}
          clearcoatRoughness={0.16}
          metalness={0.02}
        />
      </mesh>
      {/* Slight curve lip ends */}
      <mesh position={[0, 0.20, 0.42]} rotation={[0.45, 0, 0]} castShadow>
        <boxGeometry args={[0.62, 0.08, 0.28]} />
        <meshPhysicalMaterial
          map={fishMap}
          roughness={0.22}
          clearcoat={0.72}
          clearcoatRoughness={0.18}
        />
      </mesh>
      <mesh position={[0, 0.20, -0.42]} rotation={[-0.45, 0, 0]} castShadow>
        <boxGeometry args={[0.62, 0.08, 0.28]} />
        <meshPhysicalMaterial
          map={fishMap}
          roughness={0.22}
          clearcoat={0.72}
          clearcoatRoughness={0.18}
        />
      </mesh>
      {withNoriBelt && (
        <mesh position={[0, 0.19, 0]} castShadow>
          <boxGeometry args={[0.64, 0.38, 0.18]} />
          <meshStandardMaterial map={tex.nori} roughness={0.85} />
        </mesh>
      )}
    </group>
  );
}

export function MakiRoll({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  topAvocado = true,
  withTobiko = true
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  topAvocado?: boolean;
  withTobiko?: boolean;
}) {
  const tex = useMemo(() => getSushiTextures(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Nori outer ring */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.44, 28]} />
        <meshStandardMaterial map={tex.nori} roughness={0.88} />
      </mesh>
      {/* Rice layer */}
      <mesh position={[0, 0.23, 0]} receiveShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.445, 24]} />
        <meshStandardMaterial
          color="#f7f0e1"
          roughness={0.82}
          bumpMap={tex.riceBump}
          bumpScale={0.02}
        />
      </mesh>
      {/* Salmon core */}
      <mesh position={[-0.08, 0.24, 0.03]}>
        <cylinderGeometry args={[0.13, 0.13, 0.455, 16]} />
        <meshPhysicalMaterial
          map={tex.salmon}
          roughness={0.25}
          clearcoat={0.65}
        />
      </mesh>
      {/* Avocado core */}
      <mesh position={[0.1, 0.24, -0.05]}>
        <cylinderGeometry args={[0.1, 0.1, 0.455, 16]} />
        <meshStandardMaterial color="#7da642" roughness={0.55} />
      </mesh>
      {/* Optional draped avocado cap */}
      {topAvocado && (
        <mesh position={[0, 0.45, 0]} rotation={[0.1, 0.2, 0]} castShadow>
          <boxGeometry args={[0.56, 0.06, 0.32]} />
          <meshStandardMaterial color="#87b34a" roughness={0.45} />
        </mesh>
      )}
      {/* Glowing tobiko pearls */}
      {withTobiko && (
        <group position={[0, 0.49, 0]}>
          {[-0.14, 0, 0.14, -0.07, 0.08].map((x, i) => (
            <mesh key={i} position={[x, (i % 2) * 0.025, (i - 2) * 0.03]}>
              <sphereGeometry args={[0.048, 12, 12]} />
              <meshPhysicalMaterial
                color="#ff5a1f"
                roughness={0.14}
                clearcoat={0.95}
                emissive="#8a1f05"
                emissiveIntensity={0.22}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function SashimiSlice({
  kind = 'salmon',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1
}: {
  kind?: 'salmon' | 'tuna' | 'hamachi';
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  const tex = useMemo(() => getSushiTextures(), []);
  const fishMap =
    kind === 'tuna' ? tex.tuna : kind === 'hamachi' ? tex.hamachi : tex.salmon;

  return (
    <RoundedBox
      args={[0.56, 0.14, 0.92]}
      radius={0.05}
      smoothness={3}
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
    >
      <meshPhysicalMaterial
        map={fishMap}
        roughness={0.2}
        clearcoat={0.85}
        clearcoatRoughness={0.14}
      />
    </RoundedBox>
  );
}

function MatchaCup({
  position = [0, 0, 0],
  scale = 1
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.25, 0.68, 24]} />
        <meshPhysicalMaterial
          color="#242725"
          roughness={0.42}
          clearcoat={0.35}
        />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 24]} />
        <meshStandardMaterial color="#689448" roughness={0.62} />
      </mesh>
      {/* Foam ring */}
      <mesh position={[0, 0.675, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.21, 0.03, 10, 24]} />
        <meshStandardMaterial color="#a6c77c" roughness={0.9} />
      </mesh>
    </group>
  );
}

function GetaBoard() {
  const tex = useMemo(() => getSushiTextures(), []);
  return (
    <group>
      {/* Main board top */}
      <RoundedBox
        args={[4.4, 0.22, 2.35]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.14, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial map={tex.hinoki} roughness={0.68} />
      </RoundedBox>
      {/* Feet */}
      {[-1.55, 1.55].map((x) => (
        <mesh key={x} position={[x, -0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.24, 1.85]} />
          <meshStandardMaterial color="#b38c5c" roughness={0.78} />
        </mesh>
      ))}
      {/* Ceramic soy sauce dish */}
      <group position={[1.58, 0.30, -0.58]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.34, 0.14, 24]} />
          <meshPhysicalMaterial color="#1f2326" roughness={0.32} clearcoat={0.65} />
        </mesh>
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.33, 0.33, 0.04, 24]} />
          <meshPhysicalMaterial color="#2a0e06" roughness={0.08} clearcoat={0.95} />
        </mesh>
      </group>
      {/* Wasabi mound */}
      <mesh position={[1.56, 0.32, 0.42]} scale={[1, 0.72, 1]} castShadow>
        <dodecahedronGeometry args={[0.19, 1]} />
        <meshStandardMaterial color="#7da843" roughness={0.88} />
      </mesh>
      {/* Pickled ginger petals */}
      <group position={[1.18, 0.30, 0.65]}>
        <mesh rotation={[0.4, 0.3, 0.2]} castShadow>
          <sphereGeometry args={[0.14, 12, 8, 0, Math.PI]} />
          <meshStandardMaterial color="#f5b7be" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.12, 0.03, -0.06]} rotation={[0.7, -0.4, -0.2]} castShadow>
          <sphereGeometry args={[0.14, 12, 8, 0, Math.PI]} />
          <meshStandardMaterial color="#f8ccd1" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Chopsticks */}
      <group position={[0, 0.29, 0.94]} rotation={[0, -0.04, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.022, 0.035, 3.0, 12]} />
          <meshStandardMaterial color="#3c2618" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, -0.1]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.022, 0.035, 3.0, 12]} />
          <meshStandardMaterial color="#3c2618" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------- 1. Hero Platter 3D -------------------- */

export function HeroPlatter3D({ preset }: { preset: 'sake' | 'dragon' | 'toro' }) {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const dragState = useRef({ active: false, lastX: 0, rotY: -0.35, vel: 0 });
  const responsiveScale = size.width < 520 ? 0.68 : size.width < 760 ? 0.84 : 1.0;

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    if (!dragState.current.active) {
      dragState.current.vel *= Math.pow(0.08, delta);
      dragState.current.rotY += dragState.current.vel * delta + delta * 0.16;
    }
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, dragState.current.rotY, Math.min(1, delta * 9));
    g.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08 - 0.18;
  });

  const onPointerDown = (e: any) => {
    e.stopPropagation();
    dragState.current.active = true;
    dragState.current.lastX = e.clientX;
    dragState.current.vel = 0;
  };
  const onPointerMove = (e: any) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.lastX;
    dragState.current.lastX = e.clientX;
    dragState.current.rotY += dx * 0.011;
    dragState.current.vel = dx * 0.55;
  };
  const onPointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <group
      ref={groupRef}
      scale={responsiveScale}
      rotation={[0.08, -0.35, 0]}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <GetaBoard />

      {preset === 'sake' && (
        <group position={[-0.45, 0.25, -0.05]}>
          <NigiriPiece kind="salmon" position={[-1.05, 0, -0.45]} rotation={[0, 0.22, 0]} scale={1.12} />
          <NigiriPiece kind="salmon" position={[-0.25, 0, -0.45]} rotation={[0, 0.16, 0]} scale={1.12} />
          <NigiriPiece kind="salmon" position={[0.55, 0, -0.45]} rotation={[0, 0.1, 0]} scale={1.12} />
          <NigiriPiece kind="tuna" position={[-0.95, 0, 0.42]} rotation={[0, 0.12, 0]} scale={1.08} />
          <NigiriPiece kind="salmon" position={[-0.15, 0, 0.42]} rotation={[0, 0.2, 0]} scale={1.08} withNoriBelt />
          <NigiriPiece kind="hamachi" position={[0.62, 0, 0.42]} rotation={[0, 0.14, 0]} scale={1.08} />
        </group>
      )}

      {preset === 'dragon' && (
        <group position={[-0.4, 0.25, -0.05]}>
          {[-1.1, -0.35, 0.4].map((x, idx) => (
            <MakiRoll
              key={`a-${idx}`}
              position={[x, 0, -0.38]}
              rotation={[0, idx * 0.45, 0]}
              scale={1.06}
              topAvocado
              withTobiko
            />
          ))}
          {[-0.95, -0.2, 0.55].map((x, idx) => (
            <MakiRoll
              key={`b-${idx}`}
              position={[x, 0, 0.38]}
              rotation={[0, idx * 0.65 + 0.3, 0]}
              scale={1.04}
              topAvocado={idx % 2 === 0}
              withTobiko
            />
          ))}
        </group>
      )}

      {preset === 'toro' && (
        <group position={[-0.45, 0.25, -0.05]}>
          <SashimiSlice kind="tuna" position={[-1.02, 0.14, -0.35]} rotation={[0.18, 0.35, -0.18]} scale={1.15} />
          <SashimiSlice kind="tuna" position={[-0.5, 0.22, -0.32]} rotation={[0.18, 0.32, -0.18]} scale={1.15} />
          <SashimiSlice kind="salmon" position={[0.12, 0.18, -0.34]} rotation={[0.16, 0.25, -0.16]} scale={1.15} />
          <SashimiSlice kind="hamachi" position={[0.7, 0.16, -0.32]} rotation={[0.16, 0.22, -0.16]} scale={1.15} />
          <NigiriPiece kind="tuna" position={[-0.85, 0, 0.46]} rotation={[0, 0.18, 0]} scale={1.06} />
          <NigiriPiece kind="salmon" position={[0.05, 0, 0.46]} rotation={[0, 0.12, 0]} scale={1.06} />
          <NigiriPiece kind="hamachi" position={[0.85, 0, 0.46]} rotation={[0, 0.08, 0]} scale={1.06} />
        </group>
      )}
    </group>
  );
}

/* -------------------- 2. Exploded Sushi Tower 3D -------------------- */

function TowerLayerMesh({
  kind,
  targetY,
  visible,
  highlighted
}: {
  kind: (typeof STACK_LAYERS)[number]['kind'];
  targetY: number;
  visible: boolean;
  highlighted: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => getSushiTextures(), []);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const goalY = visible ? targetY : targetY + 3.2;
    g.position.y = THREE.MathUtils.lerp(g.position.y, goalY, Math.min(1, delta * 7.5));
    const goalScale = visible ? (highlighted ? 1.07 : 1.0) : 0.01;
    const curS = THREE.MathUtils.lerp(g.scale.x, goalScale, Math.min(1, delta * 8));
    g.scale.set(curS, curS, curS);
  });

  return (
    <group ref={ref} position={[0, targetY + 2, 0]}>
      {kind === 'makisu' && (
        <group>
          {Array.from({ length: 13 }).map((_, i) => (
            <mesh key={i} position={[0, 0, (i - 6) * 0.2]} castShadow receiveShadow>
              <cylinderGeometry args={[0.065, 0.065, 3.0, 12]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#c99b56' : '#ba8c49'} roughness={0.78} />
            </mesh>
          ))}
        </group>
      )}
      {kind === 'nori' && (
        <RoundedBox args={[2.5, 0.12, 2.3]} radius={0.03} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial map={tex.nori} roughness={0.86} />
        </RoundedBox>
      )}
      {kind === 'rice' && (
        <RoundedBox args={[2.25, 0.34, 2.05]} radius={0.14} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color="#f7f1e3" roughness={0.8} bumpMap={tex.riceBump} bumpScale={0.028} />
        </RoundedBox>
      )}
      {kind === 'avocado' && (
        <group>
          {[-0.65, 0, 0.65].map((x, i) => (
            <RoundedBox
              key={i}
              args={[0.56, 0.18, 1.85]}
              radius={0.06}
              position={[x, 0, 0]}
              rotation={[0, 0.08 * (i - 1), 0]}
              castShadow
            >
              <meshStandardMaterial color="#83b046" roughness={0.48} />
            </RoundedBox>
          ))}
        </group>
      )}
      {kind === 'tempura' && (
        <group>
          {[-0.45, 0.45].map((z, i) => (
            <mesh key={i} position={[0, 0, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.2, 1.65, 8, 16]} />
              <meshStandardMaterial color="#e09a3c" roughness={0.86} />
            </mesh>
          ))}
        </group>
      )}
      {kind === 'salmon' && (
        <RoundedBox args={[2.2, 0.24, 1.9]} radius={0.09} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={tex.salmon}
            roughness={0.22}
            clearcoat={0.82}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>
      )}
      {kind === 'tobiko' && (
        <group>
          {Array.from({ length: 18 }).map((_, i) => {
            const ang = (i / 18) * Math.PI * 2;
            const r = i % 2 === 0 ? 0.68 : 0.32;
            return (
              <mesh key={i} position={[Math.cos(ang) * r, 0.02, Math.sin(ang) * r]} castShadow>
                <sphereGeometry args={[0.11, 14, 14]} />
                <meshPhysicalMaterial
                  color={i % 3 === 0 ? '#ff8b3d' : '#ff521c'}
                  roughness={0.14}
                  clearcoat={0.95}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
}

export function ExplodedTower3D({ activeStep }: { activeStep: number }) {
  const grpRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (grpRef.current) {
      grpRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.32 - 0.3;
    }
  });

  return (
    <group ref={grpRef} position={[0, -1.25, 0]}>
      {STACK_LAYERS.map((layer, idx) => (
        <TowerLayerMesh
          key={layer.id}
          kind={layer.kind}
          targetY={idx * 0.46}
          visible={idx <= activeStep}
          highlighted={idx === activeStep}
        />
      ))}
    </group>
  );
}

/* -------------------- 3. Weighing Scale 3D -------------------- */

function ScaleDroppedItem({
  meshType,
  index
}: {
  meshType: (typeof SCALE_ITEMS)[number]['meshType'];
  index: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const angle = index * 1.15;
  const radius = index === 0 ? 0 : 0.36 + (index % 2) * 0.22;
  const tx = Math.cos(angle) * radius;
  const tz = Math.sin(angle) * radius;
  const ty = 0.04 + Math.floor(index / 3) * 0.34;

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, ty, Math.min(1, delta * 9));
  });

  return (
    <group ref={ref} position={[tx, ty + 2.8, tz]} rotation={[0, angle, 0]}>
      {meshType === 'salmonNigiri' && <NigiriPiece kind="salmon" scale={0.78} />}
      {meshType === 'tunaNigiri' && <NigiriPiece kind="tuna" scale={0.78} />}
      {meshType === 'dragonMaki' && <MakiRoll scale={0.86} topAvocado withTobiko />}
      {meshType === 'avoMaki' && <MakiRoll scale={0.76} topAvocado withTobiko={false} />}
      {meshType === 'sashimiSlice' && <SashimiSlice kind="salmon" scale={0.82} />}
      {meshType === 'matchaCup' && <MatchaCup scale={0.85} />}
    </group>
  );
}

export function WeighingScale3D({
  itemIds,
  totalGrams
}: {
  itemIds: string[];
  totalGrams: number;
}) {
  const tex = useMemo(() => getSushiTextures(), []);
  const panRef = useRef<THREE.Group>(null);
  const needleRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const ratio = Math.min(1, totalGrams / 1000);
    if (panRef.current) {
      const targetPanY = 1.48 - ratio * 0.24;
      panRef.current.position.y = THREE.MathUtils.lerp(
        panRef.current.position.y,
        targetPanY,
        Math.min(1, delta * 8)
      );
    }
    if (needleRef.current) {
      const targetRot = -ratio * Math.PI * 2;
      needleRef.current.rotation.z = THREE.MathUtils.lerp(
        needleRef.current.rotation.z,
        targetRot,
        Math.min(1, delta * 6.5)
      );
    }
  });

  return (
    <group position={[0, -0.85, 0]} rotation={[0, -0.18, 0]}>
      {/* Cream enamel body */}
      <RoundedBox args={[2.1, 1.55, 1.5]} radius={0.22} smoothness={4} position={[0, 0.42, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#EFE7D4" roughness={0.34} clearcoat={0.45} />
      </RoundedBox>
      {/* Brass rim base */}
      <RoundedBox args={[2.28, 0.22, 1.66]} radius={0.08} smoothness={3} position={[0, -0.34, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#B58E47" roughness={0.32} metalness={0.72} />
      </RoundedBox>
      {/* Angled circular dial */}
      <group position={[0, 0.44, 0.78]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.74, 0.74, 0.14, 36]} />
          <meshStandardMaterial color="#B58E47" roughness={0.28} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <circleGeometry args={[0.68, 36]} />
          <meshStandardMaterial map={tex.scaleDial} roughness={0.45} />
        </mesh>
        <group ref={needleRef} position={[0, 0, 0.095]}>
          <mesh position={[0, 0.24, 0]}>
            <boxGeometry args={[0.04, 0.52, 0.02]} />
            <meshStandardMaterial color="#C93B2B" roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
            <meshStandardMaterial color="#1d1d1d" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Spring-depressing stainless steel pan + items */}
      <group ref={panRef} position={[0, 1.48, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, 0.34, 18]} />
          <meshStandardMaterial color="#b6b9b4" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.38, 1.15, 0.12, 36]} />
          <meshStandardMaterial color="#d8dad6" roughness={0.22} metalness={0.86} />
        </mesh>
        {itemIds.map((id, idx) => {
          const item = SCALE_ITEMS.find((s) => s.id === id);
          if (!item) return null;
          return (
            <ScaleDroppedItem key={`${id}-${idx}`} meshType={item.meshType} index={idx} />
          );
        })}
      </group>
    </group>
  );
}

/* -------------------- 4. Bento Packing Finale 3D -------------------- */

export function BentoPacking3D({
  stage,
  itemCount
}: {
  stage: PackingStage;
  itemCount: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const itemsRef = useRef<THREE.Group>(null);
  const wrapRef = useRef<THREE.Mesh>(null);
  const sealRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.25 - 0.32;
    }
    if (lidRef.current) {
      const closeLid = stage === 'bagging' || stage === 'sealing' || stage === 'done';
      const targetRotX = closeLid ? 0 : -1.45;
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 5.2)
      );
      if (itemsRef.current) {
        itemsRef.current.visible = lidRef.current.rotation.x < -0.04;
      }
    }
    if (wrapRef.current) {
      const showWrap = stage === 'sealing' || stage === 'done';
      const goalY = showWrap ? 0.46 : -1.2;
      wrapRef.current.position.y = THREE.MathUtils.lerp(
        wrapRef.current.position.y,
        goalY,
        Math.min(1, delta * 5.5)
      );
      wrapRef.current.visible = showWrap || wrapRef.current.position.y > -1.0;
    }
    if (sealRef.current) {
      const showSeal = stage === 'sealing' || stage === 'done';
      const goalY = showSeal ? 0.96 : 2.8;
      sealRef.current.position.y = THREE.MathUtils.lerp(
        sealRef.current.position.y,
        goalY,
        Math.min(1, delta * 9)
      );
      sealRef.current.visible = showSeal || sealRef.current.position.y < 2.6;
    }
  });

  const shownCount = Math.max(3, Math.min(6, itemCount || 4));

  return (
    <group ref={rootRef} position={[0, -0.35, 0]}>
      {/* Hollow lacquered exterior base: bottom floor + 4 side walls */}
      <RoundedBox args={[3.1, 0.22, 2.15]} radius={0.05} smoothness={3} position={[0, 0.11, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#181616" roughness={0.18} clearcoat={0.95} clearcoatRoughness={0.08} />
      </RoundedBox>
      {/* Front & back walls */}
      <mesh position={[0, 0.44, 1.01]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.6, 0.13]} />
        <meshPhysicalMaterial color="#181616" roughness={0.18} clearcoat={0.95} clearcoatRoughness={0.08} />
      </mesh>
      <mesh position={[0, 0.44, -1.01]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.6, 0.13]} />
        <meshPhysicalMaterial color="#181616" roughness={0.18} clearcoat={0.95} clearcoatRoughness={0.08} />
      </mesh>
      {/* Left & right walls */}
      <mesh position={[-1.485, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.13, 0.6, 1.9]} />
        <meshPhysicalMaterial color="#181616" roughness={0.18} clearcoat={0.95} clearcoatRoughness={0.08} />
      </mesh>
      <mesh position={[1.485, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.13, 0.6, 1.9]} />
        <meshPhysicalMaterial color="#181616" roughness={0.18} clearcoat={0.95} clearcoatRoughness={0.08} />
      </mesh>

      {/* Recessed vermilion lacquered inner tray */}
      <mesh position={[0, 0.23, 0]} receiveShadow>
        <boxGeometry args={[2.84, 0.05, 1.89]} />
        <meshPhysicalMaterial color="#B52B1E" roughness={0.22} clearcoat={0.85} />
      </mesh>
      {/* Recessed inner divider */}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[0.08, 0.42, 1.88]} />
        <meshPhysicalMaterial color="#181616" roughness={0.2} clearcoat={0.85} />
      </mesh>

      {/* Packed sushi items resting deep inside the recessed tray (below y=0.74 rim) */}
      <group ref={itemsRef}>
        <group position={[-0.75, 0.26, -0.4]}>
          <NigiriPiece kind="salmon" scale={0.74} />
          <NigiriPiece kind="tuna" position={[0, 0, 0.8]} scale={0.74} />
        </group>
        <group position={[0.48, 0.26, -0.4]}>
          <MakiRoll scale={0.68} topAvocado withTobiko />
          {shownCount >= 3 && <MakiRoll position={[0.62, 0, 0]} scale={0.68} topAvocado withTobiko />}
          {shownCount >= 4 && <MakiRoll position={[0, 0, 0.8]} scale={0.68} topAvocado withTobiko />}
          {shownCount >= 5 && <MakiRoll position={[0.62, 0, 0.8]} scale={0.68} topAvocado={false} withTobiko />}
        </group>
      </group>

      {/* Hinged lid */}
      <group ref={lidRef} position={[0, 0.74, -1.07]} rotation={[-1.45, 0, 0]}>
        <RoundedBox args={[3.14, 0.16, 2.18]} radius={0.06} position={[0, 0.08, 1.07]} castShadow receiveShadow>
          <meshPhysicalMaterial color="#151414" roughness={0.16} clearcoat={0.95} />
        </RoundedBox>
        <mesh position={[0, 0.17, 1.07]}>
          <boxGeometry args={[2.5, 0.02, 1.5]} />
          <meshStandardMaterial color="#C93B2B" roughness={0.38} />
        </mesh>
      </group>

      {/* Kraft paper obi wrap (wraps cleanly around base + closed lid) */}
      <mesh ref={wrapRef} position={[0, -1.2, 0]} castShadow>
        <boxGeometry args={[0.92, 0.96, 2.28]} />
        <meshStandardMaterial color="#D9BC8C" roughness={0.9} />
      </mesh>

      {/* Red Hanko seal */}
      <mesh ref={sealRef} position={[0, 2.8, 0]} rotation={[0, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.04, 24]} />
        <meshStandardMaterial color="#C93B2B" roughness={0.62} />
      </mesh>
    </group>
  );
}

/* -------------------- 5. Playground Footer 3D -------------------- */

function BlockLetterTile({
  char,
  color,
  position
}: {
  char: string;
  color: string;
  position: [number, number, number];
}) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255, 246, 230, 0.25)';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 228, 228);
    ctx.fillStyle = '#FFF6E8';
    ctx.font = 'bold 168px "Anton", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char, 128, 138);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [char, color]);

  return (
    <RoundedBox args={[1.15, 1.15, 0.56]} radius={0.12} smoothness={4} position={position} castShadow receiveShadow>
      <meshPhysicalMaterial
        map={tex}
        roughness={0.35}
        clearcoat={0.4}
        clearcoatRoughness={0.25}
      />
    </RoundedBox>
  );
}

export function PlaygroundScene3D() {
  const letters = ['K', 'U', 'M', 'O'];
  const colors = ['#C93B2B', '#23513B', '#1B3050', '#D49424'];

  return (
    <group position={[0, -0.1, 0]}>
      {letters.map((ch, idx) => (
        <Float key={ch} speed={1.5 + idx * 0.25} rotationIntensity={0.22} floatIntensity={0.32}>
          <BlockLetterTile
            char={ch}
            color={colors[idx]}
            position={[(idx - 1.5) * 1.4, 0.15, 0]}
          />
        </Float>
      ))}
      <Float speed={2.2} rotationIntensity={0.8} floatIntensity={0.6}>
        <MakiRoll position={[-3.0, 0.85, 0.9]} rotation={[0.4, 0.2, 0.3]} scale={0.78} />
      </Float>
      <Float speed={1.9} rotationIntensity={0.6} floatIntensity={0.5}>
        <NigiriPiece kind="salmon" position={[2.95, 0.55, 0.9]} rotation={[0.2, -0.6, -0.15]} scale={0.85} />
      </Float>
      <Float speed={2.5} rotationIntensity={0.7} floatIntensity={0.55}>
        <NigiriPiece kind="tuna" position={[0.4, 1.25, 0.7]} rotation={[-0.2, 0.4, 0.2]} scale={0.72} />
      </Float>
    </group>
  );
}
