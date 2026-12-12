import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FabricScene from "./FabricScene";

gsap.registerPlugin(ScrollTrigger);

export default function FabricTransition() {
  const containerRef = useRef(null);
  const fabricRef = useRef(null);
  const shirtRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(shirtRef.current, {
        opacity: 0,
        scale: 0.85,
        filter: "blur(15px)",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#journey",
          start: () => `top+=${window.innerHeight * 4} top`,
          end: () => `top+=${window.innerHeight * 5.4} top`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(fabricRef.current, {
          scale: 0.7,
          rotation: -12,
          opacity: 0,
          duration: 1,
        })
        .to(
          shirtRef.current,
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
          },
          "-=0.5",
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fabric-transition">
      <div ref={fabricRef} className="fabric-layer">
        <FabricScene />
      </div>

      <div ref={shirtRef} className="shirt-layer">
        <img src="/images/shirt.webp" alt="Premium linen shirt" />
      </div>
    </div>
  );
}
