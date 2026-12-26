import "./WhyDifferent.css";

export default function WhyDifferent() {
  return (
    <section className="why-different">
      <div className="why-rings">
        <div className="why-ring why-ring-1"></div>
        <div className="why-ring why-ring-2"></div>
      </div>

      <div className="why-container">
        <div className="why-eyebrow">
          <span className="dot"></span>
          WHY WE’RE DIFFERENT
        </div>

     <h2 className="why-heading">
  MindScroll is built around one real sequence: notice<br />
  the moment, reflect on it honestly, let insight surface,<br />
  then grow — in that order, every time.
</h2>

<div className="why-steps">
  <div className="why-step">
    <span className="why-step-number">1.</span>
    <span className="why-step-text">Notice the moment.</span>
  </div>

  <div className="why-step">
    <span className="why-step-number">2.</span>
    <span className="why-step-text">Reflect, honestly.</span>
  </div>

  <div className="why-step">
    <span className="why-step-number">3.</span>
    <span className="why-step-text">Let insight surface.</span>
  </div>

  <div className="why-step">
    <span className="why-step-number">4.</span>
    <span className="why-step-text">Grow, gently.</span>
  </div>
</div>
      </div>
    </section>
  );
}