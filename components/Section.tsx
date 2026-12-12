"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DottedUnderline } from "./dotted-underline";

import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Section() {
  const pathname = usePathname();

  const navlinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
  ] as const;

  return (
    <div className="px-2  flex justify-between items-center">
      <nav aria-label="Main navigation" className="flex gap-4">
        {navlinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
            className={cn(
              "group relative inline-flex items-center transition-colors",
              isActivePath(pathname, item.href)
                ? "text-neutral-900 dark:text-neutral-100"
                : "text-muted-foreground hover:text-neutral-700 dark:hover:text-neutral-300 active:text-neutral-900",
            )}
          >
            {item.label}
            <DottedUnderline
              className={cn(
                "mask-x-from-90% transition-opacity duration-300",
                isActivePath(pathname, item.href)
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100",
              )}
            />
          </Link>
        ))}
      </nav>
      <div>
        <AnimatedThemeToggler/>
      </div>
    </div>
  );
}
