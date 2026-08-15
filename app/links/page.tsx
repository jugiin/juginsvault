import Image from "next/image";
import { Button } from "@/components/ui/button";
import { links } from "@/lib/links";
import { SiTwitch, SiYoutube, SiDiscord, SiTiktok, SiX } from "react-icons/si";
import { GridScan } from '@/components/backgrounds/GridScan';
import ShareButton from "@/components/links/ShareButton";

const ICON_MAP = {
  SiTwitch,
  SiYoutube,
  SiDiscord,
  SiTiktok,
  SiX,
};

export default function Links() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-neutral-950">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <GridScan
          sensitivity={0.55}
          lineThickness={3}
          linesColor="#44e82e"
          scanColor="#FF9FFC"
          scanOpacity={0}
          gridScale={0.1}
          lineStyle="solid"
          lineJitter={0.15}
          scanDirection="forward"
          noiseIntensity={0}
          scanGlow={0}
          scanSoftness={0}
          scanDuration={0.5}
          scanDelay={0}
          scanOnClick={false}
        />
      </div>
        {/* CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 pt-4 pb-12 sm:pt-6 sm:pb-16">

        {/* Profile card */}
        <div className="relative w-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-6 flex flex-col items-center">
          <ShareButton />

          {/* Profile picture */}
          <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/10 sm:h-28 sm:w-28">
            <Image
              src="/profile.webp"
              alt="Jugin"
              fill
              sizes="(max-width: 768px) 96px, 112px"
              className="object-cover"
              priority
            />
          </div>

          {/* Heading */}
          <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Jugin 
          </h1>

          {/* Description */}
          <p className="mt-1 text-sm text-zinc-400 sm:text-base">
            Gamer, Streamer, Catcher of fish.
          </p>

          {/* Icon row */}
          <div className="mt-4 flex gap-3">
            {links
              .filter((link) =>
                ["Twitch", "Main Channel", "Discord", "Tiktok"].includes(link.meta)
              )
              .map((link) => {
                const Icon = ICON_MAP[link.icon as keyof typeof ICON_MAP];
                return (
                  <a
                    key={link.meta}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.meta}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-150"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                  </a>
                );
              })}
          </div>
        </div>

        {/* Links list */}
        <div className="mt-4 flex w-full flex-col gap-3">
          {links.map((link) => {
            const Icon = ICON_MAP[link.icon as keyof typeof ICON_MAP];

            return (
              <Button
                nativeButton={false}
                key={link.meta}
                variant="outline"
                className="h-auto w-full rounded-xl border-white/10 bg-black/40 backdrop-blur-sm py-5 text-white hover:bg-black/55 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
                render={
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5">
                    <span className="flex shrink-0 items-center">
                      {Icon && <Icon className="h-6 w-6" />}
                    </span>
                    <span className="flex-1 text-center text-base font-semibold">{link.label}</span>
                  </a>
                }
              >
              </Button>
            );
          })}
        </div>
      </div>
    </main>
  );
}