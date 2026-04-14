"use client";

import { useEffect, useRef } from "react";

interface PrismProps {
  className?: string;
}

export default function Prism({ className = "" }: PrismProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const columns = 12;
    const rows = 8;

    const animate = () => {
      const time = Date.now() * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cellWidth = canvas.width / columns;
      const cellHeight = canvas.height / rows;

      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * cellWidth;
          const y = j * cellHeight;

          // Create wave effect
          const wave = Math.sin(time + i * 0.3 + j * 0.2) * 0.5 + 0.5;
          const wave2 = Math.cos(time * 0.7 + i * 0.2 - j * 0.3) * 0.5 + 0.5;

          // Golden gradient colors
          const hue = 35 + wave * 15; // Gold to amber range
          const saturation = 70 + wave2 * 30;
          const lightness = 20 + wave * 25 + wave2 * 15;
          const alpha = 0.15 + wave * 0.2;

          ctx.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;

          // Draw prismatic triangles
          ctx.beginPath();
          if ((i + j) % 2 === 0) {
            ctx.moveTo(x, y);
            ctx.lineTo(x + cellWidth, y);
            ctx.lineTo(x + cellWidth / 2, y + cellHeight);
          } else {
            ctx.moveTo(x + cellWidth / 2, y);
            ctx.lineTo(x + cellWidth, y + cellHeight);
            ctx.lineTo(x, y + cellHeight);
          }
          ctx.closePath();
          ctx.fill();

          // Add subtle border glow
          ctx.strokeStyle = `hsla(${hue}, ${saturation}%, ${lightness + 20}%, ${alpha * 0.5})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Add golden light beams
      for (let i = 0; i < 5; i++) {
        const beamX =
          (canvas.width / 5) * i + Math.sin(time + i) * 50;
        const gradient = ctx.createLinearGradient(
          beamX,
          0,
          beamX + 80,
          canvas.height
        );
        gradient.addColorStop(0, "hsla(45, 90%, 60%, 0)");
        gradient.addColorStop(0.3, `hsla(40, 85%, 55%, ${0.05 + Math.sin(time + i) * 0.03})`);
        gradient.addColorStop(0.7, `hsla(35, 80%, 50%, ${0.08 + Math.cos(time + i) * 0.04})`);
        gradient.addColorStop(1, "hsla(30, 90%, 45%, 0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(beamX, 0, 80, canvas.height);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ pointerEvents: "none" }}
    />
  );
}
