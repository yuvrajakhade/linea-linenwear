import Hero from "./sections/Hero";
import LinenExperience from "./sections/LinenExperience";
import Collection from "./sections/Collection";
import "./App.css";

export default function App() {
  return (
    <>
      <header id="top" className="navbar">
        <a href="#top" className="logo">
          LINÉA
        </a>

        <nav>
          <a href="#journey">Our Story</a>
          <a href="#collection">Collection</a>
        </nav>
      </header>

      <main>
        <Hero />
        <LinenExperience />
        <Collection />
      </main>
    </>
  );
}
