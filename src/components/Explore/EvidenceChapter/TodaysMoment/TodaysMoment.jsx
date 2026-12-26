import { useState } from "react";
import "./TodaysMoment.css";
import { todaysMoments } from "./todaysMomentData";

function getTodaysMoment() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const index = dayOfYear % todaysMoments.length;
  return todaysMoments[index];
}

export default function TodaysMoment() {
  const [expanded, setExpanded] = useState(false);
const moment = todaysMoments();

  const dateLabel = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  return (
    <section className="todays-moment">
      <div className="moment-header">
        <span className="moment-label">
          A MOMENT YOU MAY RECOGNISE · {dateLabel.toUpperCase()}
        </span>

       <h1 className="moment-title">{moment.title}</h1>

        <p className="moment-scene">{moment.scene}</p>

        <p className="moment-recognition">{moment.recognition}</p>
        <div className="moment-divider" />
      </div>

      <div className="moment-image-wrap">
        <img
          src={moment.image}
          alt={moment.title}
          className="moment-image"
        />
      </div>

      <div className="moment-actions">
        <span className="research-badge">Research-backed</span>

        <button
          className="read-evidence-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide evidence" : "Read the evidence"}
        </button>
      </div>

      {expanded && (
  <div className="evidence-panel">
    <div className="evidence-section">
      <h3 className="evidence-title">What researchers found</h3>
      <p>{moment.evidence.researchersFound}</p>
    </div>

    <div className="evidence-section">
      <h3 className="evidence-title">What this means</h3>
      <p>{moment.evidence.whatThisMeans}</p>
    </div>

    <div className="evidence-section">
      <p className="citation-label">Citation</p>
      <p className="citation-text">
        {moment.evidence.citation}
      </p>
    </div>

    <div className="disclaimer-box">
      <p className="disclaimer-text">
        Summary written by MindScroll based on the published research.
        For the full methodology and limitations, see the original paper.
      </p>
    </div>
  </div>
)}
    </section>
  );
}