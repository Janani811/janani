"use client";

import { useEffect } from "react";

// Paints in every [data-paint] element as it scrolls into view. Only hides what is still below the
// screen, so nothing flashes and the page is complete without JavaScript.
export const PaintOn = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-paint]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const el = target as HTMLElement;
          el.dataset.paint = "go";
          el.addEventListener("animationend", () => { el.dataset.paint = ""; }, { once: true });
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of waiting) {
      el.dataset.paint = "wait";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of waiting) el.dataset.paint = "";
    };
  }, []);
  return null;
};
