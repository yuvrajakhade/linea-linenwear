import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function ThreadSpool() {
  const spoolRef = useRef(null);

  const progressRef = useRef(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: "#journey",
      start: "top top",
      end: () => `+=${window.innerHeight * 8}`,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, []);

  useFrame(() => {
    if (spoolRef.current) {
      spoolRef.current.rotation.y = progressRef.current * Math.PI * 12;
    }
  });
  return (
    <group ref={spoolRef} rotation={[0.15, 0, -0.2]}>
      <mesh>
        <cylinderGeometry args={[0.8, 0.8, 2.4, 64]} />
        <meshStandardMaterial color="#B49B7C" roughness={0.9} />
      </mesh>

      {Array.from({ length: 100 }, (_, i) => (
        <mesh
          key={i}
          position={[0, -1.15 + i * 0.023, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.81, 0.015, 6, 48]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#D8C3A5" : "#B49B7C"}
            roughness={1}
          />
        </mesh>
      ))}

      {[-1.25, 1.25].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.15, 64]} />
          <meshStandardMaterial color="#806044" />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreadScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 5, 4]} intensity={2.5} />
      <ThreadSpool />
    </Canvas>
  );
}
