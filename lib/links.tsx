import {ReactNode} from "react";

export interface SocialLink {
  label: ReactNode;
  href: string;
  meta: string;
  icon: string; //placeholder
}

export const links: SocialLink[] = [
  {
    label: (
      <>
        Watch my <span className="font-extrabold text-pink-400">TWITCH</span> stream pls
      </>
    ),
    href: "https://twitch.tv/juginlive",
    meta: "Twitch",
    icon: "SiTwitch",
  },
  {
    label: (
      <>
        Subscribe for banger <span className="font-extrabold text-green-400">YT</span> content
      </>
    ),
    href: "https://www.youtube.com/@juginlive",
    meta: "Main Channel",
    icon: "SiYoutube",
  },
  {
    label: (
      <>
        Join the <span className="font-extrabold text-pink-400">DISCORD</span> we really funny
      </>
    ),
    href: "https://discord.gg/n7DRK5NA9j",
    meta: "Discord",
    icon: "SiDiscord",
  },
  {
    label: (
      <>
        Follow my <span className="font-extrabold text-green-400">TIKTOK</span> for Jugin clips
      </>
    ),
    href: "https://www.tiktok.com/@juginclips",
    meta: "Tiktok",
    icon: "SiTiktok",
  },
  {
    label: (
      <>
        I sometimes post silly things on <span className="font-extrabold text-pink-400">X</span>
      </>
    ),
    href: "https://x.com/intent/follow?screen_name=jug1n",
    meta: "X",
    icon: "SiX",
  },
  {
    label: (
      <>
        Missed a stream? watch <span className="font-extrabold text-green-400">VODs</span> here
      </>
    ),
    href: "https://www.youtube.com/@juginVODs",
    meta: "VOD Channel",
    icon: "SiYoutube",
  },
];