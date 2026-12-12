import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    title: "Born in Nature.",
    description: "Every story begins with a seed.",
    image: "/images/flax.webp",
    color: "#343D2B",
    label: "NATURE",
  },
  {
    title: "Pure by Nature.",
    description: "Natural fibers, carefully refined.",
    image: "/images/fiber.webp",
    color: "#C8B69C",
    label: "FIBER",
  },
  {
    title: "Every Thread Matters.",
    description: "Spun with patience and precision.",
    image: "/images/thread.webp",
    color: "#9B7958",
    label: "THREAD",
  },
  {
    title: "Woven to Perfection.",
    description: "Lightweight. Breathable. Timeless.",
    image: "/images/fabric.webp",
    color: "#E5D6C0",
    label: "LINEN",
  },
  {
    title: "Crafted with Care.",
    description: "Designed for effortless elegance.",
    image: "/images/shirt.webp",
    color: "#C4AD90",
    label: "CRAFT",
  },
  {
    title: "Naturally Refined.",
    description: "Timeless linen for the modern man.",
    image: "/images/hero-linen.webp",
    color: "#B8A087",
    label: "STYLE",
  },
];

export default function Journey() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".cinematic-panel");

      // Initial state
      panels.forEach((panel, index) => {
        gsap.set(panel, {
          autoAlpha: index === 0 ? 1 : 0,
          zIndex: index + 1,
          scale: 1,
        });

        gsap.set(panel.querySelector(".cinematic-image"), {
          scale: 1,
          rotation: 0,
          opacity: 1,
        });

        gsap.set(panel.querySelector(".cinematic-content"), {
          opacity: 1,
          y: 0,
        });
      });

      gsap.set(".journey-progress-fill", {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // Single master timeline
      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },
      });

      // Initial stage hold
      timeline.to({}, { duration: 1 });

      for (let i = 1; i < panels.length; i++) {
        const previous = panels[i - 1];
        const next = panels[i];

        const previousContent = previous.querySelector(".cinematic-content");

        const nextContent = next.querySelector(".cinematic-content");

        const previousImage = previous.querySelector(".cinematic-image");

        const nextImage = next.querySelector(".cinematic-image");

        timeline
          .to(previousContent, {
            opacity: 0,
            y: -25,
            duration: 0.35,
          })

          .set(nextContent, {
            opacity: 0,
            y: 30,
          })

          .set(nextImage, {
            scale: 1.15,
          })

          .to(previousImage, {
            scale: 0.92,
            duration: 0.8,
          })

          .to(
            next,
            {
              autoAlpha: 1,
              duration: 0.8,
            },
            "<",
          )

          .to(
            nextImage,
            {
              scale: 1,
              duration: 0.8,
            },
            "<",
          )

          .set(previous, {
            autoAlpha: 0,
          })

          .to(nextContent, {
            opacity: 1,
            y: 0,
            duration: 0.5,
          })

          .to(
            {},
            {
              duration: 1,
            },
          );
      }

      // Final model hold
      timeline.to(
        {},
        {
          duration: 1.5,
        },
      );

      // Progress indicator
      const totalDuration = timeline.duration();

      timeline.to(
        ".journey-progress-fill",
        {
          scaleX: 1,
          duration: totalDuration,
          ease: "none",
        },
        0,
      );

      // Single ScrollTrigger
      ScrollTrigger.create({
        trigger: containerRef.current,
        animation: timeline,
        start: "top top",
        end: () => `+=${window.innerHeight * 8}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={containerRef} className="cinematic-journey">
      {stages.map((stage, index) => (
        <div
          key={stage.label}
          className="cinematic-panel"
          style={{
            backgroundColor: stage.color,
            visibility: index === 0 ? "visible" : "hidden",
          }}
        >
          <div className="background-typography" aria-hidden="true">
            {stage.label}
          </div>

          <div className="cinematic-image">
            <img
              src={stage.image}
              alt={stage.title}
              draggable={false}
              loading="eager"
            />
          </div>

          <div className="cinematic-content">
            <span className="cinematic-number">
              {String(index + 1).padStart(2, "0")}
              {" / "}
              {String(stages.length).padStart(2, "0")}
            </span>

            <h2>{stage.title}</h2>

            <p>{stage.description}</p>

            <span className="scroll-label">
              {index === stages.length - 1
                ? "DISCOVER THE COLLECTION ↓"
                : "SCROLL TO DISCOVER ↓"}
            </span>
          </div>
        </div>
      ))}

      <div className="journey-progress" aria-hidden="true">
        <div className="journey-progress-fill" />
      </div>
    </section>
  );
}
