import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { TIMELINE_ENTRIES } from '@/data/timeline';
import { Starfield } from '@/three/Particles/Starfield';
import { CosmicLighting } from '@/three/Lighting/CosmicLighting';

interface TimelineSceneProps {
  activeId: string;
  onSelect: (id: string) => void;
}

function TimelineHelix({ activeId, onSelect }: TimelineSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, curveGeometry } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const nodeList = TIMELINE_ENTRIES.map((entry, idx) => {
      const t = idx / (TIMELINE_ENTRIES.length - 1);
      const x = (t - 0.5) * 26;
      const y = Math.sin(t * Math.PI * 2.4) * 3.1;
      const z = Math.cos(t * Math.PI * 2.4) * 2.4;
      const pos = new THREE.Vector3(x, y, z);
      pts.push(pos);
      return { entry, pos };
    });

    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 120, 0.055, 10, false);
    return { nodes: nodeList, curveGeometry: tubeGeo };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={curveGeometry}>
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.48}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {nodes.map(({ entry, pos }) => {
        const isActive = entry.id === activeId;
        return (
          <group key={entry.id} position={pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(entry.id);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
              scale={isActive ? 1.5 : 1}
            >
              <octahedronGeometry args={[entry.status === 'future_scenario' ? 0.42 : 0.46, 1]} />
              <meshStandardMaterial
                color={entry.color}
                emissive={entry.color}
                emissiveIntensity={isActive ? 2.1 : 0.7}
                wireframe={entry.status === 'future_scenario'}
              />
            </mesh>
            {isActive && (
              <mesh scale={2.4}>
                <sphereGeometry args={[0.45, 20, 20]} />
                <meshBasicMaterial
                  color={entry.color}
                  transparent
                  opacity={0.22}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function TimelineScene({ activeId, onSelect }: TimelineSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 3.2, 20], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
      className="w-full h-full"
    >
      <color attach="background" args={['#040711']} />
      <CosmicLighting />
      <Starfield count={1000} spread={60} speed={0.01} />
      <TimelineHelix activeId={activeId} onSelect={onSelect} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
  );
}
