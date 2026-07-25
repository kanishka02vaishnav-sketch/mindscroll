import "./TheWonder.css";
import wonderImage from "./Wonder.png";

export default function TheWonder() {
  return (
    <section className="the-wonder">

      <div className="wonder-container">

        {/* LEFT CONTENT */}
        <div className="wonder-content">

          <span className="section-label">
            THE WONDER
          </span>

   <h2>
  We seek curiosity
  <br />
  and understanding.
</h2>
          <p>
            A question with no one to ask.
            <br />
            A mind reaching for something
            <br />
            bigger than the moment it's in.
            <br />
            <br />
            Wonder doesn't wait for permission.
          </p>

          <div className="research-marker">
            ● Research
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="wonder-image">

          <img
            src={wonderImage}
            alt="Person standing beneath the night sky"
          />

        </div>

      </div>

    </section>
  );
}