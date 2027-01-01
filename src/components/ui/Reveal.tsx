"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Slides content up as it scrolls into view. The server renders it visible, so
 * crawlers, no-JS visitors and reduced-motion users never get hidden content.
 */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "hidden"
      ? "opacity-0 translate-y-12"
      : state === "shown"
        ? "opacity-100 translate-y-0 transition-[opacity,transform] duration-700 ease-out"
        : "";

  return (
    <div ref={ref} className={`${motion} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
