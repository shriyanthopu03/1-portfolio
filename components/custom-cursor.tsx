import { useEffect, useRef, useState } from "react";

const DOT_COUNT = 14;

export function CustomCursor() {
  const dotsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const points = Array.from({ length: DOT_COUNT }, () => ({
      x: target.x,
      y: target.y,
    }));

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = e.target instanceof Element ? e.target : null;
      setHover(
        el?.closest("a, button, input, textarea, [role='button']") !== null,
      );
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      let leadX = target.x;
      let leadY = target.y;

      for (let i = 0; i < DOT_COUNT; i++) {
        const pt = points[i];
        const ease = i === 0 ? 0.48 : 0.36;
        pt.x += (leadX - pt.x) * ease;
        pt.y += (leadY - pt.y) * ease;

        const node = dotsRef.current[i];
        if (node) {
          node.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
        }

        leadX = pt.x;
        leadY = pt.y;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`dot-trail-layer ${visible ? "is-visible" : ""} ${hover ? "is-hover" : ""}`}
    >
      {Array.from({ length: DOT_COUNT }).map((_, i) => {
        const t = i / (DOT_COUNT - 1);
        const size = 14 - t * 10.5;
        const opacity = 1 - t * 0.84;

        return (
          <span
            key={i}
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            className={`dot-trail__item ${i === 0 ? "dot-trail__head" : ""}`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              backgroundColor:
                i < 4 ? "#e6fb00" : i < 9 ? "#ffd100" : "#d6a199",
              boxShadow:
                i === 0
                  ? "0 0 18px rgba(230, 251, 0, 0.9), 0 0 6px rgba(255, 255, 255, 0.7)"
                  : i < 5
                    ? "0 0 10px rgba(230, 251, 0, 0.45)"
                    : "none",
            }}
          />
        );
      })}
    </div>
  );
}
