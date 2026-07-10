import Image from "next/image";
import { Button } from "@/components/ui/button";
import { links } from "@/lib/links";
import { SiTwitch, SiYoutube, SiDiscord, SiTiktok, SiInstagram, SiX, SiSoundcloud } from "react-icons/si";
import { GridScan } from '@/components/GridScan';
import ShareButton from "@/components/ShareButton";

const ICON_MAP = {
  SiTwitch,
  SiYoutube,
  SiDiscord,
  SiTiktok,
  SiInstagram,
  SiX,
  SiSoundcloud,
};

export default function Links() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <GridScan
          sensitivity={0.5}
          lineThickness={2.5}
          linesColor="#44e82e"
          scanColor="#FF9FFC"
          scanOpacity={0.5}
          gridScale={0.11}
          lineStyle="solid"
          lineJitter={0.07}
          scanDirection="pingpong"
          noiseIntensity={0}
          scanGlow={0.8}
          scanSoftness={2}
          scanDuration={3.5}
          scanDelay={2}
          scanOnClick={false}
          enableGyro={true}
        />
      </div>
        {/* CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 py-12 sm:py-16">

        {/* Profile card */}
        <div className="relative w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col items-center">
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
            Streamer | Developer | Angler
          </p>

          {/* Icon row */}
          <div className="mt-4 flex gap-3">
            {links
              .filter((link) =>
                ["Twitch", "Main Channel", "Discord", "Tiktok"].includes(link.label)
              )
              .map((link) => {
                const Icon = ICON_MAP[link.icon as keyof typeof ICON_MAP];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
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
                key={link.label}
                variant="outline"
                className="relative h-auto w-full justify-center border-white/10 bg-white/5 py-3 text-white hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
                render={
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <span className="absolute left-4 flex items-center">
                      {Icon && <Icon className="h-5 w-5" />}
                    </span>
                    <span className="text-sm font-medium">{link.label}</span>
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