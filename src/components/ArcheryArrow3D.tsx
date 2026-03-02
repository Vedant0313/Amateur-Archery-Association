import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const Arrow = () => {
  const groupRef = useRef<THREE.Group>(null);
  const trailRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      // Flying arc path
      const x = Math.sin(t * 0.4) * 3;
      const y = Math.sin(t * 0.6) * 1.5 + 0.5;
      const z = Math.cos(t * 0.3) * 2;
      groupRef.current.position.set(x, y, z);

      // Point in direction of travel
      const dx = Math.cos(t * 0.4) * 0.4 * 3;
      const dy = Math.cos(t * 0.6) * 0.6 * 1.5;
      const dz = -Math.sin(t * 0.3) * 0.3 * 2;
      groupRef.current.lookAt(
        groupRef.current.position.x + dx,
        groupRef.current.position.y + dy,
        groupRef.current.position.z + dz
      );
      groupRef.current.rotation.z += Math.sin(t * 2) * 0.02;
    }
    if (trailRef.current) {
      const mat = trailRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.3 + Math.sin(t * 3) * 0.15;
    }
  });

  const arrowColor = "#e8690a";

  return (
    <group ref={groupRef}>
      {/* Arrow shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} />
        <meshStandardMaterial color="#8B6914" />
      </mesh>
      {/* Arrow head */}
      <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.06, 0.2, 6]} />
        <meshStandardMaterial color={arrowColor} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Fletching feathers */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(angle) * 0.04,
            -0.75,
            Math.sin(angle) * 0.04,
          ]}
          rotation={[0, angle, Math.PI / 6]}
        >
          <planeGeometry args={[0.08, 0.2]} />
          <meshStandardMaterial color={arrowColor} side={THREE.DoubleSide} transparent opacity={0.9} />
        </mesh>
      ))}
      {/* Trail glow */}
      <mesh ref={trailRef} position={[0, -0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.005, 0.04, 0.8, 8]} />
        <meshBasicMaterial color={arrowColor} transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

const FloatingTarget = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.3;
      ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.3 - 1;
    }
  });

  const rings = useMemo(() => [
    { radius: 0.8, color: "#ffffff" },
    { radius: 0.64, color: "#222222" },
    { radius: 0.48, color: "#1e90ff" },
    { radius: 0.32, color: "#e8690a" },
    { radius: 0.16, color: "#e8690a" },
  ], []);

  return (
    <group ref={ref} position={[3, -1, -2]}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, 0, 0.01 * i]}>
          <circleGeometry args={[ring.radius, 32]} />
          <meshStandardMaterial color={ring.color} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

const Particles = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 60;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e8690a" size={0.03} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
};

const ArcheryArrow3D = () => (
  <div className="absolute inset-0 z-[1] pointer-events-none">
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-3, 2, 3]} intensity={0.5} color="#e8690a" />
      <Arrow />
      <FloatingTarget />
      <Particles />
    </Canvas>
  </div>
);

export default ArcheryArrow3D;
