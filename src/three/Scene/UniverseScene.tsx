import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { TECHNOLOGIES } from '@/data/technologies';
import { Technology } from '@/types';
import { CosmicLighting } from '@/three/Lighting/CosmicLighting';
import { Starfield } from '@/three/Particles/Starfield';
import { PlanetMesh } from '@/three/Planets/PlanetMesh';

interface UniverseSceneProps {
  hoveredTech: Technology | null;
  highlightedId: string | null;
  paused: boolean;
  resetSignal: number;
  onHover: (tech: Technology | null) => void;
  onSelect: (tech: Technology) => void;
}

function GalaxyCore() {
  const ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ref.current) ref.current.rotation.y += dt * 0.25;
    if (ringRef.current) ringRef.current.rotation.z -= dt * 0.2;
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[2.35, 3]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.9}
          roughness={0.15}
          metalness={0.6}
        />
      </mesh>
      <mesh scale={1.7}>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.4, 0.045, 16, 120]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function NeuralLinks({
  positionsMap,
}: {
  positionsMap: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const pairs = useMemo(() => {
    const list: [string, string][] = [];
    const seen = new Set<string>();
    TECHNOLOGIES.forEach((tech) => {
      tech.relatedIds.forEach((rid) => {
        const key = [tech.id, rid].sort().join('--');
        if (!seen.has(key)) {
          seen.add(key);
          list.push([tech.id, rid]);
        }
      });
    });
    return list;
  }, []);

  const linePositions = useMemo(() => new Float32Array(pairs.length * 6), [pairs.length]);

  useFrame(() => {
    if (!lineRef.current) return;
    const attr = lineRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    pairs.forEach(([a, b], i) => {
      const pa = positionsMap.current[a];
      const pb = positionsMap.current[b];
      if (pa && pb) {
        arr[i * 6] = pa.x;
        arr[i * 6 + 1] = pa.y;
        arr[i * 6 + 2] = pa.z;
        arr[i * 6 + 3] = pb.x;
        arr[i * 6 + 4] = pb.y;
        arr[i * 6 + 5] = pb.z;
      }
    });
    attr.needsUpdate = true;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={pairs.length * 2}
          array={linePositions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#38bdf8"
        transparent
        opacity={0.14}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function CameraController({
  resetSignal,
  controlsRef,
}: {
  resetSignal: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const targetPos = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      targetPos.current = new THREE.Vector3(0, 22, 46);
    }
  }, [resetSignal]);

  useFrame(() => {
    if (targetPos.current && controlsRef.current) {
      camera.position.lerp(targetPos.current, 0.08);
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), 0.08);
      controlsRef.current.update();
      if (camera.position.distanceTo(targetPos.current) < 0.25) {
        targetPos.current = null;
      }
    }
  });

  return null;
}

export function UniverseScene({
  hoveredTech,
  highlightedId,
  paused,
  resetSignal,
  onHover,
  onSelect,
}: UniverseSceneProps) {
  const positionsMap = useRef<Record<string, THREE.Vector3>>({});
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const registerPos = (id: string, pos: THREE.Vector3) => {
    positionsMap.current[id] = pos;
  };

  return (
    <Canvas
      camera={{ position: [0, 22, 46], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <color attach="background" args={['#03050a']} />
      <fog attach="fog" args={['#03050a', 55, 165]} />
      <CosmicLighting />
      <Starfield count={2600} spread={130} speed={0.008} />
      <GalaxyCore />
      <NeuralLinks positionsMap={positionsMap} />

      {TECHNOLOGIES.map((tech) => (
        <PlanetMesh
          key={tech.id}
          technology={tech}
          isHovered={hoveredTech?.id === tech.id}
          isHighlighted={highlightedId === tech.id}
          paused={paused}
          onHover={onHover}
          onSelect={onSelect}
          positionRef={registerPos}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={12}
        maxDistance={92}
        maxPolarAngle={Math.PI * 0.9}
      />
      <CameraController resetSignal={resetSignal} controlsRef={controlsRef} />
    </Canvas>
  );
}
