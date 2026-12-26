import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar({
  onExplore,
  onGetStarted,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">

        {/* OLD MINDscroll LOGO — KEEP THIS */}
        <div className="navbar-brand">
          MindScroll
        </div>

        {/* NAVIGATION */}
        <nav className="navbar-links">
          <button
            className="nav-link-btn"
            onClick={onExplore}
          >
            Explore
          </button>

          <button
            className="nav-link-btn"
            onClick={onGetStarted}
          >
            Product
          </button>

          <button
            className="nav-link-btn"
            onClick={() => {
              const researchSection =
                document.getElementById("research");

              if (researchSection) {
                researchSection.scrollIntoView({
                  behavior: "smooth",
                });
              }
            }}
          >
            Research
          </button>
        </nav>

        {/* RIGHT CTA */}
        <div className="nav-actions">
          <button
            className="get-started-btn"
            onClick={onGetStarted}
          >
            Start reflecting
          </button>
        </div>

      </div>
    </header>
  );
}