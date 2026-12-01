import { NextResponse } from "next/server";
import { getInstagram, getYoutube } from "@/lib/social-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const [youtube, instagram] = await Promise.all([getYoutube(), getInstagram()]);
  // keep good results for an hour; retry sooner if a feed came back empty
  const age = youtube.length && instagram.length ? 3600 : 300;
  return NextResponse.json({ youtube, instagram }, { headers: { "Cache-Control": `public, s-maxage=${age}, stale-while-revalidate=600` } });
}
