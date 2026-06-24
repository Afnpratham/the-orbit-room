import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 20;
      if (next === scrolledRef.current) return;

      scrolledRef.current = next;
      setScrolled(next);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-5 py-5 transition-all duration-500 md:px-12 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#030303]/84 shadow-[0_18px_70px_rgba(0,0,0,0.36)] backdrop-blur-[22px]"
          : "bg-transparent"
      }`}
    >
      <a
        href="/#hero"
        className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#eef4ff]"
      >
        The Orbit Room
      </a>

      <div className="hidden gap-9 md:flex">
        {[
          ["Services", "/#services"],
          ["Benefits", "/#benefits"],
          ["Process", "/#process"],
          ["Contact", "/contact"],
        ].map(([item, href]) => (
          <a
            key={item}
            href={href}
            className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#858992] transition-colors duration-300 hover:text-[#eef4ff]"
          >
            {item}
          </a>
        ))}
      </div>

      <a
        href="/contact"
        className="rounded-full border border-white/16 bg-white/[0.04] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#eef4ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6f8ec8]/42 hover:bg-[#e8e9ea] hover:text-[#070707] md:px-5"
      >
        Start
      </a>
    </motion.nav>
  );
}
