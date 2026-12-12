import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

function Fibers() {
  const groupRef = useRef(null);
  const progressRef = useRef(0);

  const fibers = useMemo(() => {
    return Array.from({ length: 180 }, (_, i) => ({
      x: Math.sin(i * 12.9898) * 2.5,
      y: Math.cos(i * 78.233) * 2,
      z: Math.sin(i * 4.123) * 1.5,
      rotation: Math.sin(i * 2.5) * Math.PI,
    }));
  }, []);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: "#journey",
      start: "top top",
      end: () => `+=${window.innerHeight * 8}`,
      onUpdate: ({ progress }) => {
        progressRef.current = Math.max(
          0,
          Math.min(1, (progress - 0.15) / 0.25),
        );
      },
    });

    return () => trigger.kill();
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;

    const progress = progressRef.current;

    groupRef.current.children.forEach((mesh, i) => {
      const fiber = fibers[i];
      const radius = 0.15 * Math.sqrt(i / fibers.length);

      mesh.position.set(
        fiber.x * (1 - progress) + Math.cos(i * 2.4) * radius * progress,
        fiber.y * (1 - progress),
        fiber.z * (1 - progress) + Math.sin(i * 2.4) * radius * progress,
      );

      mesh.rotation.z = fiber.rotation * (1 - progress);
    });

    groupRef.current.rotation.y = progress * Math.PI;
  });

  return (
    <group ref={groupRef}>
      {fibers.map((fiber, i) => (
        <mesh key={i} position={[fiber.x, fiber.y, fiber.z]}>
          <cylinderGeometry args={[0.008, 0.008, 2.8, 5]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#E5D2B5" : "#AD8960"}
            roughness={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function FiberScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <Fibers />
    </Canvas>
  );
}
