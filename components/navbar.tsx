import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { portfolio } from "../data/portfolio";
import { Magnetic } from "./magnetic";

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <motion.header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      data-cursor-theme="dark"
      initial={prefersReducedMotion ? false : { y: -26, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.72, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-header__inner">
        <div className="site-header__left">
          <Magnetic strength={0.18}>
            <motion.a
              className="brand-mark"
              href="#top"
              onClick={(e) => handleLinkClick(e, "#top")}
              aria-label="Shriyan Thopu, home"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              {portfolio.brand}
            </motion.a>
          </Magnetic>
        </div>

        <motion.nav
          className="glass-nav"
          aria-label="Primary navigation"
          initial={prefersReducedMotion ? false : { y: -18, scale: 0.95, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="glass-nav__sheen" aria-hidden="true" />
          {portfolio.navItems.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`glass-nav__link ${isActive ? "is-active" : ""}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : 0.72 + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: -2,
                        scale: 1.06,
                        transition: { type: "spring", stiffness: 420, damping: 18 },
                      }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="glass-nav__text">{item.label}</span>
              </motion.a>
            );
          })}
        </motion.nav>

        <div className="site-header__right">
          <Magnetic strength={0.26} className="header-cta-wrap">
            <motion.a
              className="btn btn--blush btn--sm"
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
            >
              Get in touch
            </motion.a>
          </Magnetic>

          <motion.button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-drawer__inner page-width">
              {portfolio.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={activeSection === item.id ? "is-active" : ""}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.03 }}
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                className="btn btn--blush mobile-drawer__cta"
                onClick={(e) => handleLinkClick(e, "#contact")}
              >
                Get in touch
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
