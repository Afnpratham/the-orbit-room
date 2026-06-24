import { useEffect, useRef } from "react";

const lerp = (current: number, target: number, amount: number) =>
  current + (target - current) * amount;

export default function LiquidCursorBackground() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      root.style.setProperty("--liquid-opacity", "0.28");
      root.style.setProperty("--mouse-x", "50vw");
      root.style.setProperty("--mouse-y", "40vh");
      root.style.setProperty("--mouse-trail-x", "50vw");
      root.style.setProperty("--mouse-trail-y", "40vh");
      root.style.setProperty("--mouse-deep-x", "50vw");
      root.style.setProperty("--mouse-deep-y", "40vh");
      return;
    }

    const target = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      opacity: 0,
      scale: 1,
    };
    const current = {
      x: target.x,
      y: target.y,
      trailX: target.x,
      trailY: target.y,
      deepX: target.x,
      deepY: target.y,
      opacity: 0,
      scale: 1,
    };
    let rafId = 0;
    let idleTimer = 0;
    let previousX = target.x;
    let previousY = target.y;

    const render = () => {
      current.x = lerp(current.x, target.x, 0.11);
      current.y = lerp(current.y, target.y, 0.11);
      current.trailX = lerp(current.trailX, target.x, 0.055);
      current.trailY = lerp(current.trailY, target.y, 0.055);
      current.deepX = lerp(current.deepX, target.x, 0.024);
      current.deepY = lerp(current.deepY, target.y, 0.024);
      current.opacity = lerp(current.opacity, target.opacity, 0.095);
      current.scale = lerp(current.scale, target.scale, 0.09);

      root.style.setProperty("--mouse-x", `${current.x}px`);
      root.style.setProperty("--mouse-y", `${current.y}px`);
      root.style.setProperty("--mouse-trail-x", `${current.trailX}px`);
      root.style.setProperty("--mouse-trail-y", `${current.trailY}px`);
      root.style.setProperty("--mouse-deep-x", `${current.deepX}px`);
      root.style.setProperty("--mouse-deep-y", `${current.deepY}px`);
      root.style.setProperty("--liquid-opacity", current.opacity.toFixed(3));
      root.style.setProperty("--liquid-scale", current.scale.toFixed(3));

      rafId = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const velocity = Math.hypot(event.clientX - previousX, event.clientY - previousY);
      previousX = event.clientX;
      previousY = event.clientY;

      target.x = event.clientX;
      target.y = event.clientY;
      target.opacity = 1;
      target.scale = Math.min(1.28, 1.04 + velocity / 520);

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        target.opacity = 0.36;
        target.scale = 1;
      }, 980);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.clearTimeout(idleTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="liquid-cursor-bg pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-100"
    >
      <svg className="absolute h-0 w-0">
        <filter id="liquid-distortion">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="8"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="liquid-cursor-bg__wash" />
      <div className="liquid-cursor-bg__glow" />
      <div className="liquid-cursor-bg__trail" />
      <div className="liquid-cursor-bg__deep" />
      <div className="liquid-cursor-bg__ripple liquid-cursor-bg__ripple--one" />
      <div className="liquid-cursor-bg__ripple liquid-cursor-bg__ripple--two" />
      <div className="liquid-cursor-bg__sheen" />
      <div className="liquid-cursor-bg__glass" />
    </div>
  );
}
