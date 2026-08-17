"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TbDots } from "react-icons/tb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// shown at every width
const PRIMARY_LINKS = [
  { href: "/all", label: "All" },
  { href: "/pokemon", label: "Pokémon" },
  { href: "/one-piece", label: "One Piece" },
];

// folded into a dropdown on mobile, shown inline from sm up
const SECONDARY_LINKS = [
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

  const linkClass = (href: string) =>
    `shrink-0 rounded-full px-2 py-1.5 text-sm transition-colors sm:px-3 ${
      pathname === href
        ? "bg-white/10 font-semibold text-white"
        : "text-zinc-400 hover:text-white"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 flex w-full justify-center px-3 pt-3 transition-transform duration-300 sm:px-4 ${
        hidden ? "translate-y-[-150%]" : "translate-y-0"
      }`}
    >
      <nav className="flex items-center gap-0.5 rounded-full border border-white/10 bg-neutral-950/80 px-2 py-2 shadow-lg backdrop-blur-md sm:gap-2 sm:px-3">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-full px-1 py-1 sm:px-2"
          aria-label="Jugin's Vault"
        >
          <Image
            src="/icon0.svg"
            alt=""
            width={22}
            height={22}
            priority
            className="shrink-0"
          />
          <span className="hidden text-sm font-bold text-white sm:inline">
            Jugin&apos;s Vault
          </span>
        </Link>

        {PRIMARY_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className={linkClass(link.href)}>
            {link.label}
          </Link>
        ))}

        {/* inline from sm up, in the dropdown below that */}
        {SECONDARY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hidden sm:inline-block ${linkClass(link.href)}`}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href="/sell"
          className={`shrink-0 rounded-full px-2 py-1.5 text-sm font-bold transition-colors sm:px-3 ${
            pathname === "/sell"
              ? "bg-white/10 text-white"
              : "text-pink-400 hover:text-pink-300"
          }`}
        >
          Sell
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="More categories"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-white sm:hidden"
          >
            <TbDots className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="border-white/10 bg-neutral-950">
            {SECONDARY_LINKS.map((link) => (
              <DropdownMenuItem key={link.href} render={<Link href={link.href} />}>
                {link.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}