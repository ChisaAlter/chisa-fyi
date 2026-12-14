"use client";

import { useEffect, useRef } from "react";

export function RegistrationBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const vernierRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let ptrX = vw * 0.5;
    let ptrY = vh * 0.45;
    let smoothPtrX = ptrX;
    let smoothPtrY = ptrY;
    let bgTime = 0;
    let rafId = 0;

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (vernierRef.current) {
        vernierRef.current.textContent = `REG · X ${String(
          Math.round(ptrX)
        ).padStart(4, "0")} · Y ${String(Math.round(ptrY)).padStart(
          4,
          "0"
        )} · RISO 2-INK`;
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const hit = Boolean(
        target?.closest("a, button, .holo-stage, .pass-name, .bio-token")
      );
      document.body.classList.toggle("is-hovering-ui", hit);
    };

    const draw = () => {
      ctx.clearRect(0, 0, vw, vh);
      const step = 48;
      const radius = 190;

      bgTime += 0.012;
      smoothPtrX += (ptrX - smoothPtrX) * 0.12;
      smoothPtrY += (ptrY - smoothPtrY) * 0.12;

      document.documentElement.style.setProperty(
        "--px",
        `${smoothPtrX.toFixed(1)}px`
      );
      document.documentElement.style.setProperty(
        "--py",
        `${smoothPtrY.toFixed(1)}px`
      );

      // Hairline print guide axes
      ctx.strokeStyle = "rgba(196, 35, 40, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, Math.round(smoothPtrY) + 0.5);
      ctx.lineTo(vw, Math.round(smoothPtrY) + 0.5);
      ctx.moveTo(Math.round(smoothPtrX) + 0.5, 0);
      ctx.lineTo(Math.round(smoothPtrX) + 0.5, vh);
      ctx.stroke();

      // Living registration dot & magnetic crosshair grid
      for (let y = 24; y < vh; y += step) {
        for (let x = 24; x < vw; x += step) {
          const dx = x - smoothPtrX;
          const dy = y - smoothPtrY;
          const dist = Math.hypot(dx, dy);
          const wave = Math.sin(x * 0.011 + y * 0.009 - bgTime * 1.4) * 0.5 + 0.5;

          if (dist < radius) {
            const t = 1 - dist / radius;
            const ease = t * t;
            const pull = ease * 6.5;
            const px = x - (dx / (dist || 1)) * pull;
            const py = y - (dy / (dist || 1)) * pull;
            const arm = 2.4 + ease * 3.6;
            const rot = ease * Math.PI * 0.25;

            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(rot);
            ctx.strokeStyle = `rgba(196, 35, 40, ${(0.08 + ease * 0.26).toFixed(
              3
            )})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-arm, 0);
            ctx.lineTo(arm, 0);
            ctx.moveTo(0, -arm);
            ctx.lineTo(0, arm);
            ctx.stroke();
            ctx.restore();
          } else {
            const alpha = 0.045 + wave * 0.045;
            ctx.fillStyle = `rgba(196, 35, 40, ${alpha.toFixed(3)})`;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver);

    if (reducedMotion) {
      draw();
    } else {
      const loop = () => {
        draw();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.body.classList.remove("is-hovering-ui");
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />
      <div className="paper-light" aria-hidden="true" />
      <div className="press-sweep" aria-hidden="true" />
      <div className="crop crop--tl" aria-hidden="true" />
      <div className="crop crop--tr" aria-hidden="true" />
      <div className="crop crop--bl" aria-hidden="true" />
      <div className="crop crop--br" aria-hidden="true" />
      <div ref={vernierRef} className="margin-vernier" aria-hidden="true">
        REG · X 0000 · Y 0000 · RISO 2-INK
      </div>
    </>
  );
}
