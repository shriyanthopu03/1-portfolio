import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { lazy, Suspense, useRef, useState } from "react";
import type { MouseEvent } from "react";

const PortraitScene = lazy(() =>
  import("./hero-scene").then(({ PortraitScene: Scene }) => ({ default: Scene })),
);

export function PortraitCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(36);
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const imgScale = useMotionValue(1);

  const springRX = useSpring(rotateX, { stiffness: 210, damping: 20, mass: 0.6 });
  const springRY = useSpring(rotateY, { stiffness: 210, damping: 20, mass: 0.6 });
  const springImgX = useSpring(imgX, { stiffness: 180, damping: 20 });
  const springImgY = useSpring(imgY, { stiffness: 180, damping: 20 });
  const springScale = useSpring(imgScale, { stiffness: 240, damping: 22 });

  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.42), rgba(255, 238, 130, 0.14) 38%, transparent 68%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * 18);
    rotateX.set(-(py - 0.5) * 15);
    imgX.set((px - 0.5) * 10);
    imgY.set((py - 0.5) * 7);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    imgScale.set(1.045);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    imgX.set(0);
    imgY.set(0);
    imgScale.set(1);
    glareX.set(50);
    glareY.set(36);
  };

  return (
    <motion.div
      className="portrait-float-wrap"
      animate={{
        y: [0, -11, 0],
        rotate: [-0.8, 0.8, -0.8],
      }}
      transition={{
        duration: 5.4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Animated rotating golden halo behind portrait */}
      <div className={`portrait-halo ${hovered ? "is-hovered" : ""}`} aria-hidden="true" />

      {/* Outer subtle pulsing ring */}
      <motion.div
        className="portrait-pulse-ring"
        aria-hidden="true"
        animate={{
          scale: [1, 1.035, 1],
          opacity: [0.28, 0.55, 0.28],
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        ref={cardRef}
        className={`portrait-card ${hovered ? "is-hovered" : ""}`}
        data-cursor="portrait"
        data-cursor-label="HEY! 👋"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.965 }}
        style={{
          rotateX: springRX,
          rotateY: springRY,
          transformPerspective: 950,
        }}
      >
        <Suspense fallback={null}>
          <PortraitScene />
        </Suspense>

        {/* Interactive diagonal glossy sheen sweep */}
        <motion.div
          className="portrait-card__sheen"
          aria-hidden="true"
          animate={{ x: ["-130%", "150%"] }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            repeatDelay: 2.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Cursor-tracked radial glare spotlight */}
        <motion.div className="portrait-card__glare" style={{ background: glareBg }} />

        <motion.div
          className="portrait-card__media"
          style={{ x: springImgX, y: springImgY, scale: springScale }}
        >
          <img
            src="/shriyan-portrait.jpg"
            alt="Stylized 3D portrait illustration of Shriyan Thopu"
            className="portrait-card__image"
            draggable={false}
          />
        </motion.div>

        {/* Subtle golden edge vignette */}
        <div className="portrait-card__frame" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}
