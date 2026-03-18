import { motion } from "motion/react";

const WORDS = [
  "LUXURY",
  "PRECISION",
  "MILAN",
  "SS 2025",
  "MENSWEAR",
  "EDITORIAL",
  "ROZZT\u00c9M",
  "BESPOKE",
];

const REPEATED = [
  ...WORDS.map((w) => ({ id: `a-${w}`, text: w })),
  ...WORDS.map((w) => ({ id: `b-${w}`, text: w })),
  ...WORDS.map((w) => ({ id: `c-${w}`, text: w })),
];

export default function MarqueeStrip() {
  return (
    <div className="w-full overflow-hidden border-y border-border bg-[oklch(0.11_0_0)] py-4">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["-33.333%", "0%"] }}
        transition={{
          duration: 18,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {REPEATED.map((item) => (
          <span
            key={item.id}
            className="rozz-label text-foreground/30 text-[10px] tracking-[0.35em] px-8"
          >
            {item.text}
            <span className="ml-8 text-foreground/15">\u2014</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
