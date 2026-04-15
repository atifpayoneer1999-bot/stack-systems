import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─── PARTICLE NETWORK ────────────────────────────────────
const PARTICLE_COUNT = 120;
const CONNECTION_DIST = 2.5;

function ParticleNetwork({ mouse }) {
  const pointsRef = useRef();
  const linesRef = useRef();

  const particles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      velocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.004,
      });
    }
    return { positions, velocities };
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;

    // Move particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const vel = particles.velocities[i];
      pos[i * 3] += vel.x;
      pos[i * 3 + 1] += vel.y;
      pos[i * 3 + 2] += vel.z;

      // Apply mouse influence
      if (mouse.current) {
        const dx = mouse.current.x * 5 - pos[i * 3];
        const dy = mouse.current.y * 3 - pos[i * 3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 3) {
          pos[i * 3] += dx * 0.002;
          pos[i * 3 + 1] += dy * 0.002;
        }
      }

      // Bounce at bounds
      if (Math.abs(pos[i * 3]) > 8) vel.x *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 5) vel.y *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 4) vel.z *= -1;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Draw connections
    if (linesRef.current) {
      const linePositions = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const dx = pos[i * 3] - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < CONNECTION_DIST) {
            linePositions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
            linePositions.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
          }
        }
      }
      const geo = linesRef.current.geometry;
      geo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      geo.computeBoundingSphere();
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particles.positions}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#2563EB"
          size={0.06}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#2563EB" transparent opacity={0.12} />
      </lineSegments>
    </>
  );
}

export default function ParticleBackground({ darkMode }) {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    mouse.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    };
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'auto',
      }}
      onPointerMove={handlePointerMove}
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.3} />
        <ParticleNetwork mouse={mouse} />
      </Canvas>
    </div>
  );
}
