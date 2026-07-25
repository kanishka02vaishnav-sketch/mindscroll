import "./TheSlip.css";
import slipImage from "./slip.png";

export default function TheSlip() {
  return (
    <section className="slip-section">
      <div className="slip-container">

        <div className="slip-content">
          <div className="section-label">THE SLIP</div>
<h2>
  Somewhere in repetition,
  <br />
  reaching stops
  <br />
  being a choice.
</h2>

  <p>
  The hand moves before
  <br />
  the thought does.
</p>
<p>
  What began as a feeling
  <br />
  becomes a reflex—
  <br />
  quiet, automatic,
  <br />
  easy to miss.
</p>

          <a href="#" className="research-marker">
            • ● Research
          </a>
        </div>

        <div className="slip-image">
          <img src={slipImage} alt="Automatic phone habit" />
        </div>

      </div>
    </section>
  );
}