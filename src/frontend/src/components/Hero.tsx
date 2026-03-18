import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const y = window.scrollY * 0.4;
        parallaxRef.current.style.transform = `translateY(${y}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "640px" }}
      data-ocid="hero.section"
    >
      {/* Background Image with parallax */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <img
          src="/assets/generated/hero-editorial.dim_1400x900.jpg"
          alt="Rozztém Editorial"
          className="w-full h-full object-cover object-center scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0_0_0/0.55)] via-[oklch(0_0_0/0.35)] to-[oklch(0.09_0_0/0.9)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.p
          className="rozz-label text-foreground/60 mb-6 tracking-[0.35em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          SS 2025 COLLECTION
        </motion.p>

        <motion.h1
          className="rozz-heading text-foreground leading-none mb-6"
          style={{
            fontSize: "clamp(4rem, 12vw, 9rem)",
            letterSpacing: "0.12em",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.0 }}
        >
          ROZZTÉM
        </motion.h1>

        <motion.div
          className="w-16 h-px bg-foreground/50 mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        />

        <motion.p
          className="rozz-label text-foreground/70 mb-12 tracking-[0.2em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          PREMIUM LUXURY MENSWEAR / SS 2025 COLLECTION
        </motion.p>

        <motion.a
          href="#collection"
          className="rozz-btn-outline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          data-ocid="hero.primary_button"
        >
          EXPLORE THE COLLECTION
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="rozz-label text-[9px] tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.8,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={16} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
