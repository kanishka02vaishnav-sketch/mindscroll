import "./Hero.css";
import HeroBrowser from "../HeroBrowser/HeroBrowser";
import { motion } from "framer-motion";
import {
  FlaskConical,
  LockKeyhole,
  Leaf,
} from "lucide-react";

export default function Hero({ onGetStarted }) {
  return (
    <section className="hero-section">
      {/* Decorative editorial rings */}
      <div className="hero-rings">
        <div className="ring ring-1" />
        <div className="ring ring-2" />
      </div>

      <div className="section-container hero-container">
        {/* LEFT SIDE */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-eyebrow">
            Private reflection for mindful technology use
          </div>

          <h1 className="hero-title">
            Every scroll tells a <em>story</em>.
          </h1>

          <p className="hero-description">
            MindScroll helps you understand why you reach for technology
            through private reflection and research-backed insights, so you
            can build a healthier relationship with your digital habits.
          </p>

        <div className="hero-chips">
  <span>
    <FlaskConical size={15} strokeWidth={1.8} />
    Research-informed insights
  </span>

  <span>
    <LockKeyhole size={15} strokeWidth={1.8} />
    Your reflections stay private
  </span>

  <span>
    <Leaf size={15} strokeWidth={1.8} />
    Built for mindful technology use
  </span>
</div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onGetStarted}>
              Start reflecting
            </button>

            <div className="hero-note">
              Private by design. Thoughtful updates only.
            </div>
          </div>

          <div className="hero-divider" />

          <p className="hero-kicker">
            Every habit begins with a moment.
          </p>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <HeroBrowser />
        </motion.div>
      </div>
    </section>
  );
}