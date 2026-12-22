"use client";

import { Children, cloneElement, useLayoutEffect, useRef, useState } from "react";
import styles from "./CurvedCarousel.module.css";

const advanceDelay = 3000;
const heroCopies = [0, 1, 2];
const foundationCopies = [0, 1, 2, 3];

export default function CurvedCarousel({ children, id, label, className, advanceBy = 1, showProgress = false }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const viewport = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const row = viewport.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover)");
    let interval;
    let scrollIdle;
    const hasScrollEnd = "onscrollend" in row;
    let scrolling = false;
    let touching = false;
    let lastResize = -Infinity;

    function slideStep() {
      // Read the native snap distance only when a slide settles or advances.
      return row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    }

    function onResize() {
      lastResize = performance.now();
    }

    function settle() {
      scrolling = false;
      if (performance.now() - lastResize < 150) return;
      const step = slideStep();
      if (!step) return;

      const index = Math.round(row.scrollLeft / step);
      const current = (index % count + count) % count;
      if (showProgress) setActive(current);

      // Reset to the identical middle copy after the user or autoplay crosses the seam.
      if (index < count || index >= count * 2) {
        row.scrollTo({ left: (count + current) * step, behavior: "instant" });
      }
    }

    function onScroll() {
      scrolling = true;
      if (!hasScrollEnd) {
        window.clearTimeout(scrollIdle);
        scrollIdle = window.setTimeout(settle, 120);
      }
    }

    function advance() {
      if (performance.now() - lastResize < 250 || document.hidden || reducedMotion.matches || touching || scrolling
        || row.matches(":focus-visible") || (hover.matches && row.matches(":hover"))) return;

      const step = slideStep();
      if (!step) return;
      const index = Math.round(row.scrollLeft / step);
      row.scrollTo({ left: (index + advanceBy) * step, behavior: "smooth" });
    }

    function startTouch() { touching = true; }
    function endTouch() { touching = false; }

    row.scrollTo({ left: count * slideStep(), behavior: "instant" });
    window.addEventListener("resize", onResize, { passive: true });

    // Only run the three-second timer while the carousel is in view.
    const visibility = new IntersectionObserver(([entry]) => {
      window.clearInterval(interval);
      if (entry.isIntersecting) interval = window.setInterval(advance, advanceDelay);
    });
    visibility.observe(row);

    row.addEventListener("scroll", onScroll, { passive: true });
    row.addEventListener("scrollend", settle);
    row.addEventListener("touchstart", startTouch, { passive: true });
    row.addEventListener("touchend", endTouch);
    row.addEventListener("touchcancel", endTouch);

    return () => {
      visibility.disconnect();
      window.removeEventListener("resize", onResize);
      window.clearInterval(interval);
      window.clearTimeout(scrollIdle);
      row.removeEventListener("scroll", onScroll);
      row.removeEventListener("scrollend", settle);
      row.removeEventListener("touchstart", startTouch);
      row.removeEventListener("touchend", endTouch);
      row.removeEventListener("touchcancel", endTouch);
    };
  }, [advanceBy, count, showProgress]);

  return (
    <div id={id} className={`${styles.carousel} ${className}`} data-enter={showProgress ? "" : undefined}>
      <div className={styles.frame} data-reveal={showProgress ? undefined : ""}>
        <div ref={viewport} className={styles.viewport} role="region" aria-label={label} tabIndex={0}>
          {(showProgress ? heroCopies : foundationCopies).map(copy => slides.map((slide, index) => (
            <div className={styles.slide} key={`${copy}-${index}`} data-primary-slide={copy === 1 ? "" : undefined} aria-hidden={copy === 1 ? undefined : true}>
              {copy === 1 ? slide : cloneElement(slide, { loading: showProgress ? "eager" : "lazy", fetchPriority: undefined, alt: "" })}
            </div>
          )))}
          <div className={styles.curve} data-carousel-ellipse aria-hidden="true" />
        </div>
      </div>
      {showProgress && (
        <div className={styles.progress} aria-hidden="true">
          {[0, 1, 2].map(segment => (
            <span key={segment} data-active={segment === Math.floor(active * 3 / count)} />
          ))}
        </div>
      )}
    </div>
  );
}
