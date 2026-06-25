export interface SocialLink {
  label: string;
  href: string;
  meta: string;
  icon: string; //placeholder
}

export const links: SocialLink[] = [
  {
    label: "Twitch",
    href: "https://twitch.tv/juginlive",
    meta: "Twitch Channel",
    icon: "twitch",
  },
  {
    label: "Main Channel",
    href: "https://www.youtube.com/@juginlive",
    meta: "YT Channel",
    icon: "youtube",
  },
  {
    label: "Discord",
    href: "https://discord.gg/n7DRK5NA9j",
    meta: "Discord",
    icon: "discord",
  },
  {
    label: "Tiktok",
    href: "https://www.tiktok.com/@juginclips",
    meta: "Tiktok",
    icon: "tiktok",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/juginlive",
    meta: "IG",
    icon: "instagram",
  },
    {
    label: "X",
    href: "https://x.com/intent/follow?screen_name=jug1n",
    meta: "X",
    icon: "twitter",
  },
  {
    label: "VOD Channel",
    href: "https://www.youtube.com/@juginVODs",
    meta: "VOD Channel",
    icon: "youtube",
  },
  {
    label: "SoundCloud",
    href: "https://soundcloud.com/juginlive",
    meta: "SoundCloud",
    icon: "soundcloud",
  },
]