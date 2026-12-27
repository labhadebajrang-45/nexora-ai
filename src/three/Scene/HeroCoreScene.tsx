import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Starfield } from '@/three/Particles/Starfield';
import { CosmicLighting } from '@/three/Lighting/CosmicLighting';

function NeuralCore() {
  const coreGroup = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  // Floating neural nodes and glowing connections around the AI Core
  const { nodePositions, linePositions } = useMemo(() => {
    const count = 42;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const r = 3.2 + (i % 5) * 0.48;
      const theta = i * 2.39996; // golden angle
      const y = (1 - (i / (count - 1)) * 2) * 3.1;
      const radiusAtY = Math.sqrt(Math.max(0.1, 1 - Math.pow(y / 3.4, 2))) * r;
      pts.push(new THREE.Vector3(Math.cos(theta) * radiusAtY, y, Math.sin(theta) * radiusAtY));
    }

    const lineCoords: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.25) {
          lineCoords.push(pts[i].x, pts[i].y, pts[i].z);
          lineCoords.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      nodePositions: pts,
      linePositions: new Float32Array(lineCoords),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (coreGroup.current) {
      coreGroup.current.rotation.y += dt * 0.14;
      coreGroup.current.rotation.x = THREE.MathUtils.lerp(
        coreGroup.current.rotation.x,
        pointer.y * 0.25,
        0.04
      );
      coreGroup.current.rotation.z = THREE.MathUtils.lerp(
        coreGroup.current.rotation.z,
        -pointer.x * 0.18,
        0.04
      );
    }

    if (innerRef.current) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.055;
      innerRef.current.scale.setScalar(pulse);
      innerRef.current.rotation.y -= dt * 0.45;
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.x += dt * 0.2;
      outerWireRef.current.rotation.y -= dt * 0.18;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.32;
    if (ring2Ref.current) ring2Ref.current.rotation.x += dt * 0.26;
    if (ring3Ref.current) ring3Ref.current.rotation.y -= dt * 0.38;
  });

  return (
    <group ref={coreGroup} position={[0, 0.1, 0]}>
      {/* Radiant inner plasma core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.65}
          roughness={0.1}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Halo glow shell */}
      <mesh scale={1.95}>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary violet energy lattice */}
      <mesh ref={outerWireRef}>
        <icosahedronGeometry args={[2.35, 1]} />
        <meshBasicMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rotating digital gyroscopic rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[3.35, 0.032, 16, 120]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0.45, Math.PI / 3, 0.3]}>
        <torusGeometry args={[4.1, 0.022, 16, 120]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.62} blending={THREE.AdditiveBlending} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[Math.PI / 1.8, -0.5, 0]}>
        <torusGeometry args={[4.85, 0.015, 12, 120]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Interconnected neural nodes */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.1 : 0.06, 12, 12]} />
          <meshBasicMaterial color={idx % 3 === 0 ? '#a855f7' : '#e2f1ff'} />
        </mesh>
      ))}
    </group>
  );
}

function HeroCameraRig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 2.2, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 1.35 + 0.5, 0.035);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroCoreScene({ paused = false }: { paused?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 11.5], fov: 46 }}
      dpr={[1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <CosmicLighting />
      <Starfield count={1600} spread={85} speed={0.018} />
      <NeuralCore />
      <HeroCameraRig />
    </Canvas>
  );
}
