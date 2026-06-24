import { motion } from "framer-motion";

const ITEMS = [
  "Creative Design",
  "Video Editing",
  "Website Design",
  "Ad Creatives",
  "Short-form Content",
  "Brand Campaigns",
  "Landing Pages",
  "Motion Graphics",
];

function MarqueeTrack() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <motion.div
      className="flex w-max gap-0"
      animate={{ x: [0, "-50%"] }}
      transition={{ duration: 30, ease: "linear", repeat: Infinity }}
    >
      {doubled.map((item, i) => (
        <span
          key={i}
          className="flex items-center gap-12 whitespace-nowrap px-10 text-[11px] font-medium uppercase tracking-[0.3em] text-[#8d9db2] md:px-12"
        >
          {item}
          <span className="h-1 w-1 flex-shrink-0 rounded-full bg-white/36" />
        </span>
      ))}
    </motion.div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/[0.07] bg-[#050505]/[0.54] py-[18px] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-[2px]">
      <MarqueeTrack />
    </div>
  );
}
