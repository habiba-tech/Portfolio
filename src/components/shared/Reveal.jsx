import { motion } from "motion/react";

/** Fade-and-slide in once when scrolled into view. */
function Reveal({ x = 0, y = 20, delay = 0, duration = 0.5, className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export { Reveal };
