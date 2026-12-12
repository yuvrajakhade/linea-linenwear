import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";

import "../styles/Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-background-title", {
          opacity: 0,
          scale: 1.1,
          duration: 1.5,
        })
        .from(
          ".hero-object",
          {
            opacity: 0,
            scale: 0.85,
            duration: 1.5,
          },
          "-=1",
        )
        .from(
          ".hero-intro-item",
          {
            opacity: 0,
            y: 35,
            duration: 0.9,
            stagger: 0.15,
          },
          "-=0.8",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="luxury-hero">
      <div className="hero-background-title" aria-hidden="true">
        LINEN
      </div>

      <div className="hero-object">
        <img src="/images/fabric.webp" alt="Natural linen fabric in flowing folds" fetchPriority="high" />
      </div>

      <div className="hero-editorial">
        <span className="hero-kicker hero-intro-item">
          THE ART OF NATURAL LIVING
        </span>

        <h1 className="hero-intro-item">
          From Nature.
          <br />
          <em>To Style.</em>
        </h1>

        <p className="hero-intro-item">
          Rooted in nature. Refined by craftsmanship. Designed for the modern
          man.
        </p>

        <a href="#journey" className="hero-explore hero-intro-item">
          Discover the Journey
          <ArrowDown size={18} />
        </a>
      </div>

      <div className="hero-edition">LINÉA — NATURAL MENSWEAR</div>

      <div className="hero-scroll-note">SCROLL TO EXPLORE</div>
    </section>
  );
}
