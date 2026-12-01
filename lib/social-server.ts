/** Server only: reads tokens from environment variables. */
import { social, type Clip } from "./social-config";

const HOUR = { next: { revalidate: 3600 }, signal: undefined as AbortSignal | undefined };
const get = (url: string) => fetch(url, { ...HOUR, signal: AbortSignal.timeout(8000) });

export function youtubeId(link: string): string | null {
  return link.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)?.[1] ?? null;
}

const ytClip = (id: string, title: string): Clip => ({
  id,
  title,
  url: `https://www.youtube.com/watch?v=${id}`,
  thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
});

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&");

export function parseYoutubeFeed(xml: string): Clip[] {
  return xml.split("<entry>").slice(1).flatMap((entry) => {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "";
    return id ? [ytClip(id, decode(title))] : [];
  }).slice(0, 4);
}

export async function getYoutube(): Promise<Clip[]> {
  const featured = social.youtube.featured.flatMap((l) => youtubeId(l) ?? []).slice(0, 4);
  if (featured.length) {
    return Promise.all(featured.map(async (id) => {
      try {
        const r = await get(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`);
        return ytClip(id, r.ok ? (await r.json()).title : "Featured video");
      } catch {
        return ytClip(id, "Featured video");
      }
    }));
  }
  try {
    const key = process.env.YOUTUBE_API_KEY;
    if (key) {
      // a channel's uploads playlist is its ID with "UC" swapped for "UU"
      const list = "UU" + social.youtube.channelId.slice(2);
      const r = await get(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=4&playlistId=${list}&key=${key}`);
      if (r.ok) {
        const data: { items: { snippet: { title: string; resourceId: { videoId: string } } }[] } = await r.json();
        return data.items.map((i) => ytClip(i.snippet.resourceId.videoId, i.snippet.title));
      }
      console.warn("YouTube API returned", r.status);
    }
    const r = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${social.youtube.channelId}`);
    if (r.ok) return parseYoutubeFeed(await r.text());
    console.warn("YouTube feed returned", r.status);
  } catch (e) {
    console.warn("YouTube videos unavailable:", (e as Error).message);
  }
  return [];
}

type Media = { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string };
type Account = { id: string; username?: string };

const FB = "https://graph.facebook.com/v26.0";

/** The academy's username, taken from the profile address in social-config.ts */
const wanted = social.instagram.handle.replace("@", "").toLowerCase();

async function graph<R>(url: string): Promise<R> {
  const r = await get(url);
  const body = await r.json().catch(() => ({}));
  // Meta's message explains the problem and never needs the token printed
  if (!r.ok) throw new Error(`Instagram API returned ${r.status}: ${body?.error?.message ?? "no details"}`);
  return body as R;
}

/** Facebook Login tokens (EA...) reach Instagram through the Facebook Page linked to it. */
async function findLinkedAccount(token: string): Promise<string> {
  const fields = "instagram_business_account{id,username}";
  const matches = (a?: Account) => a?.username?.toLowerCase() === wanted;

  // a Page token answers for its own Page
  const own = await graph<{ instagram_business_account?: Account }>(`${FB}/me?fields=${fields}&access_token=${token}`).catch(() => null);
  if (matches(own?.instagram_business_account)) return own!.instagram_business_account!.id;

  // a user token lists every Page that user manages
  const pages = await graph<{ data: { instagram_business_account?: Account }[] }>(`${FB}/me/accounts?fields=${fields}&limit=100&access_token=${token}`);
  const found = pages.data.map((p) => p.instagram_business_account).find(matches);
  if (!found) throw new Error(`Instagram: this token cannot see @${wanted}. Link that account to a Facebook Page you manage.`);
  return found.id;
}

async function fromApi(rawToken: string): Promise<Clip[]> {
  const token = encodeURIComponent(rawToken);
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink";
  const base = rawToken.startsWith("EA")
    ? `${FB}/${await findLinkedAccount(token)}`
    : "https://graph.instagram.com/me";
  const { data } = await graph<{ data: Media[] }>(`${base}/media?fields=${fields}&limit=25&access_token=${token}`);
  // videos first choice; show other posts only if there are no videos
  const videos = data.filter((m) => m.media_type === "VIDEO");
  return (videos.length ? videos : data).slice(0, 4).map((m) => ({
    id: m.id,
    title: m.caption?.split("\n")[0].slice(0, 90) || "Instagram post",
    url: m.permalink,
    thumb: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
    video: m.media_type === "VIDEO" ? m.media_url : undefined,
  }));
}

export async function getInstagram(): Promise<Clip[]> {
  const local = social.instagram.videos.slice(0, 4).map((v) => ({
    id: v.file,
    title: v.title,
    url: v.link || social.instagram.url,
    video: `/reels/${encodeURIComponent(v.file)}`,
  }));
  if (local.length) return local;

  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (token) {
    try {
      return await fromApi(token);
    } catch (e) {
      console.warn((e as Error).message);
    }
  }
  return social.instagram.featured.flatMap((link, i) => {
    const m = link.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
    return m ? [{ id: m[2], title: `Instagram ${m[1] === "p" ? "post" : "reel"} ${i + 1}`, url: link, embed: `https://www.instagram.com/${m[1]}/${m[2]}/embed` }] : [];
  }).slice(0, 4);
}
