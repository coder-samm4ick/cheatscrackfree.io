import { useEffect, useState } from "react";

export default function BackgroundEffects() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const generated = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 60,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Morphing shapes */}
      <div
        className="morph-shape"
        style={{
          width: "300px",
          height: "300px",
          top: "10%",
          left: "15%",
        }}
      />
      <div
        className="morph-shape"
        style={{
          width: "200px",
          height: "200px",
          bottom: "15%",
          right: "10%",
        }}
      />
      <div
        className="morph-shape"
        style={{
          width: "150px",
          height: "150px",
          top: "40%",
          right: "25%",
        }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}