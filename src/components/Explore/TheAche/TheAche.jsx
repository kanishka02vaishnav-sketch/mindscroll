import "./TheAche.css";
import acheImage from "./ache.png";
export default function TheAche() {
  return (
   <section className="the-ache">

  <div className="ache-container">

    {/* LEFT IMAGE */}

    <div className="ache-image">

      <img
        src={acheImage}
        alt="Person seeking relief and rest"
      />

    </div>

    {/* RIGHT CONTENT */}

    <div className="ache-content">

      <span className="section-label">
        THE ACHE
      </span>
<h2>
  We seek relief
  <br />
  and rest.
</h2>

 <p>
  Some days leave us tired before they are over.

  <br /><br />

  A difficult conversation.

  <br />

  An overwhelming afternoon.

  <br />

  A quiet room that suddenly feels too loud.

  <br /><br />

  Sometimes we don't reach for technology because we want more.

  <br /><br />

  We reach because we need less.
</p>

      <div className="research-marker">
        ● Research
      </div>

    </div>

  </div>

</section>
  );
}