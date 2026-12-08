"use client";

import { useEffect, useRef, useState } from "react";

type Particle = { x: number; y: number; age: number; size: number; speed: number; color: string };

const staticStars = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 11) % 97}%`,
  top: `${(index * 53 + 7) % 93}%`,
  opacity: 0.22 + (index % 4) * 0.11,
}));

export const CosmicField = ({ paused }: { paused: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    const horizon = document.querySelector<HTMLElement>(".black-hole-horizon");
    if (!canvas || !context || !horizon) return;
    setActive(true);

    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = 0;
    const colors = ["#e2b3ee", "#f4e5f8", "#a99ac3", "#c778dd"];
    const spawn = (initial = false): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      age: initial ? Math.random() * 3 : 0,
      size: 0.7 + Math.random() * 1.25,
      speed: 0.75 + Math.random() * 0.7,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      const changed = canvas.width !== pixelWidth || canvas.height !== pixelHeight;
      if (changed) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (changed || particlesRef.current.length === 0) particlesRef.current = Array.from({ length: width < 600 ? 29 : 48 }, () => spawn(true));
    };
    const draw = (now: number) => {
      if (previous && now - previous < 32) { frame = window.requestAnimationFrame(draw); return; }
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      context.clearRect(0, 0, width, height);
      const rect = horizon.getBoundingClientRect();
      const targetX = rect.left + rect.width / 2;
      const targetY = rect.top + rect.height / 2;
      const eventRadius = rect.width * 0.46;

      particlesRef.current.forEach((particle, index) => {
        const dx = targetX - particle.x;
        const dy = targetY - particle.y;
        const distance = Math.hypot(dx, dy);
        const pull = (0.022 + 0.09 / (1 + distance / 170)) * particle.speed;
        particle.x += dx * pull * dt;
        particle.y += dy * pull * dt;
        particle.age += dt;
        if (distance < eventRadius * 0.78 || particle.x < -20 || particle.x > width + 20 || particle.y < -20 || particle.y > height + 20) {
          particlesRef.current[index] = spawn();
          return;
        }
        const fadeIn = Math.min(1, particle.age / 2.5);
        const fadeAtHorizon = Math.min(1, Math.max(0, (distance - eventRadius * 0.78) / (eventRadius * 0.9)));
        context.globalAlpha = fadeIn * fadeAtHorizon * 0.8;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = window.requestAnimationFrame(draw);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [paused, reduced]);

  return (
    <div className={`cosmic-field${active ? " is-active" : ""}`} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="cosmic-static-stars">
        {staticStars.map((star, index) => <span key={index} style={star} />)}
      </div>
    </div>
  );
};
