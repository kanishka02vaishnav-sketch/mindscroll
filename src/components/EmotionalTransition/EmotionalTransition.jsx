import { motion } from "framer-motion";
import "./EmotionalTransition.css";

export default function EmotionalTransition() {
  return (
    <motion.section
      className="emotion"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
    <div className="emotion-glow"></div>

      <div className="emotion-rings">
        <div className="emotion-ring emotion-ring-1"></div>
        <div className="emotion-ring emotion-ring-2"></div>
      </div>

      <div className="emotion-container">

        {/* EYEBROW */}
        <motion.span
          className="emotion-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.45,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="emotion-dot"></span>
          A QUIET MOMENT
        </motion.span>


        {/* MAIN QUESTION */}
        <motion.h2
          className="emotion-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Have you ever picked up your
          <br />
          phone...
        </motion.h2>


        {/* QUESTION */}
        <motion.p
          className="emotion-question"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          ...and forgotten why?
        </motion.p>


        {/* ORB */}
        <motion.div
          className="emotion-orb"
          initial={{
            opacity: 0,
            scale: 0.88,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            opacity: {
              duration: 0.7,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            },

            scale: {
              duration: 0.7,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            },

            y: {
              delay: 1.2,
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          style={{ willChange: "transform" }}
        >
          <div className="orb-ring"></div>
          <div className="orb-ring"></div>
          <div className="orb-ring"></div>

          <motion.div
            className="orb-core"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

      </div>
    </motion.section>
  );
}