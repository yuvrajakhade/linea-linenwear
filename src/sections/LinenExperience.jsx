import { useRef, useMemo, useLayoutEffect, useEffect, useState } from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  LinenCloth,
  StudioLights,
  useLinenMaps,
} from "../components/FabricScene";

import "../styles/LinenExperience.css";

gsap.registerPlugin(ScrollTrigger);

const photos = ["flax", "fiber", "thread", "fabric", "shirt", "hero-linen"];

const stages = [
  {
    label: "NATURE",
    title: "Born in Nature.",
    description: "Every thread begins with flax.",
    color: "#343D2B",
    start: 0,
  },
  {
    label: "FIBER",
    title: "Nature, Unraveled.",
    description: "Fine natural fibers emerge from flax stems.",
    color: "#64694D",
    start: 0.14,
  },
  {
    label: "YARN",
    title: "Every Thread Matters.",
    description: "Individual fibers unite into a single yarn.",
    color: "#806044",
    start: 0.29,
  },
  {
    label: "WEAVE",
    title: "Woven to Perfection.",
    description: "Threads intertwine to create timeless linen.",
    color: "#A18A6B",
    start: 0.44,
  },
  {
    label: "CRAFT",
    title: "Crafted with Care.",
    description: "Natural fabric, thoughtfully shaped.",
    color: "#B7A084",
    start: 0.64,
  },
  {
    label: "STYLE",
    title: "Naturally Refined.",
    description: "Timeless linen for the modern man.",
    color: "#B19A80",
    start: 0.82,
  },
];

const clamp = (x) => Math.max(0, Math.min(1, x));

function smooth(x) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

function Flax({ progressRef }) {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const p = progressRef.current;
    const growth = 0.85 + smooth(p / 0.08) * 0.15;
    const exit = smooth((p - 0.13) / 0.12);

    ref.current.visible = exit < 0.999;

    ref.current.scale.setScalar(Math.max(0.001, growth * (1 - exit * 0.97)));

    ref.current.children.forEach((plant, i) => {
      plant.rotation.z = Math.sin(clock.elapsedTime * 0.8 + i) * 0.06;
    });
  });

  return (
    <group ref={ref} position={[0, -1.7, 0]}>
      {Array.from({ length: 18 }, (_, i) => {
        const height = 2.4 + Math.sin(i * 3) * 0.6;

        return (
          <group
            key={i}
            position={[Math.sin(i * 2.4) * 1.5, 0, Math.cos(i * 3.1) * 0.5]}
          >
            <mesh position={[0, height / 2, 0]}>
              <cylinderGeometry args={[0.009, 0.021, height, 8]} />
              <meshStandardMaterial color="#71834B" />
            </mesh>

            {Array.from({ length: 7 }, (_, j) => (
              <mesh
                key={j}
                position={[j % 2 ? -0.07 : 0.07, height * (0.15 + j * 0.1), 0]}
                rotation={[0, i * 0.4, j % 2 ? 0.7 : -0.7]}
                scale={[0.032, 0.19, 0.013]}
              >
                <sphereGeometry args={[1, 12, 12]} />
                <meshStandardMaterial color="#91A365" roughness={0.85} />
              </mesh>
            ))}

            <group position={[0, height, 0]} rotation={[0.2, i * 0.7, i * 0.3]}>
              {Array.from({ length: 5 }, (_, j) => {
                const angle = (j * Math.PI * 2) / 5;

                return (
                  <mesh
                    key={j}
                    position={[
                      Math.cos(angle) * 0.11,
                      Math.sin(angle) * 0.11,
                      0,
                    ]}
                    rotation={[0, 0, angle]}
                    scale={[0.14, 0.085, 0.018]}
                  >
                    <sphereGeometry args={[1, 16, 16]} />
                    <meshPhysicalMaterial
                      color="#9DAFDF"
                      roughness={0.75}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                );
              })}

              <mesh>
                <sphereGeometry args={[0.048, 12, 12]} />
                <meshStandardMaterial color="#DDC58C" />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

function FiberAndYarn({ progressRef }) {
  const ref = useRef(null);

  const count = 150;
  const segments = 80;

  const fibers = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.sin(i * 2.399) * 1.5,
        z: Math.cos(i * 3.1) * 0.5,
        phase: i * 2.399,
      })),
    [],
  );

  useFrame(() => {
    if (!ref.current) return;

    const p = progressRef.current;

    const extraction = smooth((p - 0.12) / 0.15);
    const spinning = smooth((p - 0.29) / 0.15);
    const exit = smooth((p - 0.44) / 0.06);

    const opacity = smooth((p - 0.12) / 0.07) * (1 - exit);

    ref.current.visible = opacity > 0.001;

    if (!ref.current.visible) return;

    ref.current.children.forEach((line, i) => {
      const fiber = fibers[i];
      const positions = line.geometry.attributes.position;

      for (let j = 0; j <= segments; j++) {
        const t = j / segments;

        const angle = t * Math.PI * 14 + fiber.phase;
        const radius = 0.02 + (i / count) * 0.13;

        const looseX =
          fiber.x * (0.35 + extraction) + Math.sin(t * 8 + fiber.phase) * 0.15;

        const looseZ = fiber.z * extraction;

        positions.setXYZ(
          j,
          THREE.MathUtils.lerp(looseX, Math.cos(angle) * radius, spinning),
          (t - 0.5) * 3.7,
          THREE.MathUtils.lerp(looseZ, Math.sin(angle) * radius, spinning),
        );
      }

      positions.needsUpdate = true;
      line.material.opacity = opacity;
    });

    ref.current.rotation.y = spinning * Math.PI * 4;
    ref.current.rotation.z = spinning * 0.5;
  });

  return (
    <group ref={ref}>
      {fibers.map((_, i) => (
        <line key={i} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array((segments + 1) * 3), 3]}
            />
          </bufferGeometry>

          <lineBasicMaterial
            color={i % 2 ? "#E5BD87" : "#FFF1D7"}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </line>
      ))}
    </group>
  );
}

function Weaving({ progressRef }) {
  const ref = useRef(null);
  const count = 30;
  const segments = 120;
  const threads = useMemo(() => Array.from({ length: count * 2 }, (_, i) => {
    const horizontal = i >= count;
    const row = i % count;
    const offset = (row / (count - 1) - 0.5) * 4;
    const points = Array.from({ length: segments + 1 }, (_, j) => {
      const t = j / segments;
      const axis = (t - 0.5) * 4;
      const x = horizontal ? axis : offset;
      const y = horizontal ? offset : axis;
      const z = Math.cos((t * (count - 1) + row) * Math.PI) * 0.043 * (horizontal ? 1 : -1);
      return new THREE.Vector3(x, y, z + Math.sin(x * 1.2) * Math.cos(y) * 0.13);
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), segments, 0.035, 6, false);
  }), []);
  useEffect(() => () => threads.forEach(g => g.dispose()), [threads]);

  useFrame(() => {
    if (!ref.current) return;
    const p = progressRef.current;
    const warp = smooth((p - 0.43) / 0.045);
    const weft = smooth((p - 0.465) / 0.13);
    const fade = 1 - smooth((p - 0.60) / 0.045);
    ref.current.visible = p >= 0.43 && fade > 0.001;
    if (!ref.current.visible) return;
    ref.current.children.forEach((mesh, i) => {
      const reveal = i < count ? warp : clamp(weft * count - (i - count));
      mesh.geometry.setDrawRange(0, Math.floor(reveal * segments) * 6 * 6);
      mesh.material.opacity = fade;
    });
    ref.current.rotation.set(-0.22, 0.17, -0.12);
  });
  return <group ref={ref}>
    {threads.map((geometry, i) => <mesh key={i} geometry={geometry}>
      <meshStandardMaterial color={i < count ? '#ead4ae' : '#b08b5d'} roughness={0.88} transparent opacity={0} />
    </mesh>)}
  </group>;
}

function WovenFabric({ progressRef }) {
  const ref = useRef(null);

  useFrame(() => {
    if (!ref.current) return;

    const p = progressRef.current;

    const enter = smooth((p - 0.56) / 0.045);
    const exit = smooth((p - 0.66) / 0.065);

    ref.current.visible = enter > 0 && exit < 0.999;

    ref.current.scale.setScalar(Math.max(0.001, (0.82 + 0.18 * enter) * (1 - exit)));

    ref.current.rotation.y = exit * Math.PI * 0.28;
  });

  return (
    <group ref={ref}>
      <LinenCloth progressRef={progressRef} />
    </group>
  );
}

// Curved, open garment surfaces with a front opening and separate sleeves.
function garmentSurface(kind) {
  const positions = [], uv = [], indices = [];
  const rows = 44, cols = 64;
  for (let j = 0; j <= rows; j++) {
    const v = j / rows;
    for (let i = 0; i <= cols; i++) {
      const u = i / cols;
      const angle = (kind === 'body' ? 0.035 + u * (Math.PI * 2 - 0.07) : u * Math.PI * 2);
      let x, y, z;
      if (kind === 'body') {
        const width = 0.69 + 0.14 * Math.sin(v * Math.PI / 2) - 0.06 * Math.sin(v * Math.PI * 2);
        const shoulder = smooth((v - 0.82) / 0.18);
        const r = width * (1 - shoulder * 0.48);
        x = Math.sin(angle) * r;
        y = -1.22 + v * 2.43 - 0.12 * Math.cos(angle) * (1 - v);
        z = Math.cos(angle) * (0.28 + 0.06 * Math.sin(v * Math.PI)) * (1 - shoulder * 0.25);
      } else {
        const r = 0.30 - 0.09 * v;
        x = Math.sin(angle) * r;
        y = 0.65 - v * 1.48;
        z = Math.cos(angle) * r * 0.87;
      }
      z += Math.sin(angle * 7 + v * 11) * 0.036 + Math.sin(v * 19 + angle * 3) * 0.018 + Math.sin(angle * 3 - v * 8) * 0.025 * Math.sin(v * Math.PI);
      positions.push(x, y, z); uv.push(u, v);
      if (j < rows && i < cols) {
        const k = j * (cols + 1) + i;
        indices.push(k, k + 1, k + cols + 1, k + 1, k + cols + 2, k + cols + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(indices); g.computeVertexNormals();
  return g;
}

function ShirtAssembly({ progressRef }) {
  const ref = useRef(null);
  const details = useRef(null);
  const maps = useLinenMaps();
  const geometries = useMemo(() => [garmentSurface('body'), garmentSurface('sleeve'), garmentSurface('sleeve')], []);
  useEffect(() => () => geometries.forEach(g => g.dispose()), [geometries]);
  const collar = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.42, 1.16); shape.lineTo(-0.12, 1.22); shape.lineTo(-0.025, 0.83);
    shape.lineTo(-0.32, 0.94); shape.closePath();
    return shape;
  }, []);
  useFrame(() => {
    if (!ref.current || !details.current) return;
    const p = progressRef.current;
    const enter = smooth((p - 0.64) / 0.065);
    const assemble = smooth((p - 0.66) / 0.105);
    const fade = 1 - smooth((p - 0.785) / 0.035);
    const opacity = enter * fade;
    ref.current.visible = opacity > 0.001;
    if (!ref.current.visible) return;
    ref.current.children.slice(0, 3).forEach((mesh, i) => {
      const side = i === 1 ? -1 : i === 2 ? 1 : 0;
      mesh.position.set(side * (0.79 + (1 - assemble) * 1.05), (1 - assemble) * (i === 0 ? -0.65 : 0.65), (1 - assemble) * 0.3);
      mesh.rotation.z = side * (0.38 + (1 - assemble) * 0.8);
      mesh.material.opacity = opacity;
    });
    const detailOpacity = smooth((p - 0.72) / 0.035) * fade;
    details.current.visible = detailOpacity > 0.001;
    details.current.traverse(obj => { if (obj.isMesh) obj.material.opacity = detailOpacity; });
    ref.current.rotation.y = -0.35 + assemble * 0.35;
  });
  return <group ref={ref}>
    {geometries.map((geometry, i) => <mesh key={i} geometry={geometry}>
      <meshPhysicalMaterial {...maps} color="#fff8e9" normalScale={new THREE.Vector2(0.45, 0.45)} roughness={0.95} side={THREE.DoubleSide} sheen={0.35} transparent opacity={0} />
    </mesh>)}
    <group ref={details}>
      {[-1, 1].map(side => <mesh key={side} position={[0, 0, 0.29]} scale={[side, 1, 1]}>
        <shapeGeometry args={[collar]} />
        <meshStandardMaterial {...maps} side={THREE.DoubleSide} transparent opacity={0} />
      </mesh>)}
      <mesh position={[0, -0.1, 0.355]}><boxGeometry args={[0.075, 1.95, 0.014]} /><meshStandardMaterial {...maps} transparent opacity={0} /></mesh>
      {Array.from({length: 6}, (_, i) => <mesh key={i} position={[0, 0.65 - i * 0.29, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.024, 16]} /><meshStandardMaterial color="#e9ddc7" roughness={0.6} transparent opacity={0} />
      </mesh>)}
      {[-1, 1].map(side => <group key={side}>{Array.from({length: 18}, (_, i) => <mesh key={i} position={[side * (0.59 + i * 0.014), 0.73 - i * 0.065, 0.22]} rotation={[0, 0, side * 0.25]}>
        <boxGeometry args={[0.012, 0.035, 0.012]} /><meshStandardMaterial color="#a98a61" transparent opacity={0} />
      </mesh>)}</group>)}
    </group>
  </group>;
}

function LinenWorld({ progressRef }) {
  const ref = useRef(null);

  useFrame(({ camera, viewport }) => {
    if (!ref.current) return;

    const p = progressRef.current;

    const scale = Math.min(1.55, viewport.width / 4.2, viewport.height / 3.9);

    ref.current.scale.setScalar(scale);

    camera.position.z = 7.8 - Math.sin(p * Math.PI) * 0.95;

    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <StudioLights />
      <hemisphereLight args={["#fff4df", "#a58b70", 1.1]} />
      <directionalLight position={[2, 3, 5]} intensity={1.2} color="#fff6e9" />

      <group ref={ref}>
        <Flax progressRef={progressRef} />
        <FiberAndYarn progressRef={progressRef} />
        <Weaving progressRef={progressRef} />
        <WovenFabric progressRef={progressRef} />
        <ShirtAssembly progressRef={progressRef} />
      </group>
    </>
  );
}

function AnimatedExperience() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const barRef = useRef(null);
  const canvasRef = useRef(null);
  const shirtRef = useRef(null);
  const modelRef = useRef(null);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const state = { progress: 0 };

      gsap.to(state, {
        progress: 1,
        ease: "none",

        onUpdate: () => {
          const p = state.progress;
          progressRef.current = p;

          let index = 0;

          stages.forEach((stage, i) => {
            if (p >= stage.start) index = i;
          });

          if (index !== activeRef.current) {
            activeRef.current = index;
            setActive(index);
          }

          const shirt =
            smooth((p - 0.775) / 0.035) * (1 - smooth((p - 0.82) / 0.045));

          const model = smooth((p - 0.82) / 0.045);

          barRef.current.style.transform = `scaleX(${p})`;

          shirtRef.current.style.opacity = shirt;

          modelRef.current.style.opacity = model;

          modelRef.current.style.transform = `scale(${1.06 - model * 0.06})`;

          canvasRef.current.style.opacity = (0.22 + 0.78 * smooth((p - 0.09) / 0.08)) * (1 - smooth((p - 0.785) / 0.035));
          containerRef.current.style.setProperty("--journey-progress", p);
        },

        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 9}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stage = stages[active];

  return (
    <section
      id="journey"
      ref={containerRef}
      className={`linen-experience stage-${active}`} 
      style={{ backgroundColor: stage.color }}
    >
      <div className="linen-photo-atmosphere" aria-hidden="true">
        {photos.slice(0, 4).map((photo, i) => (
          <img key={photo} src={`/images/${photo}.webp`} alt="" className={active === i ? 'visible' : ''} />
        ))}
      </div>
      <div className="linen-background-word" aria-hidden="true">
        {stage.label}
      </div>

      <div ref={canvasRef} className="linen-canvas">
        <Canvas
          camera={{
            position: [0, 0, 7.8],
            fov: 42,
          }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
        >
          <LinenWorld progressRef={progressRef} />
        </Canvas>
      </div>

      <div ref={shirtRef} className="linen-reveal shirt-reveal">
        <img
          src="/images/shirt.webp"
          alt="Finished linen shirt"
          draggable={false}
        />
      </div>

      <div ref={modelRef} className="linen-reveal model-reveal">
        <img
          src="/images/hero-linen.webp"
          alt="Male model wearing linen clothing"
          draggable={false}
        />
      </div>

      <div className="linen-stage-number">
        <span>THE LINEN JOURNEY</span>
        <strong>0{active + 1} / 06</strong>
      </div>

      <div className="linen-scroll-hint">SCROLL TO EXPLORE</div>

      <div className="linen-editorial" key={active}>
        <span>LINÉA — THE ART OF LINEN</span>
        <h2>{stage.title}</h2>
        <p>{stage.description}</p>

        {active === 5 && (
          <a href="#collection" className="linen-collection-link">
            Explore Collection ↗
          </a>
        )}
      </div>

      <div className="linen-stage-nav" aria-hidden="true">
        {stages.map((item, i) => (
          <div key={item.label} className={i === active ? "active" : ""}>
            <span>0{i + 1}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div className="linen-progress" aria-hidden="true">
        <div ref={barRef} />
      </div>
    </section>
  );
}

export default function LinenExperience() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  if (!reduced) return <AnimatedExperience />;
  return <section id="journey" className="linen-static-journey" aria-label="The linen journey">
    {stages.map((stage, i) => <article key={stage.label}>
      <img src={`/images/${photos[i]}.webp`} alt="" loading="lazy" />
      <div><span>0{i + 1} / 06 · {stage.label}</span><h2>{stage.title}</h2><p>{stage.description}</p></div>
    </article>)}
  </section>;
}
