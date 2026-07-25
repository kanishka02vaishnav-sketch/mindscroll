import "./TheReturn.css";
import returnImage from "./return.png";

export default function TheReturn() {
  return (
    <section className="return-section">
      <div className="return-container">

        <div className="return-image">
          <img
            src={returnImage}
            alt="A person quietly reflecting in a journal."
          />
        </div>

        <div className="return-content">

          <div className="section-label">
            THE RETURN
          </div>

          <h2>
            The smallest pause
            <br />
            can change
            <br />
            everything.
          </h2>

          <p>
            Awareness doesn't ask
            <br />
            you to be perfect.
          </p>

          <p>
            It simply gives you
            <br />
            a chance to notice
            <br />
            before the next scroll.
          </p>

          <p>
            One honest reflection
            <br />
            becomes the beginning
            <br />
            of a different habit.
          </p>

          <a href="#" className="research-marker">
            • RESEARCH
          </a>

        </div>

      </div>
    </section>
  );
}