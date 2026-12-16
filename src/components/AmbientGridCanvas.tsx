"use client";

import { useEffect, useRef } from "react";

interface NodeDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

/**
 * Lightweight animated engineering node field for the Hero background.
 * Honors prefers-reduced-motion by rendering a single static frame.
 */
export function AmbientGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let width = 0;
    let height = 0;
    const nodes: NodeDot[] = [];

    function init() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.length = 0;
      const count = Math.min(28, Math.max(14, Math.floor(width / 45)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: i % 5 === 0 ? 2.2 : 1.5,
          accent: i % 6 === 0,
        });
      }
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduceMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const isLight =
              document.documentElement.getAttribute("data-theme") === "light";
            const alpha = (1 - dist / 135) * (isLight ? 0.14 : 0.19);
            ctx.strokeStyle = isLight
              ? `rgba(4, 120, 87, ${alpha.toFixed(3)})`
              : `rgba(16, 185, 129, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const isLight =
          document.documentElement.getAttribute("data-theme") === "light";
        ctx.fillStyle = a.accent
          ? isLight
            ? "rgba(14, 116, 144, 0.55)"
            : "rgba(34, 211, 238, 0.65)"
          : isLight
            ? "rgba(4, 120, 87, 0.5)"
            : "rgba(16, 185, 129, 0.6)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    }

    init();
    drawFrame();
    window.addEventListener("resize", init);
    return () => {
      window.removeEventListener("resize", init);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
