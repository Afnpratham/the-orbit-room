import { type PointerEvent, type TouchEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { services } from "../data/content";

type Service = (typeof services)[number];

const slideEase = [0.22, 1, 0.36, 1] as const;
const lerp = (current: number, target: number, amount: number) =>
  current + (target - current) * amount;

const designImages = [
  "/services/creative-design/creative-design-sample-1.jpg",
  "/services/creative-design/creative-design-sample-2.jpg",
  "/services/creative-design/creative-design-sample-3.jpg",
  "/services/creative-design/creative-design-sample-4.jpg",
];

/** Muted, looping preview. Only the active tab's visual is mounted (the parent
 *  uses AnimatePresence mode="wait"), so just one video ever plays at a time. */
function ServiceVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.play().catch(() => {});
    return () => video.pause();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      autoPlay
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function DesignVisual() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden rounded-[44px] border border-white/[0.07] bg-[linear-gradient(145deg,rgba(8,8,9,0.98),rgba(22,23,26,0.96),rgba(5,5,6,0.99))] shadow-[inset_0_0_64px_rgba(255,255,255,0.035)]">
      <div className="grid h-full grid-cols-2 gap-3 p-3">
        {designImages.map((src, i) => (
          <motion.div
            key={src}
            className="overflow-hidden rounded-[24px] border border-white/12 shadow-[0_22px_60px_rgba(0,0,0,0.46)]"
            animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
            transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={src}
              alt="Creative design work sample"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function VideoVisual() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden rounded-[44px] border border-white/[0.07] bg-[linear-gradient(145deg,rgba(5,5,6,0.99),rgba(18,19,22,0.97),rgba(5,5,6,0.99))] shadow-[inset_0_0_70px_rgba(255,255,255,0.035)]">
      <ServiceVideo
        src="/services/video-editing/video-editing-preview.mp4"
        poster="/services/thumbnails/video-editing-poster.jpg"
      />
    </div>
  );
}

function WebsiteVisual() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden rounded-[44px] border border-white/[0.07] bg-[linear-gradient(145deg,rgba(5,5,6,0.99),rgba(20,21,24,0.96),rgba(4,4,5,0.99))] shadow-[inset_0_0_70px_rgba(255,255,255,0.035)]">
      <ServiceVideo
        src="/services/website-development/website-development-preview.mp4"
        poster="/services/thumbnails/website-development-poster.jpg"
      />
    </div>
  );
}

function ServiceVisual({ service }: { service: Service }) {
  if (service.slug === "video-content") return <VideoVisual />;
  if (service.slug === "website-design") return <WebsiteVisual />;
  return <DesignVisual />;
}

export default function CapsuleServicesSlider() {
  const [active, setActive] = useState(0);
  const headerRef = useRef(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef(0);
  const activeRef = useRef(active);
  const target = useRef({ x: 0, y: 0, glowX: 50, glowY: 50, intensity: 0 });
  const current = useRef({ x: 0, y: 0, glowX: 50, glowY: 50, intensity: 0 });
  const scheduleCapsuleRender = useRef<(() => void) | null>(null);
  const inView = useInView(headerRef, { once: true, margin: "-90px" });
  const service = services[active];

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const capsule = capsuleRef.current;
    if (!capsule) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      capsule.style.setProperty("--capsule-x", "0");
      capsule.style.setProperty("--capsule-y", "0");
      capsule.style.setProperty("--capsule-glow-x", "50%");
      capsule.style.setProperty("--capsule-glow-y", "50%");
      capsule.style.setProperty("--capsule-glow-opacity", "0.08");
      scheduleCapsuleRender.current = null;
      return;
    }

    let rafId = 0;
    let isRendering = false;

    const isSettled = () =>
      Math.abs(current.current.x - target.current.x) < 0.002 &&
      Math.abs(current.current.y - target.current.y) < 0.002 &&
      Math.abs(current.current.glowX - target.current.glowX) < 0.06 &&
      Math.abs(current.current.glowY - target.current.glowY) < 0.06 &&
      Math.abs(current.current.intensity - target.current.intensity) < 0.004;

    const scheduleRender = () => {
      if (isRendering) return;
      isRendering = true;
      rafId = window.requestAnimationFrame(render);
    };

    const render = () => {
      isRendering = false;
      current.current.x = lerp(current.current.x, target.current.x, 0.1);
      current.current.y = lerp(current.current.y, target.current.y, 0.1);
      current.current.glowX = lerp(current.current.glowX, target.current.glowX, 0.12);
      current.current.glowY = lerp(current.current.glowY, target.current.glowY, 0.12);
      current.current.intensity = lerp(current.current.intensity, target.current.intensity, 0.08);

      capsule.style.setProperty("--capsule-x", current.current.x.toFixed(3));
      capsule.style.setProperty("--capsule-y", current.current.y.toFixed(3));
      capsule.style.setProperty("--capsule-glow-x", `${current.current.glowX.toFixed(2)}%`);
      capsule.style.setProperty("--capsule-glow-y", `${current.current.glowY.toFixed(2)}%`);
      capsule.style.setProperty("--capsule-glow-opacity", current.current.intensity.toFixed(3));

      if (!isSettled()) scheduleRender();
    };

    scheduleCapsuleRender.current = scheduleRender;
    scheduleRender();

    return () => {
      scheduleCapsuleRender.current = null;
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const setSlide = (index: number) => {
    const next = (index + services.length) % services.length;
    activeRef.current = next;
    setActive(next);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const xProgress = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
    const yProgress = Math.min(Math.max((event.clientY - bounds.top) / bounds.height, 0), 1);
    const next = xProgress < 1 / 3 ? 0 : xProgress < 2 / 3 ? 1 : 2;

    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }

    target.current.x = (xProgress - 0.5) * 2;
    target.current.y = (yProgress - 0.5) * 2;
    target.current.glowX = xProgress * 100;
    target.current.glowY = yProgress * 100;
    target.current.intensity = 1;
    scheduleCapsuleRender.current?.();
  };

  const handlePointerLeave = () => {
    target.current.x = 0;
    target.current.y = 0;
    target.current.glowX = 50;
    target.current.glowY = 50;
    target.current.intensity = 0.18;
    scheduleCapsuleRender.current?.();
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? 0;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchEndX - touchStartX.current;
    if (Math.abs(delta) < 44) return;
    setSlide(activeRef.current + (delta < 0 ? 1 : -1));
  };

  return (
    <section id="services" className="relative isolate overflow-hidden bg-[#050505]/[0.34] px-4 py-[110px] sm:px-6 md:px-12">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_45%_45%,transparent_0%,rgba(5,5,5,0.08)_24%,rgba(5,5,5,0.38)_78%),linear-gradient(180deg,rgba(5,5,6,0.2)_0%,rgba(5,5,5,0.14)_28%,rgba(8,11,18,0.1)_62%,rgba(8,18,38,0.12)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_8%,rgba(110,118,132,0.055),transparent_30%),radial-gradient(circle_at_86%_50%,rgba(32,88,180,0.08),transparent_34%),radial-gradient(circle_at_42%_94%,rgba(70,145,245,0.1),transparent_34%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[300px] bg-gradient-to-b from-[#050505]/80 via-[#050505]/38 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-[46%] z-0 h-[820px] w-[1360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(150,210,255,0.46),rgba(58,145,255,0.28)_24%,rgba(42,126,240,0.16)_43%,rgba(12,52,126,0.15)_60%,transparent_78%)] blur-[38px]" />
      <div className="pointer-events-none absolute left-[54%] top-[47%] z-0 h-[460px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(122,190,255,0.19),rgba(32,96,196,0.12)_34%,transparent_72%)] blur-[30px]" />
      <div className="pointer-events-none absolute left-1/2 top-[46%] z-0 h-[500px] w-[1080px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,248,255,0.26),rgba(132,202,255,0.18)_24%,rgba(70,146,250,0.11)_50%,rgba(42,122,230,0.08)_62%,transparent_74%)] blur-[20px]" />
      <div className="pointer-events-none absolute left-[48%] top-[46%] z-0 h-[280px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.22),rgba(180,224,255,0.14)_26%,rgba(90,165,255,0.07)_44%,transparent_70%)] blur-[10px]" />
      <div className="pointer-events-none absolute inset-x-0 top-[30%] z-0 h-[760px] bg-[linear-gradient(180deg,rgba(34,96,194,0.04),rgba(56,145,255,0.1)_34%,rgba(22,76,166,0.07)_66%,rgba(50,130,235,0.09))] blur-[34px]" />
      <div className="pointer-events-none absolute bottom-[4%] left-[4%] z-0 h-[440px] w-[790px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(66,154,255,0.2),rgba(36,104,210,0.12)_44%,transparent_68%)] blur-[42px]" />
      <div className="pointer-events-none absolute right-[2%] top-[12%] z-0 h-[500px] w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(205,232,255,0.16),rgba(70,150,255,0.11)_38%,transparent_66%)] blur-[42px]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[40%] z-0 h-[400px] w-[1120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d5ecff]/[0.52] shadow-[0_0_34px_rgba(234,247,255,0.28),0_0_92px_rgba(82,166,255,0.34),0_0_150px_rgba(36,118,238,0.18),0_0_120px_rgba(62,142,255,0.16),inset_0_0_50px_rgba(239,248,255,0.18)] will-change-transform"
        animate={{ rotate: 360 }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[40%] z-0 h-[318px] w-[910px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f3faff]/[0.34] shadow-[0_0_26px_rgba(255,255,255,0.18),0_0_78px_rgba(128,203,255,0.24),0_0_68px_rgba(78,156,255,0.12)] will-change-transform"
        animate={{ rotate: -360 }}
        transition={{ duration: 96, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[40%] z-0 h-[248px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.24] shadow-[0_0_40px_rgba(238,249,255,0.22),0_0_80px_rgba(128,201,255,0.18),0_0_54px_rgba(100,178,255,0.08)] will-change-transform"
        animate={{ rotate: -360 }}
        transition={{ duration: 86, repeat: Infinity, ease: "linear" }}
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,rgba(3,5,10,0.02)_22%,rgba(3,3,4,0.36)_86%),linear-gradient(90deg,rgba(0,0,0,0.2),transparent_28%,transparent_70%,rgba(0,0,0,0.28))]" />
      <div className="absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 34 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: slideEase }}
        className="relative z-20 mx-auto mb-12 flex max-w-[1320px] flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#7d828c]">
            What You Get
          </p>
          <h2
            className="text-[clamp(38px,5vw,72px)] font-black leading-[1.02] text-[#f6f6f4]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Services in <em className="italic text-[#bfc2c7]">Orbit</em>
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {services.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSlide(index)}
              className={`rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                active === index
                  ? "border-white/32 bg-[#e7e8e8] text-[#070707] shadow-[0_12px_40px_rgba(255,255,255,0.08)]"
                  : "border-white/[0.12] bg-white/[0.025] text-[#858992] hover:border-[#6f8ec8]/38 hover:text-[#f1f4f8]"
              }`}
            >
              {item.id} {item.title}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.15, ease: slideEase }}
        className="relative z-20 mx-auto max-w-[1320px]"
      >
        <div className="absolute inset-0 rounded-[64px] bg-white/[0.035] blur-[54px] md:rounded-[999px]" />
        <motion.div
          ref={capsuleRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.35, ease: slideEase }}
          className="relative grid min-h-[620px] grid-cols-1 gap-8 overflow-hidden rounded-[52px] border border-white/[0.13] bg-[linear-gradient(112deg,rgba(6,6,8,0.76),rgba(10,10,12,0.64)_49%,rgba(5,5,6,0.78))] p-5 shadow-[0_28px_92px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-[8px] md:min-h-[590px] md:grid-cols-[1.35fr_0.85fr] md:gap-10 md:rounded-[999px] md:p-8 lg:p-11"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[var(--capsule-glow-opacity)] transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(circle at var(--capsule-glow-x) var(--capsule-glow-y), rgba(69,119,205,0.34), transparent 23%), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08), transparent 42%)",
            }}
          />
          <div
            className="pointer-events-none absolute left-[-8%] top-[13%] h-[480px] w-[980px] rounded-full border border-white/[0.055]"
            style={{
              transform: "translate3d(calc(var(--capsule-x, 0) * -18px), calc(var(--capsule-y, 0) * -8px), 0)",
            }}
          />
          <div
            className="pointer-events-none absolute right-[-14%] top-[8%] h-[540px] w-[760px] rounded-full border border-white/[0.045]"
            style={{
              transform: "translate3d(calc(var(--capsule-x, 0) * 14px), calc(var(--capsule-y, 0) * 10px), 0)",
            }}
          />

          <div
            className="relative z-10 min-w-0"
            style={{
              transform: "translate3d(calc(var(--capsule-x, 0) * 18px), calc(var(--capsule-y, 0) * 8px), 0)",
              transition: "transform 120ms linear",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${service.id}-visual`}
                initial={{ opacity: 0, x: active === 0 ? -24 : 24, scale: 0.985 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: active === 2 ? -22 : 22, scale: 0.985 }}
                transition={{ duration: 0.58, ease: slideEase }}
                className="h-full"
              >
                <ServiceVisual service={service} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="relative z-10 flex min-w-0 flex-col justify-center px-1 pb-5 md:pr-10"
            style={{
              transform: "translate3d(calc(var(--capsule-x, 0) * -11px), calc(var(--capsule-y, 0) * -5px), 0)",
              transition: "transform 120ms linear",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${service.id}-copy`}
                initial={{ opacity: 0, x: active === 0 ? -18 : 18, scale: 0.99 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: active === 2 ? -18 : 18, scale: 0.99 }}
                transition={{ duration: 0.58, ease: slideEase }}
              >
                <div className="mb-7 flex flex-wrap items-center gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8a8f98]">
                    {service.category}
                  </span>
                  <span className="text-[18px] font-semibold italic text-[#d6d8dc]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {service.id}
                  </span>
                </div>
                <h3
                  className="mb-6 text-[clamp(40px,5vw,72px)] font-black leading-[1.03] text-[#f6f6f4]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>
                <p className="mb-6 max-w-[450px] text-[16px] font-light leading-[1.85] text-[#a7abb3]">
                  {service.description}
                </p>
                <p className="mb-8 max-w-[430px] border-l border-white/14 pl-4 text-[13px] font-medium leading-[1.7] text-[#d2d5da]">
                  {service.benefit}
                </p>
                <motion.div className="mb-9 flex flex-wrap gap-2.5">
                  {service.tags.map((tag, index) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05, ease: slideEase }}
                      className="rounded-full border border-white/[0.13] bg-white/[0.02] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8f949e]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
                <a
                  href="#cta"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/18 bg-[#e7e8e8] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#070707] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(81,128,207,0.2)]"
                >
                  Start This Service
                  <span aria-hidden="true">+</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="relative z-20 mt-7 flex items-center justify-center">
          <div className="flex items-center gap-3">
            {services.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.title}`}
                onClick={() => setSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active === index ? "w-12 bg-[#d7d8da]" : "w-2.5 bg-white/20 hover:bg-white/42"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
