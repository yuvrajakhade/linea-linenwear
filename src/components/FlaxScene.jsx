import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function FlaxPlant({ position, phase, height }) {
  const plantRef = useRef(null);

  useFrame(({ clock }) => {
    if (!plantRef.current) return;

    const time = clock.getElapsedTime();

    plantRef.current.rotation.z = Math.sin(time * 1.2 + phase) * 0.08;

    plantRef.current.rotation.x = Math.cos(time + phase) * 0.04;
  });

  return (
    <group ref={plantRef} position={position}>
      {/* Stem */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.025, height, 8]} />
        <meshStandardMaterial color="#747C5A" />
      </mesh>

      {/* Leaves */}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh
          key={i}
          position={[i % 2 === 0 ? 0.09 : -0.09, height * (0.2 + i * 0.13), 0]}
          rotation={[0, phase, i % 2 === 0 ? -0.8 : 0.8]}
          scale={[0.05, 0.22, 0.025]}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial color="#89946B" />
        </mesh>
      ))}

      {/* Flower */}
      <group position={[0, height, 0]}>
        {Array.from({ length: 5 }, (_, i) => {
          const angle = (i / 5) * Math.PI * 2;

          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.13, Math.sin(angle) * 0.13, 0]}
              rotation={[0, 0, angle]}
              scale={[0.16, 0.09, 0.025]}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial color="#9DADE0" roughness={0.8} />
            </mesh>
          );
        })}

        <mesh>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#E4C680" />
        </mesh>
      </group>
    </group>
  );
}

function FlaxField() {
  const plants = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        position: [Math.sin(i * 2.4) * 2, -1.7, Math.cos(i * 3.1) * 1.3],
        height: 1.6 + Math.abs(Math.sin(i * 4)) * 1.3,
        phase: i * 0.7,
      })),
    [],
  );

  return (
    <group>
      {plants.map((plant, i) => (
        <FlaxPlant key={i} {...plant} />
      ))}
    </group>
  );
}

export default function FlaxScene() {
  return (
    <Canvas camera={{ position: [0, 0.4, 7], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1.5} />

      <directionalLight position={[3, 5, 4]} intensity={2} />

      <FlaxField />
    </Canvas>
  );
}
