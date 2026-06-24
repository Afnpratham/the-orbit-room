import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { benefits } from "../data/content";

function BenefitItem({ benefit, delay }: { benefit: (typeof benefits)[number]; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-h-[250px] overflow-hidden border border-white/[0.075] bg-[#09090a]/72 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#6f8ec8]/22 hover:bg-[#111214]/80 md:p-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_12%,rgba(80,120,190,0.12),transparent_30%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-[#050505] text-[12px] font-semibold tracking-[0.12em] text-[#dfe2e6] shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
        {benefit.icon}
      </div>
      <h4
        className="relative z-10 mb-4 text-[21px] font-bold leading-tight text-[#f8fbff]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {benefit.title}
      </h4>
      <p className="relative z-10 text-[13px] font-light leading-[1.75] text-[#9daabe]">
        {benefit.body}
      </p>
    </motion.div>
  );
}

export default function Benefits() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="benefits" className="relative bg-black/[0.46] px-4 py-[115px] sm:px-6 md:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(84,88,98,0.06),transparent_30%),linear-gradient(180deg,rgba(3,3,3,0.42)_0%,rgba(5,5,5,0.5)_100%)]" />
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mb-14 flex max-w-[1320px] flex-col gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8494aa]">Why Us</p>
          <h2
            className="text-[clamp(36px,4vw,58px)] font-bold leading-[1.08] text-[#f8fbff]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The Orbit Room<br />difference.
          </h2>
        </div>
        <p className="max-w-[390px] text-[13px] font-light leading-[1.75] text-[#99a8bc]">
          A focused studio system for brands that need sharper creative, faster execution,
          and one visual language across ads, content, and websites.
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, i) => (
          <BenefitItem key={benefit.title} benefit={benefit} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}
