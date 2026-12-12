import { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

const linenPaths = [
  "/textures/linen/color.webp",
  "/textures/linen/normal.webp",
  "/textures/linen/roughness.webp",
];
// eslint-disable-next-line react-refresh/only-export-components
export function useLinenMaps() {
  const [map, normalMap, roughnessMap] = useLoader(
    THREE.TextureLoader,
    linenPaths,
  );

  return useMemo(() => {
    for (const texture of [map, normalMap, roughnessMap]) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(2, 2);
      texture.anisotropy = 4;
      texture.colorSpace =
        texture === map ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      texture.needsUpdate = true;
    }
    return { map, normalMap, roughnessMap };
  }, [map, normalMap, roughnessMap]);
}

export function LinenCloth({ progressRef }) {
  const meshRef = useRef(null);

  const maps = useLinenMaps();

  useFrame(({ clock, viewport }) => {
    const mesh = meshRef.current;
    if (
      !mesh ||
      (progressRef &&
        (progressRef.current < 0.57 || progressRef.current > 0.73))
    )
      return;

    const time = progressRef ? progressRef.current * 20 : clock.elapsedTime;

    const positions = mesh.geometry.attributes.position;
    const uv = mesh.geometry.attributes.uv;

    for (let i = 0; i < positions.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);

      const x = (u - 0.5) * 5;
      const y = (v - 0.5) * 3.1;

      const fold = Math.sin(x * 1.9 + time * 0.65) * 0.75;

      const ripple = Math.sin(x * 3 + y * 2 + time * 0.7) * 0.15;

      const curl = Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.4;

      positions.setXYZ(
        i,
        x,
        y + Math.sin(x * 1.1 + time * 0.5) * 0.25,
        fold + ripple + curl,
      );
    }

    positions.needsUpdate = true;
    mesh.geometry.computeVertexNormals();

    mesh.rotation.set(-0.2, Math.sin(time * 0.2) * 0.25, -0.3);

    mesh.scale.setScalar(Math.min(1, viewport.width / 4.2));
  });

  return (
    <mesh ref={meshRef} frustumCulled={false}>
      <planeGeometry args={[5, 3.1, 72, 48]} />

      <meshPhysicalMaterial
        {...maps}
        normalScale={new THREE.Vector2(0.4, 0.4)}
        side={THREE.DoubleSide}
        roughness={1}
        metalness={0}
        sheen={0.35}
        sheenColor="#ead8bc"
        sheenRoughness={0.9}
      />
    </mesh>
  );
}

export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.7} />

      <directionalLight position={[-4, 5, 6]} intensity={3} color="#fff1dc" />

      <directionalLight position={[5, 1, 2]} intensity={0.9} color="#e5d4bd" />

      <directionalLight position={[0, 4, -5]} intensity={2.5} color="#ffffff" />
    </>
  );
}

export default function FabricScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8.5],
        fov: 40,
      }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <StudioLights />

      <group position={[0.65, 0.35, 0]}>
        <LinenCloth />
      </group>
    </Canvas>
  );
}
