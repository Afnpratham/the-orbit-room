import { motion } from "framer-motion";

export default function ServicesCosmicBackground() {
  return (
    <div
      aria-hidden="true"
      className="services-cosmic-bg pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="services-cosmic-bg__void" />
      <motion.div
        className="services-cosmic-bg__singularity"
        animate={{ scale: [1, 1.045, 1], opacity: [0.74, 0.9, 0.74] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="services-cosmic-bg__ring services-cosmic-bg__ring--outer"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="services-cosmic-bg__ring services-cosmic-bg__ring--inner"
        animate={{ rotate: -360 }}
        transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="services-cosmic-bg__ribbon services-cosmic-bg__ribbon--cyan"
        animate={{ x: ["-3%", "3%", "-3%"], opacity: [0.34, 0.52, 0.34] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="services-cosmic-bg__ribbon services-cosmic-bg__ribbon--amber"
        animate={{ x: ["2%", "-2%", "2%"], opacity: [0.26, 0.42, 0.26] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="services-cosmic-bg__grain" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,rgba(5,5,5,0.32)_34%,rgba(5,5,5,0.9)_78%),linear-gradient(180deg,rgba(5,5,5,0.88),rgba(5,5,5,0.5)_45%,rgba(5,5,5,0.92))]" />
    </div>
  );
}
