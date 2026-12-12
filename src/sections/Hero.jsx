import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import "../styles/Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  return (
    <section ref={heroRef} className="luxury-hero">
      <div className="hero-background-title" aria-hidden="true">
        LINEN
      </div>

      <div className="hero-object">
        <img
          src="/images/fabric.webp"
          alt="Natural linen fabric in flowing folds"
          fetchPriority="high"
          loading="eager"
        />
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
