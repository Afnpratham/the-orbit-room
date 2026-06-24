import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const contactEmail = "theorbitroom1@gmail.com";

  return (
    <section id="cta" className="relative overflow-hidden bg-black/[0.44] px-4 py-[150px] text-center sm:px-6 md:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(84,88,98,0.07),transparent_34%),linear-gradient(180deg,rgba(3,3,3,0.42)_0%,rgba(10,10,11,0.46)_48%,rgba(2,2,2,0.58)_100%)]" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[1120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] will-change-transform"
        animate={{ rotate: 360 }}
        transition={{ duration: 95, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[330px] w-[830px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] will-change-transform"
        animate={{ rotate: -360 }}
        transition={{ duration: 75, ease: "linear", repeat: Infinity }}
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-[880px]">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#8d9db2]"
        >
          The Orbit Room / Let's Build
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-7 max-w-[780px] text-[clamp(44px,6vw,88px)] font-black leading-[1.02] text-[#f8fbff]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ready to put your brand{" "}
          <em className="italic text-[#b8c8de]">in orbit?</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-11 max-w-[560px] text-[15px] font-light leading-[1.8] text-[#a7b2c2]"
        >
          Let's build visuals, videos, and websites that make your brand impossible to ignore.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-[#e8e9ea] px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#070707] shadow-[0_18px_60px_rgba(0,0,0,0.36)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_75px_rgba(76,123,202,0.22)]"
          >
            Start a Project
            <span aria-hidden="true">+</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
