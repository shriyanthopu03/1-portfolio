import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";
import type { MouseEvent } from "react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);

  const springRX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, ${
    project.theme === "sage"
      ? "rgba(255, 255, 255, 0.38)"
      : project.theme === "terracotta"
        ? "rgba(255, 224, 194, 0.18)"
        : "rgba(180, 232, 240, 0.16)"
  }, transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 6.5);
    rotateX.set(-(py - 0.5) * 6.5);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    spotX.set(50);
    spotY.set(35);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      className="project-card"
      data-cursor="view"
      data-cursor-label="VIEW ↗"
      data-cursor-theme="light"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformPerspective: 950,
      }}
      whileTap={{ scale: 0.985 }}
    >
      <div className={`project-banner project-banner--${project.theme}`}>
        <motion.div className="project-banner__spotlight" style={{ background: spotlight }} />
        <div className="project-banner__grid" aria-hidden="true" />

        <div className="project-banner__eyebrow">
          <span>{project.number}</span>
          <span className="eyebrow-slash">/</span>
          <span>{project.category}</span>
        </div>

        <div className="project-banner__main">
          <div className="project-banner__title-group">
            <h3>{project.bannerTitleLines.join(" ")}</h3>
            <p>{project.bannerSubtitle}</p>
          </div>

          <div className="project-stat-box">
            <div className="project-stat-box__num">
              <span
                className="count-up"
                data-count-target={project.statNumber}
                data-count-suffix={project.statSuffix}
              >
                {project.statValue}
              </span>
            </div>
            <div className="project-stat-box__label">{project.statLabel}</div>
          </div>
        </div>

        <div className="project-banner__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="banner-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card__body">
        <h4>{project.title}</h4>
        <p>{project.description}</p>
      </div>
    </motion.button>
  );
}
