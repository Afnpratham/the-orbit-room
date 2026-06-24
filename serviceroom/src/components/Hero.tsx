import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
});

function OrbitRings() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-[52%] h-[560px] w-[1180px] -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-white/[0.07] will-change-transform"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="absolute left-1/2 top-[52%] h-[390px] w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-white/[0.055] will-change-transform"
        animate={{ rotate: -360 }}
        transition={{ duration: 70, ease: "linear", repeat: Infinity }}
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-12 pt-[128px] pb-24 overflow-hidden bg-black/20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(85,91,105,0.08),transparent_32%),radial-gradient(circle_at_20%_72%,rgba(42,48,58,0.09),transparent_26%),linear-gradient(180deg,rgba(8,8,9,0.42)_0%,rgba(3,3,3,0.46)_58%,rgba(7,7,8,0.48)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />
      <OrbitRings />

      <motion.p
        {...fadeUp(0.25)}
        className="relative z-10 mb-6 text-[11px] font-semibold tracking-[0.35em] uppercase text-[#9eaabd]"
      >
        Creative Services / The Orbit Room
      </motion.p>

      <motion.h1
        {...fadeUp(0.45)}
        className="relative z-10 max-w-[950px] text-[clamp(50px,7vw,104px)] font-black leading-[1.01] text-[#f8fbff]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Services built to keep your brand{" "}
        <em
          className="italic"
          style={{
            background:
              "linear-gradient(135deg,#ffffff 0%,#c4c7cc 42%,#74849e 68%,#f8fbff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "220% 220%",
            animation: "metalShimmer 5s ease infinite",
          }}
        >
          in orbit.
        </em>
      </motion.h1>

      <motion.p
        {...fadeUp(0.65)}
        className="relative z-10 mt-8 max-w-[610px] text-[16px] md:text-[18px] font-light leading-[1.75] text-[#a7b2c2]"
      >
        Creative visuals, videos, and websites designed to make your brand look sharper,
        move faster, and convert better.
      </motion.p>

      <motion.div {...fadeUp(0.85)} className="relative z-10 mt-11 flex flex-wrap justify-center gap-4">
        <a
          href="#cta"
          className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-[#e8e9ea] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.13em] text-[#070707] shadow-[0_18px_55px_rgba(0,0,0,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_70px_rgba(76,123,202,0.24)]"
        >
          Start a Project
          <span aria-hidden="true">+</span>
        </a>
        <a
          href="#services"
          className="inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.025] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.13em] text-[#d8dce2] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6f8ec8]/40 hover:bg-white/[0.055]"
        >
          Explore Services
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#77869d]">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-white/42 to-transparent" />
      </motion.div>

      <style>{`
        @keyframes metalShimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}
