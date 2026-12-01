import type { T } from "./content";

export const social = {
  youtube: {
    url: "https://www.youtube.com/@StylishEnglishacademy",
    channelId: "UCSL91ORuiHKUhFvFMdLKqaQ",
    handle: "@StylishEnglishacademy",
    /** Leave empty to show the 4 latest uploads. Or paste up to 4 video links to feature them. */
    featured: [] as string[],
  },
  instagram: {
    url: "https://www.instagram.com/stylishenglishacademy/",
    handle: "@stylishenglishacademy",
    /**
     * Your own video files in public/assets/reel. No API key needed; these take priority.
     * Change the titles to match your videos.
     * "link" is optional: the same reel's address on Instagram.
     */
    videos: [
      { file: "vid1.mp4", title: "Spoken English practice" },
      { file: "vid2.mp4", title: "Public speaking session" },
      { file: "vid3.mp4", title: "Classroom moments" },
    ] as { file: string; title: string; link?: string }[],
    /** Paste up to 4 post or reel links. Used when there are no videos and no INSTAGRAM_ACCESS_TOKEN. */
    featured: [] as string[],
  },
};

export type Clip = {
  id: string;
  title: string;
  url: string;
  thumb?: string;
  /** iframe player address */
  embed?: string;
  /** direct video file (Instagram API) */
  video?: string;
};

export type Feed = { youtube: Clip[]; instagram: Clip[] };

const t = (en: string, ta: string): T => ({ en, ta });
export const socialText = {
  title: t("Watch and follow", "பாருங்கள், பின்தொடருங்கள்"),
  intro: t("Swipe through the cards and tap the front one to play.", "அட்டைகளை நகர்த்தி, முன்னால் உள்ளதைத் தொட்டு இயக்கவும்."),
  play: t("Play", "இயக்கு"),
  show: t("Show", "காட்டு"),
  previous: t("Previous", "முந்தையது"),
  next: t("Next", "அடுத்தது"),
  pause: t("Pause", "நிறுத்து"),
  rotateHint: t("Drag the phone to turn it.", "தொலைபேசியைத் திருப்ப இழுக்கவும்."),
  straighten: t("Face front", "நேராக்கு"),
  follow: t("Follow", "பின்தொடர்"),
  like: t("Like", "விருப்பம்"),
  comment: t("Comment on Instagram", "இன்ஸ்டாகிராமில் கருத்திடவும்"),
  share: t("Share", "பகிர்"),
  open: t("Open on Instagram", "இன்ஸ்டாகிராமில் திற"),
  soundOn: t("Turn sound on", "ஒலியை இயக்கு"),
  soundOff: t("Mute", "ஒலியை நிறுத்து"),
  loading: t("Loading", "ஏற்றப்படுகிறது"),
  emptyYt: t("See our lessons on YouTube.", "எங்கள் பாடங்களை யூடியூபில் பாருங்கள்."),
  emptyIg: t("See academy moments on Instagram.", "அகாடமி தருணங்களை இன்ஸ்டாகிராமில் பாருங்கள்."),
  openYt: t("Open YouTube channel", "யூடியூப் சேனலைத் திற"),
  openIg: t("Open Instagram page", "இன்ஸ்டாகிராம் பக்கத்தைத் திற"),
};
