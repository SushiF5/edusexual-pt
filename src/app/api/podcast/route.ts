import { NextResponse } from "next/server";
import { Episode } from "@/types";
import { checkRateLimitWithInfo } from "@/lib/rateLimit";
import { headers } from "next/headers";

const RSS_URL = "https://anchor.fm/s/111d0d7cc/podcast/rss";

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n >= 32 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
    });
}

function safeHttpUrl(raw: string | undefined): string {
  if (!raw) return "";
  const decoded = decodeEntities(raw.trim());
  try {
    const parsed = new URL(decoded);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : "";
  } catch {
    return "";
  }
}

function parseRSS(xml: string): Episode[] {
  const items: Episode[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match: RegExpExecArray | null;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];

    const titleMatch = block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/);
    const descMatch = block.match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/);
    const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
    const dateMatch = block.match(/<pubDate>(.*?)<\/pubDate>/);
    const durationMatch = block.match(/<itunes:duration>(.*?)<\/itunes:duration>/);
    const episodeMatch = block.match(/<itunes:episode>(.*?)<\/itunes:episode>/);
    const seasonMatch = block.match(/<itunes:season>(.*?)<\/itunes:season>/);
    const imageMatch = block.match(/<itunes:image[^>]*href="([^"]+)"[^>]*\/?>/);
    const audioMatch = block.match(/<enclosure[^>]*url="([^"]+)"[^>]*\/?>/);
    const guidMatch = block.match(/<guid[^>]*>(.*?)<\/guid>/);

    const audioUrl = safeHttpUrl(audioMatch?.[1]);
    if (titleMatch && audioUrl) {
      let description = descMatch ? decodeEntities(descMatch[1]).replace(/<[^>]*>/g, "").trim() : "";
      if (description.length > 200) description = description.slice(0, 197) + "...";

      const episodeNum = episodeMatch ? parseInt(episodeMatch[1], 10) : NaN;
      const seasonNum = seasonMatch ? parseInt(seasonMatch[1], 10) : NaN;
      const imageUrl = safeHttpUrl(imageMatch?.[1]);

      items.push({
        title: decodeEntities(titleMatch[1].trim()),
        description,
        link: safeHttpUrl(linkMatch?.[1]),
        pubDate: dateMatch ? dateMatch[1].trim() : "",
        duration: durationMatch ? durationMatch[1].trim() : "",
        episode: Number.isFinite(episodeNum) ? episodeNum : null,
        season: Number.isFinite(seasonNum) ? seasonNum : null,
        image: imageUrl || null,
        audioUrl,
        guid: guidMatch ? decodeEntities(guidMatch[1].trim()) : audioUrl,
      });
    }
  }

  return items;
}

export async function GET() {
  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = checkRateLimitWithInfo(ip, 15, 60000);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": String(Math.ceil((rl.retryAfterMs || 60000) / 1000)) } });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    let res: Response;
    try {
      res = await fetch(RSS_URL, {
        next: { revalidate: 900 },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch RSS" }, { status: 502 });
    }

    const xml = await res.text();
    const episodes = parseRSS(xml);

    return NextResponse.json(
      { episodes },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("API Error fetching podcast:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
