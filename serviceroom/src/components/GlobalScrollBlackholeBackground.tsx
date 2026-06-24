import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 145;
const FRAME_EXTENSION = "jpg";
const MIDDLE_FRAME = Math.floor(TOTAL_FRAMES / 2);
const LAST_FRAME = TOTAL_FRAMES - 1;
const DESKTOP_FRAME_STRIDE = 2;
const MOBILE_FRAME_STRIDE = 4;
const DEBUG_BLACKHOLE =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
const CANVAS_CROP_SCALE = 1.26;
const DESKTOP_MAX_CANVAS_PIXELS = 1920 * 1080;
const MOBILE_MAX_CANVAS_PIXELS = 1280 * 720;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const lerp = (current: number, target: number, amount: number) =>
  current + (target - current) * amount;

const smoothstep = (value: number) => value * value * (3 - 2 * value);

const clampFrameValue = (value: number) => clamp(value, 0, LAST_FRAME);

const advancePingPong = (frame: number, direction: number, step: number) => {
  let nextFrame = frame + direction * step;
  let nextDirection = direction;

  while (nextFrame >= LAST_FRAME || nextFrame <= 0) {
    if (nextFrame >= LAST_FRAME) {
      nextFrame = LAST_FRAME - (nextFrame - LAST_FRAME);
      nextDirection = -1;
    }

    if (nextFrame <= 0) {
      nextFrame = -nextFrame;
      nextDirection = 1;
    }
  }

  return {
    frame: clampFrameValue(nextFrame),
    direction: nextDirection,
  };
};

const frameSrc = (index: number) =>
  `/blackhole-frames/frame_${String(index + 1).padStart(4, "0")}.${FRAME_EXTENSION}`;

const frameLoadOrder = (stride = 1) => {
  const ordered = new Set<number>([0, TOTAL_FRAMES - 1, MIDDLE_FRAME]);

  for (let offset = 1; offset <= MIDDLE_FRAME; offset++) {
    const afterMiddle = MIDDLE_FRAME + offset;
    const beforeMiddle = MIDDLE_FRAME - offset;
    if (afterMiddle < TOTAL_FRAMES && afterMiddle % stride === 0) ordered.add(afterMiddle);
    if (beforeMiddle >= 0 && beforeMiddle % stride === 0) ordered.add(beforeMiddle);
  }

  return [...ordered];
};

type CoverLayout = {
  drawWidth: number;
  drawHeight: number;
  offsetX: number;
  offsetY: number;
};

function getCoverLayout(
  image: HTMLImageElement,
  width: number,
  height: number,
): CoverLayout {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  const baseHeight = imageRatio > canvasRatio ? height : width / imageRatio;
  const baseWidth = imageRatio > canvasRatio ? height * imageRatio : width;
  const drawWidth = baseWidth * CANVAS_CROP_SCALE;
  const drawHeight = baseHeight * CANVAS_CROP_SCALE;
  const offsetX = (width - drawWidth) / 2 + width * 0.015;
  const offsetY = (height - drawHeight) / 2;

  return { drawWidth, drawHeight, offsetX, offsetY };
}

function drawCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  layout: CoverLayout,
  alpha = 1,
) {
  context.globalAlpha = alpha;
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "medium";
  context.drawImage(image, layout.offsetX, layout.offsetY, layout.drawWidth, layout.drawHeight);
  context.globalAlpha = 1;
}

export default function GlobalScrollBlackholeBackground() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>([]);
  const loadedRef = useRef<boolean[]>([]);
  const currentFrameRef = useRef(0);
  const idleFrameRef = useRef(0);
  const directionRef = useRef(1);
  const targetScrollOffsetRef = useRef(0);
  const currentScrollOffsetRef = useRef(0);
  const latestScrollYRef = useRef(0);
  const scrollMaxRef = useRef(1);
  const scrollVelocityRef = useRef(0);
  const targetScrollVelocityRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const renderedFrameRef = useRef("");
  const canvasSizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const coverLayoutRef = useRef<CoverLayout | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!wrapper || !canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const shouldAnimate = !reducedMotion;
    const frameStride = isMobile ? MOBILE_FRAME_STRIDE : DESKTOP_FRAME_STRIDE;
    const idleDurationMs = isMobile ? 24000 : 17000;
    const idleFramesPerMs = TOTAL_FRAMES / idleDurationMs;
    const minFrameIntervalMs = isMobile ? 1000 / 30 : 1000 / 45;
    let isMounted = true;
    let rafId = 0;
    let preloadTimer = 0;
    let isRendering = false;
    let hasLoggedFirstLoad = false;
    let requestNearbyFrames: (frame?: number) => void = () => {};

    if (DEBUG_BLACKHOLE) {
      console.info("[GlobalScrollBlackholeBackground] frames", {
        totalFrames: TOTAL_FRAMES,
        extension: FRAME_EXTENSION,
        firstFrameUrl: frameSrc(0),
        middleFrameUrl: frameSrc(MIDDLE_FRAME),
        mode: shouldAnimate ? "idle-scroll-hybrid" : "static",
      });
    }

    wrapper.dataset.mode = shouldAnimate ? "hybrid" : "static";
    wrapper.dataset.stride = String(frameStride);

    const refreshScrollMetrics = () => {
      scrollMaxRef.current = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      latestScrollYRef.current = window.scrollY;
    };

    const sizeCanvas = () => {
      let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25);
      let width = Math.max(1, Math.floor(window.innerWidth * dpr));
      let height = Math.max(1, Math.floor(window.innerHeight * dpr));
      const maxPixels = isMobile ? MOBILE_MAX_CANVAS_PIXELS : DESKTOP_MAX_CANVAS_PIXELS;
      const currentPixels = width * height;

      if (currentPixels > maxPixels) {
        const scale = Math.sqrt(maxPixels / currentPixels);
        dpr *= scale;
        width = Math.max(1, Math.floor(window.innerWidth * dpr));
        height = Math.max(1, Math.floor(window.innerHeight * dpr));
      }

      if (
        canvasSizeRef.current.width === width &&
        canvasSizeRef.current.height === height &&
        canvasSizeRef.current.dpr === dpr
      ) {
        refreshScrollMetrics();
        return;
      }

      canvasSizeRef.current = { width, height, dpr };
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      coverLayoutRef.current = null;
      renderedFrameRef.current = "";
      refreshScrollMetrics();
    };

    const nearestLoadedFrame = (index: number) => {
      const snapped = clamp(
        Math.round(index / frameStride) * frameStride,
        0,
        TOTAL_FRAMES - 1,
      );

      if (loadedRef.current[snapped]) return snapped;

      for (let offset = frameStride; offset < TOTAL_FRAMES; offset += frameStride) {
        const before = snapped - offset;
        const after = snapped + offset;
        if (loadedRef.current[before]) return before;
        if (loadedRef.current[after]) return after;
      }

      return -1;
    };

    const getLayout = (image: HTMLImageElement) => {
      const { width, height } = canvasSizeRef.current;
      if (!coverLayoutRef.current) {
        coverLayoutRef.current = getCoverLayout(image, width, height);
      }
      return coverLayoutRef.current;
    };

    const drawFrame = (frameValue: number) => {
      const { width, height } = canvasSizeRef.current;
      if (width <= 1 || height <= 1) return;

      const clampedFrame = clampFrameValue(frameValue);
      const lowerFrame = clamp(
        Math.floor(clampedFrame / frameStride) * frameStride,
        0,
        LAST_FRAME,
      );
      const upperFrame = clamp(lowerFrame + frameStride, 0, LAST_FRAME);
      const lowerFrameIndex = nearestLoadedFrame(lowerFrame);
      const upperFrameIndex = loadedRef.current[upperFrame] ? upperFrame : nearestLoadedFrame(upperFrame);

      if (lowerFrameIndex < 0) return;

      const lowerImage = imagesRef.current[lowerFrameIndex];
      if (!lowerImage || !lowerImage.complete) return;

      const blend = smoothstep(clamp((clampedFrame - lowerFrame) / frameStride, 0, 1));
      const upperImage =
        upperFrameIndex >= 0 && upperFrameIndex !== lowerFrameIndex
          ? imagesRef.current[upperFrameIndex]
          : null;
      const renderKey = `${lowerFrameIndex}:${upperFrameIndex}:${Math.round(blend * 1000)}:${width}:${height}`;
      if (renderKey === renderedFrameRef.current) return;

      const layout = getLayout(lowerImage);
      context.clearRect(0, 0, width, height);
      drawCover(context, lowerImage, layout, 1);

      if (upperImage?.complete && blend > 0.01) {
        drawCover(context, upperImage, layout, blend);
      }

      wrapper.dataset.frame = String(lowerFrameIndex);
      renderedFrameRef.current = renderKey;
    };

    const updateScrollOffset = () => {
      if (!shouldAnimate) {
        currentFrameRef.current = MIDDLE_FRAME;
        targetScrollOffsetRef.current = 0;
        currentScrollOffsetRef.current = 0;
        return;
      }

      targetScrollOffsetRef.current = 0;
    };

    const scheduleRender = () => {
      if (isRendering) return;
      isRendering = true;
      rafId = window.requestAnimationFrame(render);
    };

    const render = (timestamp: number) => {
      isRendering = false;

      if (!shouldAnimate) {
        currentFrameRef.current = MIDDLE_FRAME;
        drawFrame(MIDDLE_FRAME);
        return;
      }

      if (!lastFrameTimeRef.current) {
        lastFrameTimeRef.current = timestamp;
      }

      const elapsed = timestamp - lastFrameTimeRef.current;
      if (elapsed < minFrameIntervalMs) {
        scheduleRender();
        return;
      }

      lastFrameTimeRef.current = timestamp;
      const momentumStep = Math.min(
        Math.abs(scrollVelocityRef.current) * (isMobile ? 0.035 : 0.055),
        isMobile ? 0.55 : 0.9,
      );
      const nextIdleFrame = advancePingPong(
        idleFrameRef.current,
        directionRef.current,
        elapsed * idleFramesPerMs + momentumStep,
      );
      idleFrameRef.current = nextIdleFrame.frame;
      directionRef.current = nextIdleFrame.direction;
      wrapper.dataset.direction = String(directionRef.current);
      currentScrollOffsetRef.current = lerp(
        currentScrollOffsetRef.current,
        targetScrollOffsetRef.current,
        isMobile ? 0.045 : 0.065,
      );
      scrollVelocityRef.current = lerp(
        scrollVelocityRef.current,
        targetScrollVelocityRef.current,
        isMobile ? 0.08 : 0.12,
      );
      targetScrollVelocityRef.current *= isMobile ? 0.78 : 0.84;

      currentFrameRef.current = idleFrameRef.current + currentScrollOffsetRef.current;
      const frameIndex = Math.round(currentFrameRef.current);
      requestNearbyFrames(frameIndex);
      drawFrame(currentFrameRef.current);
      scheduleRender();
    };

    const handleScroll = () => {
      const nextScrollY = window.scrollY;
      const scrollDelta = nextScrollY - latestScrollYRef.current;
      latestScrollYRef.current = nextScrollY;
      targetScrollVelocityRef.current = clamp(
        targetScrollVelocityRef.current + scrollDelta * (isMobile ? 0.035 : 0.055),
        isMobile ? -12 : -20,
        isMobile ? 12 : 20,
      );
      updateScrollOffset();
      scheduleRender();
    };

    const handleResize = () => {
      sizeCanvas();
      updateScrollOffset();
      requestNearbyFrames();
      scheduleRender();
    };

    imagesRef.current = Array(TOTAL_FRAMES).fill(null);

    const loadFrame = (index: number) => {
      if (imagesRef.current[index]) return;

      const image = new Image();
      image.decoding = "async";
      image.src = frameSrc(index);
      image.onload = () => {
        if (!isMounted) return;

        loadedRef.current[index] = true;

        if (DEBUG_BLACKHOLE && index === 0 && !hasLoggedFirstLoad) {
          hasLoggedFirstLoad = true;
          console.info("[GlobalScrollBlackholeBackground] first frame loaded", {
            url: image.src,
            width: image.naturalWidth,
            height: image.naturalHeight,
          });
        }

        const activeFrame = clamp(Math.round(currentFrameRef.current), 0, LAST_FRAME);

        if (
          (!shouldAnimate && index === MIDDLE_FRAME) ||
          (shouldAnimate && (index === 0 || index === activeFrame))
        ) {
          drawFrame(index);
        }

        if (index === activeFrame) {
          scheduleRender();
        }
      };
      image.onerror = () => {
        loadedRef.current[index] = false;
        if (DEBUG_BLACKHOLE) {
          console.error("[GlobalScrollBlackholeBackground] frame failed", frameSrc(index));
        }
      };
      imagesRef.current[index] = image;
    };

    requestNearbyFrames = (frame = clamp(Math.round(currentFrameRef.current), 0, LAST_FRAME)) => {
      if (!shouldAnimate) return;

      const target = clamp(
        Math.round(frame / frameStride) * frameStride,
        0,
        LAST_FRAME,
      );

      [
        target,
        target - frameStride,
        target + frameStride,
        target - frameStride * 2,
        target + frameStride * 2,
        target - frameStride * 3,
        target + frameStride * 3,
      ]
        .filter((index) => index >= 0 && index < TOTAL_FRAMES)
        .forEach(loadFrame);
    };

    const initialFrames = shouldAnimate
      ? [
          0,
          frameStride,
          frameStride * 2,
          MIDDLE_FRAME,
          MIDDLE_FRAME + frameStride,
          MIDDLE_FRAME - frameStride,
          LAST_FRAME,
        ].filter((index) => index >= 0 && index < TOTAL_FRAMES)
      : [MIDDLE_FRAME];
    initialFrames.forEach(loadFrame);

    if (shouldAnimate) {
      const remainingFrames = frameLoadOrder(frameStride).filter(
        (index) => !initialFrames.includes(index),
      );
      let cursor = 0;

      const loadNextBatch = () => {
        if (!isMounted || cursor >= remainingFrames.length) return;

        const batchEnd = Math.min(cursor + (isMobile ? 3 : 4), remainingFrames.length);
        for (; cursor < batchEnd; cursor += 1) {
          loadFrame(remainingFrames[cursor]);
        }

        preloadTimer = window.setTimeout(loadNextBatch, isMobile ? 150 : 95);
      };

      preloadTimer = window.setTimeout(loadNextBatch, isMobile ? 220 : 140);
    }

    sizeCanvas();
    updateScrollOffset();
    requestNearbyFrames();
    scheduleRender();
    if (shouldAnimate) window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(preloadTimer);
      if (shouldAnimate) window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      imagesRef.current = [];
      loadedRef.current = [];
    };
  }, []);

  return (
    <>
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030303]"
      >
        <canvas className="h-full w-full opacity-[0.96] saturate-[1.28] contrast-[1.14] [transform:translateZ(0)]" ref={canvasRef} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.12)_45%,rgba(0,0,0,0.68)_100%)]"
      />
    </>
  );
}
