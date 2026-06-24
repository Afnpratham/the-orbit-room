import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { processSteps } from "../data/content";

function ProcessStep({ step, index }: { step: (typeof processSteps)[number]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 rounded-[28px] border border-white/[0.075] bg-[#09090a]/72 p-7 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pr-8"
    >
      <div className="mb-8 flex items-center gap-4">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-[#050505] text-[12px] font-semibold text-[#dfe2e6]">
          {step.step}
          <span className="absolute inset-[-7px] rounded-full border border-white/[0.06]" />
        </div>
        <div className="hidden h-px flex-1 bg-gradient-to-r from-white/16 to-transparent md:block" />
      </div>
      <h4
        className="mb-3 text-[22px] font-bold text-[#f8fbff]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {step.title}
      </h4>
      <p className="text-[12px] font-light leading-[1.75] text-[#98a7bc]">
        {step.body}
      </p>
    </motion.div>
  );
}

export default function Process() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="process" className="relative bg-black/[0.44] px-4 py-[115px] sm:px-6 md:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(84,88,98,0.06),transparent_30%),linear-gradient(180deg,rgba(5,5,5,0.48)_0%,rgba(3,3,3,0.42)_100%)]" />
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mb-16 flex max-w-[1320px] flex-col gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8494aa]">
            How We Work
          </p>
          <h2
            className="text-[clamp(36px,4vw,58px)] font-bold leading-[1.08] text-[#f8fbff]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The process that<br />takes you to orbit.
          </h2>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 gap-4 md:grid-cols-5 md:gap-0">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-white/14 via-white/[0.08] to-transparent md:block" />
        {processSteps.map((step, index) => (
          <ProcessStep key={step.step} step={step} index={index} />
        ))}
      </div>
    </section>
  );
}
