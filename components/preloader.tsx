import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";

const letterVariants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (index: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: index * 0.025,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(!prefersReducedMotion);
  const label = portfolio.brand;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => setIsVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-label={`Loading ${portfolio.name}'s portfolio`}
          aria-live="polite"
          className="preloader"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          role="status"
        >
          <div className="preloader__inner">
            <motion.p
              className="preloader__eyebrow"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              PORTFOLIO / 2026
            </motion.p>
            <div className="preloader__brand" aria-hidden="true">
              {Array.from(label).map((char, idx) => (
                <span className="preloader__char-mask" key={`${char}-${idx}`}>
                  <motion.span
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    variants={letterVariants}
                  >
                    {char === " " ? "\u00a0" : char}
                  </motion.span>
                </span>
              ))}
            </div>
            <motion.div
              className="preloader__bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
