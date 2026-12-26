import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { ArrowDown, ArrowUp, ArrowUpRight, Award, Check, Trophy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { BinderPaper } from "../components/binder-paper";
import { BulldogClip } from "../components/bulldog-clip";
import { CustomCursor } from "../components/custom-cursor";
import { Magnetic } from "../components/magnetic";
import { Navbar } from "../components/navbar";
import { PortraitCard } from "../components/portrait-card";
import { Preloader } from "../components/preloader";
import { ProjectCard } from "../components/project-card";
import { ProjectModal } from "../components/project-modal";
import { PushPin } from "../components/push-pin";
import { SkillIcon } from "../components/skill-icon";
import { SocialRail } from "../components/social-rail";
import { portfolio } from "../data/portfolio";
import type { ProjectItem } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HeroScene = lazy(() =>
  import("../components/hero-scene").then(({ HeroScene: Scene }) => ({ default: Scene })),
);

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync Lenis pause/resume with project modal state
  useEffect(() => {
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, selectedProject]);

  // Most-visible-section scroll-spy (synced with both Lenis and native scroll)
  const computeActiveSection = useCallback(() => {
    const sections = [
      { id: "home", selector: "#top" },
      { id: "about", selector: "#about" },
      { id: "skills", selector: "#skills" },
      { id: "work", selector: "#work" },
      { id: "experience", selector: "#experience" },
      { id: "achievements", selector: "#achievements" },
      { id: "certifications", selector: "#certifications" },
      { id: "contact", selector: "#contact" },
    ];

    const vh = window.innerHeight;
    const scrollBottom = window.scrollY + vh;
    const docHeight = document.documentElement.scrollHeight;

    // Top of page -> Home
    if (window.scrollY < 80) {
      setActiveSection("home");
      return;
    }

    // Bottom edge -> Contact
    if (scrollBottom >= docHeight - 12) {
      setActiveSection("contact");
      return;
    }

    // Pick whichever section covers the most vertical area inside the viewport
    let bestId = "home";
    let bestVisible = -1;

    for (const { id, selector } of sections) {
      if (id === "home") {
        const hero = document.querySelector<HTMLElement>(".hero-section");
        if (!hero) continue;
        const r = hero.getBoundingClientRect();
        const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        if (visible > bestVisible) {
          bestVisible = visible;
          bestId = id;
        }
        continue;
      }

      const el = document.querySelector<HTMLElement>(selector);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      if (visible > bestVisible) {
        bestVisible = visible;
        bestId = id;
      }
    }

    setActiveSection(bestId);
  }, []);

  useLenis(() => {
    computeActiveSection();
  });

  useEffect(() => {
    const raf = window.requestAnimationFrame(computeActiveSection);
    window.addEventListener("scroll", computeActiveSection, { passive: true });
    window.addEventListener("resize", computeActiveSection, { passive: true });
    const t1 = window.setTimeout(computeActiveSection, 250);
    const t2 = window.setTimeout(computeActiveSection, 900);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("scroll", computeActiveSection);
      window.removeEventListener("resize", computeActiveSection);
    };
  }, [computeActiveSection]);

  // GSAP entrance, scroll-triggered reveals, parallax & stat counters
  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const heroDelay = 0.72;

      const tl = gsap.timeline({ delay: heroDelay });
      tl.from(".hero-eyebrow", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      })
        .from(
          ".hero-title-line",
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.75,
            stagger: 0.09,
            ease: "power4.out",
          },
          "-=0.36",
        )
        .from(
          ".hero-description",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.42",
        )
        .from(
          ".hero-actions > *",
          {
            y: 16,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".hero-portrait-stage",
          {
            y: 28,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.72",
        );

      // Continuous scroll parallax on hero portrait & copy
      gsap.to(".hero-portrait-parallax", {
        y: 40,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(".hero-copy-parallax", {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // Generic section header reveals
      gsap.utils.toArray<HTMLElement>(".reveal-heading").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Summary card reveal
      gsap.from(".summary-card", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".summary-card",
          start: "top 86%",
          once: true,
        },
      });

      // Project cards stagger
      gsap.from(".project-card-wrap", {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-grid",
          start: "top 85%",
          once: true,
        },
      });

      // Experience notebook reveal
      gsap.from(".exp-notebook-wrap", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".exp-notebook-wrap",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".experience-list li", {
        x: 14,
        opacity: 0,
        duration: 0.52,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".experience-list",
          start: "top 86%",
          once: true,
        },
      });

      // Pinned paper education reveal
      gsap.from(".pinned-paper-wrap", {
        y: 34,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".pinned-paper-wrap",
          start: "top 86%",
          once: true,
        },
      });

      // Education stack reveal
      gsap.from(".edu-entry", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".edu-stack",
          start: "top 86%",
          once: true,
        },
      });

      // Sticky note skills stagger
      gsap.from(".sticky-note", {
        y: 34,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: "back.out(1.25)",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 86%",
          once: true,
        },
      });

      // Achievements newspaper clippings stagger
      gsap.from(".achievement-wrap", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".achievements-grid",
          start: "top 86%",
          once: true,
        },
      });

      // Certifications binder paper reveal
      gsap.from(".cert-item", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".cert-grid",
          start: "top 88%",
          once: true,
        },
      });

      // Coding profiles stagger
      gsap.from(".coding-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".coding-grid",
          start: "top 88%",
          once: true,
        },
      });

      // Contact banner reveal
      gsap.from(".contact-banner", {
        y: 28,
        scale: 0.98,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-banner",
          start: "top 88%",
          once: true,
        },
      });

      // Animated counters (12+, 3, 200+)
      gsap.utils.toArray<HTMLElement>(".count-up").forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const suffix = el.dataset.countSuffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] },
  );

  const handleNavigate = useCallback(
    (href: string) => {
      const matched = portfolio.navItems.find((item) => item.href === href);
      if (matched) {
        setActiveSection(matched.id);
      }

      if (href === "#top") {
        setActiveSection("home");
        if (lenis) {
          lenis.scrollTo(0, {
            duration: 1.25,
            easing: (t) => 1 - Math.pow(1 - t, 4),
          });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      if (lenis) {
        lenis.scrollTo(target, {
          offset: -76,
          duration: 1.2,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis],
  );

  const handleEmailClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      return;
    }
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="portfolio-root" id="top" data-cursor-theme="dark">
      <Preloader />
      <CustomCursor />

      {/* Full-page fixed Three.js ambient crystal field */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <SocialRail onResumeClick={() => handleNavigate("#contact")} />

      <main className="page-main">
        {/* HERO SECTION */}
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />

          <div className="page-width hero-grid">
            <div className="hero-copy hero-copy-parallax">
              <p className="hero-eyebrow">{portfolio.heroEyebrow}</p>

              <h1 id="hero-title" className="hero-title">
                {portfolio.heroHeadingLines.map((line) => (
                  <span className="hero-title-mask" key={line}>
                    <span className="hero-title-line">{line}</span>
                  </span>
                ))}
              </h1>

              <p className="hero-description">{portfolio.heroDescription}</p>

              <div className="hero-actions">
                <Magnetic strength={0.28}>
                  <a
                    className="btn btn--blush"
                    href="#work"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate("#work");
                    }}
                  >
                    <span>Explore my work</span>
                    <ArrowDown size={14} strokeWidth={2.2} />
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    className="btn btn--outline-light"
                    href="#summary"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate("#summary");
                    }}
                  >
                    About me
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="hero-portrait-stage">
              <div className="hero-portrait-parallax">
                <PortraitCard />
              </div>
            </div>
          </div>
        </section>

        {/* SUMMARY */}
        <section id="summary" className="band band--divided summary-band" aria-labelledby="summary-title">
          <div className="page-width">
            <div className="summary-card-wrap">
              <article className="summary-card" data-cursor-theme="light">
                <span className="summary-card__tape summary-card__tape--left" aria-hidden="true" />
                <span className="summary-card__tape summary-card__tape--right" aria-hidden="true" />
                <h2 id="summary-title" className="summary-card__heading">
                  Summary
                </h2>
                <div className="summary-card__body">
                  {portfolio.summary.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="about" className="band band--divided" aria-labelledby="about-title">
          <div className="page-width">
            <div className="pinned-paper-wrap" data-cursor-theme="light">
              <PushPin className="pinned-paper__pin" />

              <div className="pinned-paper">
                <div className="pinned-paper__content">
                  <h2 id="about-title" className="pinned-paper__heading">
                    Education
                  </h2>
                  <div className="edu-stack">
                    {portfolio.education.map((edu) => (
                      <div className="edu-entry" key={edu.institution}>
                        <h3 className="edu-entry__title">
                          {edu.institution.split("\n").map((line, i) => (
                            <span key={line}>
                              {i > 0 && <br />}
                              {line}
                            </span>
                          ))}
                        </h3>
                        <p className="edu-entry__meta">{edu.level}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 / SKILLS */}
        <section id="skills" className="band band--divided" aria-labelledby="skills-title">
          <div className="page-width">
            <div className="reveal-heading skills-banner-wrap" data-cursor-theme="light">
              <span className="skills-banner__tape skills-banner__tape--left" aria-hidden="true" />
              <span className="skills-banner__tape skills-banner__tape--right" aria-hidden="true" />
              <div className="skills-banner">
                <h2 id="skills-title" className="skills-banner__text">
                  Skills
                </h2>
              </div>
            </div>

            <div className="skills-grid">
              {portfolio.skillGroups.map((group, index) => (
                <article
                  className={`sticky-note sticky-note--${(index % 6) + 1}`}
                  data-cursor-theme="light"
                  key={group.title}
                >
                  <PushPin className="sticky-note__pin" />
                  <h3 className="sticky-note__title">{group.title}</h3>
                  <div className="skill-card__pills">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={`${group.title}-${skill}`}
                        className="skill-pill"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                y: [0, -6, 0],
                                rotate: [
                                  skillIndex % 2 === 0 ? -1.4 : 1.4,
                                  skillIndex % 2 === 0 ? 1.2 : -1.2,
                                  skillIndex % 2 === 0 ? -1.4 : 1.4,
                                ],
                              }
                        }
                        transition={{
                          duration: 2.8 + (skillIndex % 3) * 0.45,
                          delay: skillIndex * 0.18,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        whileHover={{
                          y: -10,
                          scale: 1.12,
                          rotate: 0,
                          transition: { type: "spring", stiffness: 420, damping: 16 },
                        }}
                        whileTap={{ scale: 0.94 }}
                      >
                        <span className="skill-pill__icon">
                          <SkillIcon name={skill} />
                        </span>
                        <span className="skill-pill__label">{skill}</span>
                      </motion.span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / PROJECTS */}
        <section id="work" className="band band--divided" aria-labelledby="work-title">
          <div className="page-width">
            <div className="reveal-heading">
              <h2 id="work-title" className="section-title">
                Projects
              </h2>
              <p className="section-subtitle">
                Three full-stack projects: an AI-enabled agri-trade capstone, an AI health assistant, and a role-based blogging platform.
              </p>
            </div>

            <div className="project-grid">
              {portfolio.projects.map((project) => (
                <div
                  className={`project-card-wrap ${project.featured ? "project-card-wrap--featured" : ""}`}
                  key={project.id}
                >
                  <ProjectCard project={project} onSelect={setSelectedProject} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / EXPERIENCE */}
        <section id="experience" className="band band--divided" aria-labelledby="experience-title">
          <div className="page-width">
            {/* Brass bulldog clip + torn kraft crumpled paper heading */}
            <div className="reveal-heading exp-heading-wrap" data-cursor-theme="light">
              <BulldogClip variant="brass" className="exp-heading__clip" />
              <div className="exp-heading__paper">
                <h2 id="experience-title" className="exp-heading__text">
                  Experience
                </h2>
              </div>
            </div>

            <div className="exp-notebook-list">
              {portfolio.experience.map((item, index) => (
                <div
                  className={`exp-notebook-wrap ${index % 2 === 1 ? "exp-notebook-wrap--alt" : ""}`}
                  data-cursor-theme="light"
                  key={item.company}
                >
                  {/* Peeking torn pale-blue graph paper behind notebook */}
                  <div className="exp-graph-underlay" aria-hidden="true" />

                  {/* Glossy dark navy bulldog clip */}
                  <BulldogClip variant="navy" className="exp-notebook__clip" />

                  {/* Torn ruled loose-leaf notebook page with punched holes */}
                  <article className="exp-notebook">
                    <div className="exp-notebook__holes" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="exp-notebook__grid">
                      <div className="experience-card__meta">
                        <h3>{item.company}</h3>
                        <p className="experience-card__role">{item.role}</p>
                        <p className="experience-card__date">
                          {item.period}
                          <span className="meta-dot">·</span>
                          {item.location}
                        </p>
                      </div>

                      <ul className="experience-list">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / ACHIEVEMENTS */}
        <section id="achievements" className="band band--divided" aria-labelledby="achievements-title">
          <div className="page-width">
            <div className="reveal-heading achievements-masthead-wrap">
              <div className="achievements-masthead">
                <span className="achievements-masthead__star" aria-hidden="true">★</span>
                <Trophy size={26} strokeWidth={2.2} className="achievements-masthead__icon" aria-hidden="true" />
                <h2 id="achievements-title" className="achievements-masthead__text">
                  Achievements
                </h2>
                <span className="achievements-masthead__star" aria-hidden="true">★</span>
              </div>
            </div>

            <div className="achievements-grid">
              {portfolio.achievements.map((item, index) => (
                <div
                  className={`achievement-wrap achievement-wrap--${(index % 3) + 1}`}
                  data-cursor-theme="light"
                  key={item.value}
                >
                  <span className="achievement-tape" aria-hidden="true" />
                  <article className="achievement-card">
                    <span className="achievement-card__rules" aria-hidden="true" />
                    <div className="achievement-card__content">
                      <h3>
                        {item.countTarget ? (
                          <span
                            className="count-up"
                            data-count-target={item.countTarget}
                            data-count-suffix={item.countSuffix || ""}
                          >
                            {item.value}
                          </span>
                        ) : (
                          item.value
                        )}
                      </h3>
                      <p>{item.label}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / CERTIFICATIONS */}
        <section id="certifications" className="band band--divided" aria-labelledby="certifications-title">
          <div className="page-width">
            <div className="reveal-heading cert-heading-wrap" data-cursor-theme="light">
              <div className="cert-heading">
                <svg
                  className="cert-heading__clip"
                  viewBox="0 0 64 96"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M22 68V25C22 14 30 7 40 7C50 7 58 14 58 25V72C58 84 48 92 35 92C22 92 12 84 12 72V28"
                    stroke="#2c2f2a"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 68V25C22 14 30 7 40 7C50 7 58 14 58 25V72C58 84 48 92 35 92C22 92 12 84 12 72V28"
                    stroke="#e6b84c"
                    strokeWidth="5.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 68V25C22 14 30 7 40 7"
                    stroke="#fff0b3"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <h2 id="certifications-title" className="cert-heading__text">
                  Certifications
                </h2>
              </div>
            </div>

            <div className="cert-grid">
              {portfolio.certifications.map((cert, index) => (
                <BinderPaper
                  className={`cert-item cert-item--${(index % 6) + 1}`}
                  key={`${cert.title}-${cert.issuer}`}
                >
                  <div className="cert-item__top">
                    <span className="cert-item__issuer">{cert.issuer}</span>
                    <Award size={18} strokeWidth={2} className="cert-item__icon" aria-hidden="true" />
                  </div>
                  <h3 className="cert-item__title">{cert.title}</h3>
                  {cert.distinction ? (
                    <span className="cert-item__distinction">{cert.distinction}</span>
                  ) : null}
                </BinderPaper>
              ))}
            </div>
          </div>
        </section>

        {/* 07 / CONTACT & PROFILES */}
        <section id="contact" className="band band--contact" aria-labelledby="contact-title">
          <div className="page-width">
            <div className="contact-banner">
              <div className="contact-banner__pattern" aria-hidden="true" />
              <div className="contact-banner__top">
                <div className="contact-banner__copy">
                  <h2 id="contact-title">{portfolio.contact.heading}</h2>
                  <p className="contact-banner__subtitle">{portfolio.contact.subtitle}</p>
                </div>

                <Magnetic strength={0.28}>
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    onClick={handleEmailClick}
                    className="btn btn--blush contact-banner__btn"
                    data-cursor="email"
                    data-cursor-label={copiedEmail ? "COPIED!" : "COPY ↗"}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedEmail ? (
                        <motion.span
                          key="copied"
                          className="btn-inline"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                        >
                          <Check size={14} strokeWidth={2.5} />
                          Email copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="default"
                          className="btn-inline"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                        >
                          {portfolio.contact.email}
                          <ArrowUpRight size={14} strokeWidth={2.2} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </a>
                </Magnetic>
              </div>

              <div className="contact-banner__divider" aria-hidden="true" />

              <div className="contact-profiles">
                <p className="contact-profiles__label">Find me on</p>
                <div className="coding-grid">
                  {portfolio.codingProfiles.map((profile) => (
                    <motion.a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="coding-card"
                      data-cursor="view"
                      data-cursor-label="OPEN ↗"
                      whileHover={{ y: -7, scale: 1.07 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    >
                      <span className="coding-card__icon">
                        {profile.id === "github" && (
                          <svg width="56" height="56" viewBox="0 0 24 24" fill="#f8f7ee" aria-hidden="true">
                            <path d="M12 2C6.477 2 2 6.589 2 12.248c0 4.527 2.865 8.366 6.839 9.721.5.095.682-.222.682-.494 0-.243-.009-.886-.014-1.74-2.782.619-3.369-1.375-3.369-1.375-.455-1.183-1.11-1.498-1.11-1.498-.908-.636.069-.623.069-.623 1.004.072 1.532 1.055 1.532 1.055.892 1.566 2.341 1.113 2.91.851.091-.662.35-1.114.636-1.37-2.221-.259-4.555-1.138-4.555-5.063 0-1.118.39-2.033 1.029-2.75-.103-.259-.446-1.3.098-2.711 0 0 .84-.276 2.75 1.051A9.354 9.354 0 0 1 12 6.827a9.35 9.35 0 0 1 2.504.345c1.909-1.327 2.748-1.051 2.748-1.051.546 1.411.202 2.452.1 2.711.64.717 1.028 1.632 1.028 2.75 0 3.935-2.338 4.801-4.566 5.055.359.317.678.941.678 1.896 0 1.369-.012 2.473-.012 2.81 0 .274.18.594.688.493C19.138 20.61 22 16.773 22 12.248 22 6.589 17.523 2 12 2Z" />
                          </svg>
                        )}
                        {profile.id === "linkedin" && (
                          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" />
                            <path d="M7.5 10V17M7.5 7.2V7.3M11.2 17V10M11.2 12.6C11.2 10.9 12.4 9.9 14 9.9C15.6 9.9 16.5 11 16.5 12.8V17" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        {profile.id === "leetcode" && (
                          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z"
                              fill="#ffa116"
                            />
                            <path
                              d="M20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
                              fill="#f8f7ee"
                            />
                          </svg>
                        )}
                        {profile.id === "hackerrank" && (
                          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M12 1.8L20.8 6.9V17.1L12 22.2L3.2 17.1V6.9L12 1.8Z"
                              fill="#2ec866"
                              fillOpacity="0.16"
                              stroke="#2ec866"
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M8.4 7.2V16.8H10.6V13.1H13.4V16.8H15.6V7.2H13.4V10.9H10.6V7.2H8.4Z"
                              fill="#2ec866"
                            />
                          </svg>
                        )}
                        {profile.id === "credly" && (
                          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M12 2C14.8 5.2 18.8 7.5 18.8 13.1C18.8 17.4 15.8 21.5 12 22C8.2 21.5 5.2 17.4 5.2 13.1C5.2 10.2 6.8 7.6 8.4 5.9C8.2 7.5 8.8 8.7 9.9 9.1C9.5 6.4 10.7 3.8 12 2Z"
                              fill="#ff6b00"
                            />
                            <path
                              d="M14.8 13.2C14.8 14.9 13.6 16.4 12 16.7C10.4 16.4 9.2 14.9 9.2 13.2C9.2 11.7 10.3 10.3 12 9.4C13.7 10.3 14.8 11.7 14.8 13.2Z"
                              fill="#f8f7ee"
                            />
                          </svg>
                        )}
                      </span>
                      <span className="coding-card__name">{profile.platform}</span>
                      <span className="coding-card__handle">{profile.handle}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <a
            href="#top"
            className="footer-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("#top");
            }}
          >
            {portfolio.brand}
          </a>

          <p className="footer-meta">
            Full-stack developer
            <span className="meta-dot">·</span>
            {portfolio.location}
          </p>

          <Magnetic strength={0.22}>
            <a
              href="#top"
              className="footer-top-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("#top");
              }}
            >
              Back to top <ArrowUp size={13} strokeWidth={2.2} />
            </a>
          </Magnetic>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
