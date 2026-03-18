import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section
      className="bg-background border-t border-border"
      data-ocid="about.section"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            className="relative overflow-hidden"
            style={{ minHeight: "580px" }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img
              src="/assets/generated/about-editorial.dim_800x900.jpg"
              alt="About Rozzt\u00e9m"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[oklch(0.09_0_0/0.4)]" />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center px-10 lg:px-16 xl:px-20 py-20 bg-background"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <p className="rozz-label text-muted-foreground tracking-[0.3em] mb-6">
              EST. MMXXIII \u2014 MILAN
            </p>
            <h2
              className="rozz-heading text-foreground mb-8"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                letterSpacing: "0.12em",
              }}
            >
              ABOUT THE BRAND
            </h2>
            <div className="w-10 h-px bg-foreground/40 mb-8" />
            <p className="font-sans text-muted-foreground text-sm leading-loose mb-6 max-w-md">
              Rozzt\u00e9m was founded on a singular conviction: that the truly
              powerful man needs no ornamentation. Only structure. Only
              precision. Only cloth cut with absolute intention.
            </p>
            <p className="font-sans text-muted-foreground text-sm leading-loose mb-10 max-w-md">
              Each piece is constructed in our Milanese atelier from fabrics
              sourced exclusively in Britain, Japan, and Italy \u2014 the holy
              trinity of suiting heritage. We do not follow seasons. We set
              them.
            </p>
            <button
              type="button"
              className="rozz-btn-outline self-start"
              data-ocid="about.primary_button"
            >
              OUR STORY
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
