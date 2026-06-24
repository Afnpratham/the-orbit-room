import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { cx: 120, cy: 190, r: 6.2 },
  { cx: 330, cy: 330, r: 3.8 },
  { cx: 520, cy: 175, r: 3.5 },
  { cx: 870, cy: 260, r: 5.8 },
  { cx: 1130, cy: 150, r: 3.8 },
  { cx: 1270, cy: 420, r: 4.5 },
  { cx: 250, cy: 770, r: 3.6 },
  { cx: 560, cy: 900, r: 4.2 },
  { cx: 900, cy: 790, r: 5.4 },
  { cx: 1210, cy: 1040, r: 4.5 },
  { cx: 220, cy: 1330, r: 4.2 },
  { cx: 520, cy: 1510, r: 3.6 },
  { cx: 810, cy: 1370, r: 5.8 },
  { cx: 1120, cy: 1580, r: 3.7 },
  { cx: 320, cy: 1910, r: 3.6 },
  { cx: 720, cy: 2040, r: 5.6 },
  { cx: 1120, cy: 1930, r: 3.9 },
];

const lines = [
  [120, 190, 330, 330],
  [330, 330, 520, 175],
  [870, 260, 1130, 150],
  [1130, 150, 1270, 420],
  [250, 770, 560, 900],
  [560, 900, 900, 790],
  [900, 790, 1210, 1040],
  [220, 1330, 520, 1510],
  [520, 1510, 810, 1370],
  [810, 1370, 1120, 1580],
  [320, 1910, 720, 2040],
  [720, 2040, 1120, 1930],
];

const particles = [
  "left-[8%] top-[12%] h-1 w-1",
  "left-[18%] top-[38%] h-1.5 w-1.5",
  "left-[42%] top-[28%] h-1 w-1",
  "right-[14%] top-[18%] h-1.5 w-1.5",
  "right-[8%] top-[48%] h-1 w-1",
  "left-[12%] top-[64%] h-1.5 w-1.5",
  "left-[48%] top-[72%] h-1 w-1",
  "right-[22%] top-[78%] h-1.5 w-1.5",
  "left-[28%] bottom-[9%] h-1 w-1",
  "right-[10%] bottom-[12%] h-1 w-1",
];

export default function ContactConstellationBackground() {
  const reduceMotion = useReducedMotion();

  const drift = reduceMotion
    ? {}
    : {
        y: [0, -34, 10, 0],
        x: [0, 20, -10, 0],
        rotate: [0, 0.45, -0.25, 0],
      };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(78,133,191,0.22),transparent_32%),radial-gradient(circle_at_84%_24%,rgba(220,235,255,0.14),transparent_28%),radial-gradient(circle_at_48%_78%,rgba(0,214,255,0.12),transparent_38%)]" />
      <div className="absolute left-1/2 top-[34%] h-[980px] w-[1280px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(78,133,191,0.18),rgba(0,214,255,0.08)_38%,transparent_72%)] blur-[54px]" />
      <motion.svg
        className="absolute inset-0 h-full w-full opacity-100"
        viewBox="0 0 1440 2200"
        preserveAspectRatio="xMidYMid slice"
        animate={drift}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <filter id="contact-node-glow" x="-90%" y="-90%" width="280%" height="280%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="contact-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(190,220,255,0)" />
            <stop offset="45%" stopColor="rgba(137,170,204,0.7)" />
            <stop offset="58%" stopColor="rgba(255,255,255,0.62)" />
            <stop offset="100%" stopColor="rgba(0,214,255,0)" />
          </linearGradient>
        </defs>

        <motion.g
          animate={reduceMotion ? {} : { opacity: [0.54, 1, 0.66, 0.54] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {lines.map(([x1, y1, x2, y2]) => (
            <line
              key={`${x1}-${y1}-${x2}-${y2}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#contact-line)"
              strokeWidth="1.35"
            />
          ))}
        </motion.g>

        {nodes.map((node, index) => (
          <motion.g
            key={`${node.cx}-${node.cy}`}
            filter="url(#contact-node-glow)"
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.82, 1, 0.82],
                    scale: [1, 1.34, 1],
                  }
            }
            transition={{
              duration: 5.1,
              delay: index * 0.16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
          >
            <circle cx={node.cx} cy={node.cy} r={node.r + 18} fill="rgba(0,214,255,0.11)" />
            <circle cx={node.cx} cy={node.cy} r={node.r + 10} fill="rgba(78,133,191,0.22)" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="rgba(255,255,255,0.94)" />
            <circle cx={node.cx - node.r * 0.2} cy={node.cy - node.r * 0.22} r={Math.max(1.4, node.r * 0.34)} fill="rgba(255,255,255,0.98)" />
          </motion.g>
        ))}
      </motion.svg>

      {particles.map((particle, index) => (
        <motion.span
          key={particle}
          className={`absolute ${particle} rounded-full bg-[#f4f9ff] opacity-80 shadow-[0_0_22px_rgba(0,214,255,0.66),0_0_8px_rgba(255,255,255,0.5)]`}
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, -46, 8, 0],
                  x: [0, index % 2 === 0 ? 12 : -12, 0],
                  opacity: [0.32, 1, 0.48, 0.32],
                }
          }
          transition={{
            duration: 6.8 + (index % 4) * 1.35,
            delay: index * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
