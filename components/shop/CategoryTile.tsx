"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

interface CategoryTileProps {
  href: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
}

export default function CategoryTile({
  href,
  label,
  imageSrc,
  imageAlt,
}: CategoryTileProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [transform, setTransform] = useState("");
  const [glare, setGlare] = useState({ x: "50%", y: "50%", opacity: 0 });
  const [hovered, setHovered] = useState(false);

  // lean the card toward the cursor, and move the glare highlight to match
  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y - rect.height / 2) / 12;
    const rotateY = (rect.width / 2 - x) / 12;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`
    );
    setGlare({
      x: `${(x / rect.width) * 100}%`,
      y: `${(y / rect.height) * 100}%`,
      opacity: 0.18,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlare({ x: "50%", y: "50%", opacity: 0 });
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      aria-label={label}
      className="group relative block aspect-5/7 w-full"
      style={{
        transform,
        // snappy while tracking the cursor, slower easing back on exit
        transition: hovered ? "transform 80ms linear" : "transform 400ms ease-out",
      }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 shadow-lg">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority
          className="object-cover transition-[filter] duration-300 group-hover:blur-[3px] max-[1024px]:blur-[3px]"
        />

        {/* darkening layer, always on below 1024px so the label stays readable on touch */}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/50 max-[1024px]:bg-black/50" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-[1024px]:opacity-100 sm:text-xl">
            {label}
          </span>
        </div>

        {/* a soft highlight that follows the cursor, like light glare on a card */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${glare.x} ${glare.y}, rgba(255,255,255,${glare.opacity}), transparent 55%)`,
            opacity: glare.opacity,
          }}
        />
      </div>
    </Link>
  );
}