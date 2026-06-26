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
    icon: "SiTwitch",
  },
  {
    label: "Main Channel",
    href: "https://www.youtube.com/@juginlive",
    meta: "YT Channel",
    icon: "SiYoutube",
  },
  {
    label: "Discord",
    href: "https://discord.gg/n7DRK5NA9j",
    meta: "Discord",
    icon: "SiDiscord",
  },
  {
    label: "Tiktok",
    href: "https://www.tiktok.com/@juginclips",
    meta: "Tiktok",
    icon: "SiTiktok",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/juginlive",
    meta: "IG",
    icon: "SiInstagram",
  },
    {
    label: "X",
    href: "https://x.com/intent/follow?screen_name=jug1n",
    meta: "X",
    icon: "SiX",
  },
  {
    label: "VOD Channel",
    href: "https://www.youtube.com/@juginVODs",
    meta: "VOD Channel",
    icon: "SiYoutube",
  },
  {
    label: "SoundCloud",
    href: "https://soundcloud.com/juginlive",
    meta: "SoundCloud",
    icon: "SiSoundcloud",
  },
]