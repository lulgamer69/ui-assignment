"use client";

import { useEffect } from "react";

export default function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-motion-ready")) return;

    function enter() {
      if (root.hasAttribute("data-motion-ready")) root.dataset.entered = "";
    }

    // Start the navbar, title and posters on the same frame, even on a cold reload.
    const posters = document.querySelectorAll("#hero-poster-track [data-primary-slide] img");
    const initialImages = Array.from(posters, image => image.decode());
    const entranceTimeout = window.setTimeout(enter, 900);
    Promise.allSettled([...initialImages, document.fonts.ready]).then(() => {
      window.clearTimeout(entranceTimeout);
      enter();
    });

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const image = target.querySelector("img[data-reveal-image]") ??
          (target instanceof HTMLImageElement ? target : null);
        const reveal = () => target.setAttribute("data-revealed", "");
        if (image) image.decode().then(reveal, reveal);
        else reveal();
      }
    }, { threshold: 0 });

    document.querySelectorAll("[data-reveal]").forEach(group => observer.observe(group));
    return () => {
      window.clearTimeout(entranceTimeout);
      observer.disconnect();
    };
  }, []);

  return null;
}
