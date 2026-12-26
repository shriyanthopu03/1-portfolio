import { FileText } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { portfolio } from "../data/portfolio";
import { Magnetic } from "./magnetic";

interface SocialRailProps {
  onResumeClick: () => void;
}

const items = [
  {
    id: "github",
    label: "GitHub",
    href: portfolio.socials.github,
    external: true,
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: portfolio.socials.linkedin,
    external: true,
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: "resume",
    label: "Résumé",
    href: portfolio.socials.resume,
    external: true,
    icon: <FileText size={20} strokeWidth={1.9} />,
  },
];

export function SocialRail({ onResumeClick }: SocialRailProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.aside
      className="social-rail"
      aria-label="Social links and résumé"
      data-cursor-theme="dark"
      initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="social-rail__stem"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="social-rail__list">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -22, scale: 0.82 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, x: 0, scale: 1 }
                : {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    y: [0, -5, 0],
                    rotate: [idx % 2 === 0 ? -1.4 : 1.4, idx % 2 === 0 ? 1.4 : -1.4, idx % 2 === 0 ? -1.4 : 1.4],
                  }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.86 + idx * 0.1 },
              x: { duration: 0.55, delay: 0.86 + idx * 0.1, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.5, delay: 0.86 + idx * 0.1, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 3.1 + idx * 0.38, delay: idx * 0.25, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 3.6 + idx * 0.42, delay: idx * 0.2, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <Magnetic strength={0.28}>
              <motion.a
                className="social-rail__item"
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: 1.15,
                        rotate: idx % 2 === 0 ? -6 : 6,
                        x: 4,
                        transition: { type: "spring", stiffness: 420, damping: 16 },
                      }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                onClick={
                  item.external
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        onResumeClick();
                      }
                }
              >
                <span className="social-rail__icon">{item.icon}</span>
                <span className="social-rail__tooltip">{item.label}</span>
              </motion.a>
            </Magnetic>
          </motion.div>
        ))}
      </div>
      <motion.span
        className="social-rail__stem"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.aside>
  );
}
