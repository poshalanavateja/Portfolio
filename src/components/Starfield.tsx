import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  depth: number;
  phase: number;
  opacity: number;
  color: string;
  sparkle: boolean;
};

const COLORS = ["198, 239, 213", "190, 177, 251", "217, 241, 182", "235, 243, 237"];

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let lastDraw = 0;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;

      for (const star of stars) {
        const drift =
          reducedMotion || coarsePointer ? 0 : Math.sin(time * 0.00035 + star.phase) * 2.5;
        const parallaxX =
          reducedMotion || coarsePointer ? 0 : (pointer.x - width / 2) * star.depth * 0.027;
        const parallaxY =
          reducedMotion || coarsePointer ? 0 : (pointer.y - height / 2) * star.depth * 0.027;
        let x = star.x * width + drift - parallaxX;
        let y = star.y * height + drift * 0.55 - parallaxY;

        if (!reducedMotion && !coarsePointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 210 && distance > 0) {
            const push = Math.pow(1 - distance / 210, 2) * 50 * star.depth;
            x += (dx / distance) * push;
            y += (dy / distance) * push;
          }
        }

        const twinkle =
          reducedMotion || coarsePointer ? 1 : 0.78 + Math.sin(time * 0.0012 + star.phase) * 0.22;
        context.fillStyle = `rgba(${star.color}, ${star.opacity * twinkle})`;
        if (star.sparkle) {
          context.fillRect(x - star.size / 2, y - star.size * 2, star.size, star.size * 4);
          context.fillRect(x - star.size * 2, y - star.size / 2, star.size * 4, star.size);
        } else {
          context.beginPath();
          context.arc(x, y, star.size, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(190, Math.max(55, Math.round((width * height) / 6500)));
      stars = Array.from({ length: count }, (_, index) => ({
        x: Math.random(),
        y: Math.random(),
        size: index % 10 === 0 ? 1.25 : 0.7 + Math.random() * 0.9,
        depth: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.6 + Math.random() * 0.35,
        color: COLORS[index % COLORS.length]!,
        sparkle: index % 10 === 0,
      }));
      pointer.x = pointer.targetX = width / 2;
      pointer.y = pointer.targetY = height / 2;
      draw(0);
    };

    const animate = (time: number) => {
      if (time - lastDraw >= 30) {
        draw(time);
        lastDraw = time;
      }
      frame = window.requestAnimationFrame(animate);
    };
    const movePointer = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
    };
    const resetPointer = () => {
      pointer.targetX = width / 2;
      pointer.targetY = height / 2;
    };
    const handleVisibility = () => {
      window.cancelAnimationFrame(frame);
      if (!document.hidden && !reducedMotion && !coarsePointer) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reducedMotion && !coarsePointer) {
      window.addEventListener("pointermove", movePointer, { passive: true });
      window.addEventListener("blur", resetPointer);
      document.addEventListener("visibilitychange", handleVisibility);
      frame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("blur", resetPointer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
