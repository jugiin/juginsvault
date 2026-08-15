"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "/all", label: "All" },
  { href: "/pokemon", label: "Pokémon" },
  { href: "/one-piece", label: "One Piece" },
  { href: "/comics", label: "Comics" },
  { href: "/other", label: "Other" },
];

// ignore tiny scroll movements so the bar doesn't flicker
const SCROLL_THRESHOLD = 10;

export default function ShopNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      if (Math.abs(diff) < SCROLL_THRESHOLD) return;

      // always show near the top of the page
      setHidden(y > 80 && diff > 0);
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-white/10 bg-neutral-950/80 backdrop-blur-md transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-3 sm:gap-2">
        <Link
          href="/"
          className="mr-2 shrink-0 text-sm font-bold text-white sm:mr-4 sm:text-base"
        >
          Jugin&apos;s Vault
        </Link>

        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                active
                  ? "bg-white/10 font-semibold text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
