"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollStagger({
  as: Group = "div",
  className,
  children,
}: {
  as?: "div" | "ul";
  className?: string;
  children: ReactNode;
}) {
  const group = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!group.current || !("IntersectionObserver" in window)) return;

    const items = group.current.querySelectorAll<HTMLElement>(":scope > [data-scroll-item]");
    const observer = new IntersectionObserver((entries) => {
      let index = 0;

      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        const item = entry.target as HTMLElement;
        item.style.setProperty("--scroll-stagger-delay", `${Math.min(index, 4) * 55}ms`);
        item.classList.add("scroll-item-entered");
        observer.unobserve(item);
        index++;
      }
    }, { threshold: 0.12 });

    for (const item of items) {
      // Leave content that was already on screen alone.
      if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Group ref={(element: HTMLElement | null) => { group.current = element; }} className={className}>
      {children}
    </Group>
  );
}
