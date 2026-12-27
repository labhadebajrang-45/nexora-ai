import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Technology } from '@/types';
import { createPlanetTexture } from '@/three/utils/textures';

interface PlanetMeshProps {
  technology: Technology;
  isHovered: boolean;
  isHighlighted: boolean;
  paused: boolean;
  onHover: (tech: Technology | null) => void;
  onSelect: (tech: Technology) => void;
  positionRef?: (id: string, pos: THREE.Vector3) => void;
}

export function PlanetMesh({
  technology,
  isHovered,
  isHighlighted,
  paused,
  onHover,
  onSelect,
  positionRef,
}: PlanetMeshProps) {
  const { planet } = technology;
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const moonGroupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(planet.initialAngle);
  const posVecRef = useRef(new THREE.Vector3());
  const scaleVecRef = useRef(new THREE.Vector3(1, 1, 1));

  const texture = useMemo(
    () => createPlanetTexture(technology.id, planet.color, planet.secondaryColor, planet.surfaceStyle),
    [technology.id, planet.color, planet.secondaryColor, planet.surfaceStyle]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!paused) {
      angleRef.current += dt * planet.orbitSpeed;
    }

    const x = Math.cos(angleRef.current) * planet.orbitRadius;
    const z = Math.sin(angleRef.current) * planet.orbitRadius;
    const y = Math.sin(angleRef.current) * planet.orbitRadius * Math.sin(planet.orbitInclination);
    posVecRef.current.set(x, y, z);

    if (groupRef.current) {
      groupRef.current.position.copy(posVecRef.current);
      const targetScale = isHovered || isHighlighted ? 1.24 : 1;
      scaleVecRef.current.setScalar(targetScale);
      groupRef.current.scale.lerp(scaleVecRef.current, 0.12);
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += dt * planet.rotationSpeed;
    }

    if (moonGroupRef.current) {
      moonGroupRef.current.rotation.y += dt * 0.9;
    }

    if (positionRef) {
      positionRef(technology.id, posVecRef.current);
    }
  });

  const orbitCurvePoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 96;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const x = Math.cos(a) * planet.orbitRadius;
      const z = Math.sin(a) * planet.orbitRadius;
      const y = Math.sin(a) * planet.orbitRadius * Math.sin(planet.orbitInclination);
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }, [planet.orbitRadius, planet.orbitInclination]);

  const orbitGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(orbitCurvePoints);
  }, [orbitCurvePoints]);

  const orbitMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.14,
      }),
    []
  );

  const orbitLine = useMemo(() => {
    return new THREE.LineLoop(orbitGeometry, orbitMaterial);
  }, [orbitGeometry, orbitMaterial]);

  useEffect(() => {
    orbitMaterial.color.set(isHovered || isHighlighted ? planet.color : '#38bdf8');
    orbitMaterial.opacity = isHovered || isHighlighted ? 0.65 : 0.14;
  }, [isHovered, isHighlighted, planet.color, orbitMaterial]);

  useEffect(() => {
    return () => {
      orbitGeometry.dispose();
      orbitMaterial.dispose();
    };
  }, [orbitGeometry, orbitMaterial]);

  return (
    <group>
      {/* Glowing orbital path */}
      <primitive object={orbitLine} />

      {/* Planet assembly */}
      <group ref={groupRef}>
        <mesh
          ref={sphereRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(technology);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            onHover(null);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(technology);
          }}
        >
          <sphereGeometry args={[planet.size, 36, 36]} />
          <meshStandardMaterial
            map={texture}
            roughness={planet.surfaceStyle === 'metallic' ? 0.25 : 0.45}
            metalness={planet.surfaceStyle === 'metallic' ? 0.72 : 0.22}
            emissive={new THREE.Color(planet.emissive)}
            emissiveIntensity={isHovered || isHighlighted ? 0.85 : 0.35}
          />
        </mesh>

        {/* Outer holographic atmosphere glow */}
        <mesh scale={1.18}>
          <sphereGeometry args={[planet.size, 24, 24]} />
          <meshBasicMaterial
            color={planet.color}
            transparent
            opacity={isHovered || isHighlighted ? 0.24 : 0.09}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Optional planetary rings */}
        {planet.hasRing && (
          <mesh rotation={[Math.PI / 2.25, 0.2, 0]}>
            <ringGeometry args={[planet.size * 1.38, planet.size * 1.98, 64]} />
            <meshBasicMaterial
              color={planet.ringColor || planet.color}
              side={THREE.DoubleSide}
              transparent
              opacity={isHovered ? 0.65 : 0.32}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Orbiting data moons */}
        {planet.moons && planet.moons > 0 && (
          <group ref={moonGroupRef}>
            {Array.from({ length: planet.moons }).map((_, idx) => {
              const theta = (idx / (planet.moons || 1)) * Math.PI * 2;
              const dist = planet.size * 1.85 + idx * 0.42;
              return (
                <mesh
                  key={idx}
                  position={[
                    Math.cos(theta) * dist,
                    (idx % 2 === 0 ? 1 : -1) * 0.25,
                    Math.sin(theta) * dist,
                  ]}
                >
                  <sphereGeometry args={[0.14, 12, 12]} />
                  <meshStandardMaterial
                    color="#e2f1ff"
                    emissive={planet.color}
                    emissiveIntensity={0.9}
                  />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Compact holographic planet label */}
        <Html
          position={[0, planet.size + 0.9, 0]}
          center
          distanceFactor={26}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap px-2.5 py-0.5 rounded-full font-mono text-[10px] tracking-wider uppercase transition-all duration-200 border ${
              isHovered || isHighlighted
                ? 'bg-obsidian/95 text-white border-cyan-glow shadow-[0_0_16px_rgba(0,240,255,0.5)] scale-110'
                : 'bg-void/65 text-hologram/75 border-white/15'
            }`}
          >
            {technology.shortName}
          </div>
        </Html>
      </group>
    </group>
  );
}
