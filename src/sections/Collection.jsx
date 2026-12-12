import { ArrowUpRight } from "lucide-react";
import "../styles/Collection.css";

export default function Collection() {
  return (
    <section id="collection" className="linen-collection">
      <div className="collection-header">
        <span>THE LINÉA COLLECTION</span>
        <h2>Wear Nature.</h2>
        <p>Effortless elegance. Crafted for everyday living.</p>
      </div>

      <div className="collection-grid">
        <article className="collection-product">
          <div className="product-image">
            <img
              src="/images/shirt.webp"
              alt="Classic linen shirt"
              loading="lazy"
            />
          </div>

          <div className="product-details">
            <div>
              <span>01 — THE ESSENTIALS</span>
              <h3>The Classic Linen Shirt</h3>
            </div>
            <ArrowUpRight size={24} />
          </div>
        </article>

        <article className="collection-product">
          <div className="product-image">
            <img
              src="/images/hero-linen.webp"
              alt="Signature linen outfit"
              loading="lazy"
            />
          </div>

          <div className="product-details">
            <div>
              <span>02 — THE SIGNATURE EDIT</span>
              <h3>The Complete Linen Look</h3>
            </div>
            <ArrowUpRight size={24} />
          </div>
        </article>
      </div>

      <footer className="collection-footer">
        <h2>LINÉA</h2>
        <p>Rooted in nature. Refined by design.</p>

        <a href="#top">BACK TO TOP ↑</a>

        <small>© {new Date().getFullYear()} LINÉA. All rights reserved.</small>
      </footer>
    </section>
  );
}
