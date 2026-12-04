"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function TimelineScroll({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft >= max - 1 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const overflow = !(edges.start && edges.end);

  return (
    <div
      className="about-timeline-wrap"
      data-overflow={overflow || undefined}
      data-at-start={edges.start || undefined}
      data-at-end={edges.end || undefined}
    >
      <div
        ref={ref}
        className="about-timeline-scroll"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      {overflow && (
        <div className="timeline-nav">
          <button
            type="button"
            aria-label="Étapes précédentes"
            disabled={edges.start}
            onClick={() => scroll(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Étapes suivantes"
            disabled={edges.end}
            onClick={() => scroll(1)}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
