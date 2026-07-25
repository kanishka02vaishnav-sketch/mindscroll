import "./ExploreHero.css";
import heroImage from "../../../assets/images/explore/hero.png";

export default function ExploreHero() {
  return (
    <section className="explore-hero">
      <div className="explore-hero-container">

        {/* LEFT */}
        <div className="hero-left">

          <span className="hero-label">
            EXPLORE YOURSELF
          </span>

        <h1>
  Every digital habit
  <br />
  begins with a human moment.
</h1>

<p>
  Long before we unlock a screen,
  <br />
  there's a quiet reason behind the impulse.
  <br />
  <br />
  Curiosity. Connection. Escape.  Comfort.
  <br />
  <br />
  MindScroll helps you understand those moments
  <br />
  before they become patterns.
</p>
        <div className="hero-scroll">

  <span>Scroll to discover</span>

  <div className="scroll-arrow">
    ↓
  </div>

</div>

</div>

{/* RIGHT */}

        {/* RIGHT */}

        <div className="hero-right">

          <div className="hero-image">

            <img
              src={heroImage}
              alt="Woman sitting by the window reading in morning light"
            />

          </div>

        </div>

      </div>
    </section>
  );
}