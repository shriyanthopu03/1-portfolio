import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Globe, X } from "lucide-react";
import { useEffect } from "react";
import { portfolio, type ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const websiteUrl = project?.websiteUrl?.trim();
  const githubUrl = project?.githubUrl?.trim() || portfolio.socials.github;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          data-cursor-theme="light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="modal-panel"
            data-lenis-prevent
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`modal-banner project-banner--${project.theme}`}>
              <div className="modal-banner__top">
                <span className="project-banner__eyebrow">
                  {project.number} / {project.category} · {project.year}
                </span>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close project details"
                  onClick={onClose}
                >
                  <X size={16} />
                </button>
              </div>
              <div className="modal-banner__heading">
                <div>
                  <h3 id="project-modal-title">{project.title}</h3>
                  <p>{project.role}</p>
                </div>
                <div className="project-stat-box">
                  <div className="project-stat-box__num">{project.statValue}</div>
                  <div className="project-stat-box__label">{project.statLabel}</div>
                </div>
              </div>
            </div>

            <div className="modal-body">
              <p className="modal-description">{project.description}</p>

              <div className="modal-section">
                <span className="section-eyebrow">Key Highlights</span>
                <ul className="modal-list">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-footer">
                <div className="modal-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="skill-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="modal-actions">
                  {websiteUrl ? (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--forest"
                    >
                      <Globe size={14} /> Website <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span
                      className="btn btn--forest btn--disabled"
                      aria-disabled="true"
                      title="Live website link coming soon"
                    >
                      <Globe size={14} /> Website
                    </span>
                  )}
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-forest"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                    GitHub <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
