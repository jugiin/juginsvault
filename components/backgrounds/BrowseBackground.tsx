"use client";

import { usePathname } from "next/navigation";
import LightRays from "@/components/backgrounds/LightRays";

// one colour per category route, falling back to brand pink
const COLORS: Record<string, string> = {
  "/pokemon": "#ffcb05",
  "/one-piece": "#ff4d4d",
  "/comics": "#4d9fff",
  "/other": "#b47aff",
  "/all": "#f67afe",
  "/sell": "#2ae859",
};

export default function BrowseBackground() {
  const pathname = usePathname();
  const color = COLORS[pathname] ?? "#f67afe";

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <LightRays
        raysOrigin="top-center"
        raysColor={color}
        raysSpeed={1}
        lightSpread={0.5}
        rayLength={3}
        followMouse={false}
        mouseInfluence={0}
        noiseAmount={0.1}
        distortion={0.05}
      />
    </div>
  );
}