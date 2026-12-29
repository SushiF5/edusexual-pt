import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { checkRateLimitWithInfo } from "@/lib/rateLimit";
import { generateDynamicLayout } from "@/lib/stitch";

const StitchPromptSchema = z.object({
  prompt: z.string().trim().min(1, "Prompt is required").max(2000),
});

export async function POST(req: Request) {
  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = checkRateLimitWithInfo(ip, 5, 60000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Try again later." },
        { status: 429, headers: { "Retry-After": String(Math.ceil((rl.retryAfterMs || 60000) / 1000)) } }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    const parsed = StitchPromptSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const result = await generateDynamicLayout(parsed.data.prompt);

    return NextResponse.json(result);
  } catch (error) {
    console.error("API Error generating layout:", error);
    return NextResponse.json({ error: "Failed to generate layout" }, { status: 500 });
  }
}
