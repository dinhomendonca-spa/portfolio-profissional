"use client";

import { useEffect } from "react";

export default function ScrollAnimation() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const elements = document.querySelectorAll<HTMLElement>(
      "main section[data-reveal='true']"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add("reveal-visible");
            element.classList.remove("reveal-hidden");
          }
        });
      },
      {
        threshold: 0.08,
      }
    );

    requestAnimationFrame(() => {
      elements.forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight) {
          element.classList.add("reveal-hidden");
        }

        observer.observe(element);
      });
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}