import { useEffect, useRef } from "react";

const lerp = (current: number, target: number, amount: number) =>
  current + (target - current) * amount;

const interactiveSelector = [
  "a",
  "button",
  "[role='button']",
  "[data-cursor-glow]",
  ".group",
].join(",");

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    if (reduceMotion.matches || !desktop.matches) {
      glow.style.setProperty("--cursor-glow-opacity", "0");
      return;
    }

    const target = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      trailX: window.innerWidth / 2,
      trailY: window.innerHeight / 2,
      opacity: 0,
      intensity: 0,
      scale: 1,
    };
    const current = { ...target };
    let rafId = 0;
    let idleTimer = 0;
    let isRendering = false;
    let isHoveringInteractive = false;

    const isSettled = () =>
      Math.abs(current.x - target.x) < 0.08 &&
      Math.abs(current.y - target.y) < 0.08 &&
      Math.abs(current.trailX - target.trailX) < 0.08 &&
      Math.abs(current.trailY - target.trailY) < 0.08 &&
      Math.abs(current.opacity - target.opacity) < 0.004 &&
      Math.abs(current.intensity - target.intensity) < 0.004 &&
      Math.abs(current.scale - target.scale) < 0.004;

    const scheduleRender = () => {
      if (isRendering) return;
      isRendering = true;
      rafId = window.requestAnimationFrame(render);
    };

    const render = () => {
      isRendering = false;
      current.x = lerp(current.x, target.x, 0.13);
      current.y = lerp(current.y, target.y, 0.13);
      current.trailX = lerp(current.trailX, target.trailX, 0.055);
      current.trailY = lerp(current.trailY, target.trailY, 0.055);
      current.opacity = lerp(current.opacity, target.opacity, 0.08);
      current.intensity = lerp(current.intensity, target.intensity, 0.1);
      current.scale = lerp(current.scale, target.scale, 0.08);

      glow.style.setProperty("--cursor-glow-x", `${current.x}px`);
      glow.style.setProperty("--cursor-glow-y", `${current.y}px`);
      glow.style.setProperty("--cursor-glow-trail-x", `${current.trailX}px`);
      glow.style.setProperty("--cursor-glow-trail-y", `${current.trailY}px`);
      glow.style.setProperty("--cursor-glow-opacity", current.opacity.toFixed(3));
      glow.style.setProperty("--cursor-glow-intensity", current.intensity.toFixed(3));
      glow.style.setProperty("--cursor-glow-scale", current.scale.toFixed(3));

      if (!isSettled()) scheduleRender();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      target.x = event.clientX;
      target.y = event.clientY;
      target.trailX = event.clientX;
      target.trailY = event.clientY;
      target.opacity = isHoveringInteractive ? 0.58 : 0.5;
      target.intensity = isHoveringInteractive ? 0.72 : 0.5;
      target.scale = isHoveringInteractive ? 1.26 : 1.12;

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        target.opacity = isHoveringInteractive ? 0.38 : 0.28;
        target.intensity = isHoveringInteractive ? 0.5 : 0.34;
        target.scale = isHoveringInteractive ? 1.16 : 1.02;
        scheduleRender();
      }, 900);

      scheduleRender();
    };

    const handlePointerOver = (event: PointerEvent) => {
      if ((event.target as Element | null)?.closest(interactiveSelector)) {
        isHoveringInteractive = true;
        target.opacity = 0.58;
        target.intensity = 0.72;
        target.scale = 1.26;
        scheduleRender();
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      const nextTarget = event.relatedTarget as Element | null;
      if (!nextTarget?.closest(interactiveSelector)) {
        isHoveringInteractive = false;
        target.opacity = 0.34;
        target.intensity = 0.42;
        target.scale = 1.08;
        scheduleRender();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    scheduleRender();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.clearTimeout(idleTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed inset-0 z-[60] hidden overflow-hidden md:block"
    >
      <div className="cursor-glow__ambient" />
      <div className="cursor-glow__main" />
      <div className="cursor-glow__center" />
    </div>
  );
}
