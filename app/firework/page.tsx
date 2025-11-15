"use client";

import { useEffect, useRef, useState } from "react";
import TypingEffect from "../components/TypingEffect";

export default function FireworkPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Mảng màu pháo hoa — đổi tại đây nếu muốn
    const fireworkColors = [
      "#ad1917",
      "#ffae00",
      "#55aaff",
      "#ba3b44",
      "#54909a",
      "#c4a07c",
    ];

    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
      color: string;
    }[] = [];

    let rockets: {
      x: number;
      y: number;
      targetY: number;
      speed: number;
      trail: { x: number; y: number }[];
    }[] = [];

    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const createRocket = () => {
      const x = rand(canvas.width * 0.15, canvas.width * 0.85);
      const y = canvas.height + 10;
      const targetY = rand(canvas.height * 0.12, canvas.height * 0.45);

      rockets.push({
        x,
        y,
        targetY,
        speed: rand(4, 7),
        trail: [],
      });
    };

    const explode = (x: number, y: number) => {
      const count = Math.floor(rand(50, 110));
      const color =
        fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = rand(1, 5);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: Math.floor(rand(40, 120)),
          size: rand(1, 3),
          color,
        });
      }
    };

    let rafId: number | null = null;

    const animate = () => {
      // vẽ lớp mờ để tạo trail
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.y -= r.speed;

        // glow cho rocket (khi rocket bay)
        ctx.save();
        ctx.shadowBlur = 18;
        ctx.shadowColor = "rgba(255,255,255,0.8)";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        ctx.restore();

        // trail
        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t];
          const alpha = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${alpha * 0.5})`;
          ctx.fill();
        }

        if (r.y <= r.targetY) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // particles (nổ)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // gravity
        p.vx *= 0.995; // drag
        p.vy *= 0.995;
        p.life--;

        // glow theo màu particle
        ctx.save();
        ctx.shadowBlur = 28;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();

        if (p.life <= 0 || p.y > canvas.height + 50) {
          particles.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    // bắt đầu
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    animate();

    createRocket();
    const launchInterval = setInterval(createRocket, 700);

    // dừng bắn sau 10s, sau 2s mount message để TypingEffect bắt đầu
    const stopTimeout = setTimeout(() => {
      clearInterval(launchInterval);

      setTimeout(() => {
        setShowMessage(true); // mount TypingEffect -> gõ chữ bắt đầu
      }, 2000);
    }, 10000);

    // cleanup
    return () => {
      clearInterval(launchInterval);
      clearTimeout(stopTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="w-screen h-screen bg-black overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0" />

      {/* Wrapper dùng opacity transition nhưng TypingEffect chỉ mount khi showMessage = true */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          maxWidth: "80%",
          pointerEvents: "none",
          opacity: showMessage ? 1 : 0,
          transition: "opacity 1.2s ease-out",
        }}
      >
        {showMessage && (
          <h1 className="text-3xl font-semibold text-center leading-relaxed text-white">
            <TypingEffect>
              Sinh nhật vui vẻ nha :DDD
            </TypingEffect>
          </h1>
        )}
      </div>
    </div>
  );
}
