import "./AtmosphereGlow.css";

const variants = {
  hero: {
    color: "warm",
    position: "hero-glow",
  },
  pause: {
    color: "sage",
    position: "pause-glow",
  },
  reflection: {
    color: "mist",
    position: "reflection-glow",
  },
  understanding: {
    color: "stone",
    position: "understanding-glow",
  },
};

export default function AtmosphereGlow({ variant = "hero" }) {
  const glow = variants[variant] || variants.hero;

  return (
    <div
      className={`atmosphere-glow ${glow.color} ${glow.position}`}
      aria-hidden="true"
    />
  );
}