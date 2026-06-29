@import "tailwindcss";

:root {
  --bg-primary: #000000;
  --bg-card: #010101;
  --bg-elevated: #0b0b0b;
  --bg-input: #111111;
  --border-subtle: #1a1a1a;
  --border-gradient-from: #37554316;
  --border-gradient-to: #375543;
  --accent: #477f0b;
  --accent-bright: #69b715;
  --accent-hover: #528f12;
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --text-muted: #555555;
  --danger: #e06c75;
  --warning: #e5c07b;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100dvh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-primary);
}

::-webkit-scrollbar-thumb {
  background: #222;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #333;
}

.gradient-text {
  background: linear-gradient(90deg, #fff, #e0efd0);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.border-gradient {
  position: relative;
  z-index: 1;
}

.border-gradient::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 15px;
  padding: 2px;
  background: linear-gradient(var(--border-gradient-from), var(--border-gradient-to));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: -1;
}

.border-gradient-thin::before {
  padding: 1px;
}

.glow {
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

.glow::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--accent);
  border-radius: 600px;
  filter: blur(180px);
  opacity: 0.22;
}

.grid-bg {
  position: relative;
}

.grid-bg::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 64px 64px;
  pointer-events: none;
  z-index: 0;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--accent);
  color: #fff;
  border-radius: 10px;
  padding: 0.75rem 1.25rem;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
  box-shadow: 0 0 20px rgba(71, 127, 11, 0.25);
}

.btn-primary:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--bg-elevated);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 0.75rem 1.25rem;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-secondary:hover {
  background: #151515;
  color: #fff;
}

.input-field {
  width: 100%;
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 0.875rem 1rem;
  color: #fff;
  font-size: 0.875rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}

.input-field::placeholder {
  color: var(--text-muted);
}

.input-field:focus {
  border-color: var(--border-gradient-to);
  box-shadow: 0 0 0 1px rgba(55, 85, 67, 0.3);
}

.input-field.error {
  background: #120b0c;
  border-color: var(--danger);
  box-shadow: 0 0 0 1px rgba(224, 108, 117, 0.15);
}

.card-base {
  background: var(--bg-card);
  border-radius: 15px;
  position: relative;
  z-index: 1;
}

.section-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.22; }
  50% { opacity: 0.35; }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-pulse-glow {
  animation: pulse-glow 4s ease-in-out infinite;
}

.nav-link {
  position: relative;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.active {
  color: #fff;
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-bright);
  transition: width 0.2s ease;
  border-radius: 2px;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  font-family: var(--font-mono);
}

.badge-green {
  background: rgba(71, 127, 11, 0.15);
  color: var(--accent-bright);
  border: 1px solid rgba(71, 127, 11, 0.25);
}

.badge-amber {
  background: rgba(229, 192, 123, 0.12);
  color: var(--warning);
  border: 1px solid rgba(229, 192, 123, 0.2);
}

.badge-red {
  background: rgba(224, 108, 117, 0.12);
  color: var(--danger);
  border: 1px solid rgba(224, 108, 117, 0.2);
}

/* 3D Card Effects */
.card-3d {
  perspective: 1000px;
}

.card-3d-inner {
  transition: transform 0.5s ease;
  transform-style: preserve-3d;
}

.card-3d:hover .card-3d-inner {
  transform: rotateX(5deg) rotateY(5deg);
}

/* Mouse Parallax Effect */
.parallax-container {
  position: relative;
}

.parallax-element {
  transition: transform 0.3s ease-out;
}

/* Enhanced Glow Effects */
.glow-enhanced {
  position: absolute;
  pointer-events: none;
  z-index: 0;
  filter: blur(var(--blur, 120px));
  opacity: 0.15;
  background: radial-gradient(circle at center, var(--accent), transparent 70%);
}

/* Animated Border */
.border-animate {
  position: relative;
  overflow: hidden;
}

.border-animate::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, var(--accent-bright), transparent);
  transition: left 0.5s;
}

.border-animate:hover::before {
  left: 100%;
}

/* Shimmer Effect */
.shimmer {
  position: relative;
  overflow: hidden;
}

.shimmer::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transition: left 0.5s;
}

.shimmer:hover::before {
  left: 100%;
}

/* Floating Particles */
.particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
}

.particle {
  position: absolute;
  background: var(--accent);
  border-radius: 50%;
  opacity: 0.3;
  animation: float-particle 15s infinite linear;
}

@keyframes float-particle {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.5;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    transform: translateY(-100vh) translateX(20px) rotate(360deg);
    opacity: 0;
  }
}

/* Morphing Shapes */
.morph-shape {
  position: absolute;
  border-radius: 40% 60% 70% 30% / 30% 30% 70% 70%;
  animation: morph 8s ease-in-out infinite;
  background: linear-gradient(45deg, var(--accent), var(--accent-bright));
  opacity: 0.1;
}

.morph-shape:nth-child(2) {
  animation-delay: -2s;
  border-radius: 60% 40% 30% 70% / 70% 30% 40% 60%;
}

.morph-shape:nth-child(3) {
  animation-delay: -4s;
  border-radius: 40% 60% 70% 30% / 30% 30% 70% 70%;
}

@keyframes morph {
  0%, 100% {
    border-radius: 40% 60% 70% 30% / 30% 30% 70% 70%;
    transform: translate(0, 0) scale(1);
  }
  25% {
    border-radius: 70% 30% 40% 60% / 70% 70% 30% 30%;
    transform: translate(10px, 10px) scale(1.05);
  }
  50% {
    border-radius: 30% 70% 60% 40% / 60% 40% 70% 30%;
    transform: translate(-10px, 20px) scale(1);
  }
  75% {
    border-radius: 60% 40% 30% 70% / 30% 70% 40% 60%;
    transform: translate(20px, -10px) scale(0.95);
  }
}

/* Text Reveal */
.text-reveal {
  position: relative;
  overflow: hidden;
}

.text-reveal::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-primary);
  transform: translateX(0);
  transition: transform 0.6s ease;
}

.text-reveal.revealed::after {
  transform: translateX(-100%);
}

/* Scale In Animation */
.scale-in {
  opacity: 0;
  transform: scale(0.9);
  animation: scaleIn 0.5s ease forwards;
}

@keyframes scaleIn {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Fade Slide */
.fade-slide {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeSlide 0.6s ease forwards;
}

@keyframes fadeSlide {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Gradient Overlay */
.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(71, 127, 11, 0.1), transparent 60%);
  pointer-events: none;
}

/* Neon Glow */
.neon-glow {
  box-shadow: 0 0 10px var(--accent), 0 0 20px var(--accent), 0 0 30px var(--accent-bright);
}

/* Pulse Ring */
.pulse-ring {
  position: absolute;
  border: 1px solid var(--accent);
  border-radius: 50%;
  animation: pulse-ring 2s infinite;
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.5);
    opacity: 0.8;
  }
  to {
    transform: scale(2);
    opacity: 0;
  }
}

/* Interactive Cursor Effect */
.cursor-trail {
  position: fixed;
  width: 40px;
  height: 40px;
  border: 1px solid var(--accent);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  opacity: 0.3;
  transition: transform 0.1s ease;
}

/* Card Hover Lift */
.card-hover {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.card-hover:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

/* Shimmer Button */
.btn-shimmer {
  position: relative;
  overflow: hidden;
}

.btn-shimmer::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transition: left 0.5s;
}

.btn-shimmer:hover::before {
  left: 100%;
}

/* Gradient Title */
.title-gradient {
  background: linear-gradient(90deg, var(--accent), var(--accent-bright));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% auto;
  animation: title-shine 3s ease-in-out infinite;
}

@keyframes title-shine {
  0%, 100% {
    background-position: 0 center;
  }
  50% {
    background-position: 100% center;
  }
}

/* Content Reveal */
.reveal-container {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.reveal-container.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* Staggered reveal */
.reveal-staggered {
  transition-delay: calc(var(--delay) * 0.1s);
}
