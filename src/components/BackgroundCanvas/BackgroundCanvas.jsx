import "./BackgroundCanvas.css";

export default function BackgroundCanvas() {
  return (
    <div className="background-canvas" aria-hidden="true">

      <div className="canvas-glow canvas-warm"></div>

      <div className="canvas-glow canvas-sage"></div>

      <div className="canvas-glow canvas-mist"></div>

      <div className="canvas-glow canvas-stone"></div>

      <div className="canvas-noise"></div>

    </div>
  );
}