import "./TheReach.css";
import reachImage from "../reach.png";

export default function TheReach() {
  return (
    <section className="the-reach">

      <div className="reach-container">

        {/* LEFT IMAGE */}
        <div className="reach-image">
          <img
            src={reachImage}
            alt="Two friends talking outdoors"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="reach-content">

          <span className="section-label">
            THE REACH
          </span>

          <h2>
            Before we reach for a screen,
            <br />
            we reach for something human.
          </h2>

          <p>
            A conversation left mid-sentence.
            <br />
            A glance that goes unanswered.
            <br />
            <br />
            Long before it's a scroll,
            <br />
            it's a small ache to be seen.
          </p>

          <div className="research-marker">
            ● Research
          </div>

        </div>

      </div>

    </section>
  );
}