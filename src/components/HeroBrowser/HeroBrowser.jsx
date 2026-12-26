import "./HeroBrowser.css";
import { User } from "lucide-react";

export default function HeroBrowser() {
   const today = new Date();

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return (
    <div className="browser-shell">
      {/* Browser toolbar */}
      <div className="browser-toolbar">
        <div className="toolbar-dots">
          <span />
          <span />
          <span />
        </div>

        <div className="toolbar-url">
          mindscroll.app/dashboard
        </div>

        <div className="preview-tag">
          PREVIEW
        </div>
      </div>

      {/* Dashboard */}
      <div className="browser-content">
        <div className="dashboard-top">
          <div>
            <div className="dashboard-label">
              Dashboard
            </div>

            <h3>
              MindScroll
            </h3>

            <div className="welcome-block">
              <h2>
                Good evening <span>👋</span>
              </h2>

            <p className="dashboard-date">
            {formattedDate}
             </p>
            </div>
          </div>

          <div className="profile-circle">
            <User size={18} />
          </div>
        </div>

        {/* Habit score */}
        <div className="habit-card">
          <div className="habit-ring">
            <div className="habit-ring-inner">
              <div>Day 1</div>
              <span>of 7</span>
            </div>
          </div>

          <div className="habit-copy">
            <h4>Habit Score</h4>

            <p>
              Unlocks after your first 7 reflections
            </p>
          </div>
        </div>

        <div className="section-divider" />

        {/* This week */}
        <div className="week-header">
          <span>This week</span>
          <span>Day 1 of 7</span>
        </div>

        <div className="week-grid">
          <div className="day-box active">M</div>
          <div className="day-box">T</div>
          <div className="day-box">W</div>
          <div className="day-box">T</div>
          <div className="day-box">F</div>
          <div className="day-box">S</div>
          <div className="day-box">S</div>
        </div>

        <div className="section-divider" />

       {/* Reflection example */}
<div className="reflection-example">
  <blockquote>
    “You reached for your phone
    mid-conversation — what were you
    hoping to find?”
  </blockquote>

          <div className="insight-panel">
            🌱 Once you've saved a few of
            these, MindScroll starts noticing
            the moments that repeat.
          </div>

          <div className="reflection-status">
            ✓ Reflection saved
          </div>
        </div>

        {/* Another example */}
        <div className="reflection-example secondary">
         <blockquote>
  “You reached for your phone
  mid-conversation — what were you
  hoping to find?”
</blockquote>
        </div>

        {/* Bottom stats */}

        {/* Bottom stats */}
    <div className="dashboard-grid">
      <div className="stat-card">
        <span>Mood</span>
        <strong><span className="symbol">◐</span> Calm</strong>
      </div>

      <div className="stat-card">
        <span>Attention</span>
        <strong><span className="symbol">↗</span> Improving</strong>
      </div>

      <div className="stat-card streak">
        <span>Reflection streak</span>
        <strong><span className="symbol">✦</span> Day 1</strong>
      </div>
    </div>

  </div>
</div>
  );
}