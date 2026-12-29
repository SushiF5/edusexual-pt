import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimitWithInfo } from "@/lib/rateLimit";
import { headers } from "next/headers";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const TelegramSchema = z.object({
  name: z.string().max(100).optional(),
  question: z.string().trim().min(1, "A pergunta é obrigatória").max(2000),
  audience: z.enum(["criancas", "jovens", "adultos"]),
});

export async function POST(req: Request) {
  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = checkRateLimitWithInfo(ip, 5, 60000);
    if (!rl.allowed) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429, headers: { "Retry-After": String(Math.ceil((rl.retryAfterMs || 60000) / 1000)) } });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    const parsed = TelegramSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return NextResponse.json({ error: "Validation failed", details: errors }, { status: 422 });
    }

    const { name, question, audience } = parsed.data;
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.warn("Telegram env vars not configured — question was not sent.");
      return NextResponse.json(
        { error: "Serviço temporariamente indisponível. Tenta novamente mais tarde." },
        { status: 503 }
      );
    }

    const audienceLabels: Record<string, string> = {
      criancas: "Crianças (6-12)",
      jovens: "Jovens (12-25)",
      adultos: "Adultos (Pais/Educadores)",
    };

    const displayName = name?.trim() || "Anónimo";

    const text = [
      "📩 <b>Nova Pergunta Anónima</b>",
      "",
      `👤 Nome: ${escapeHtml(displayName)}`,
      `🎯 Perfil: ${escapeHtml(audienceLabels[audience] || audience)}`,
      "❓ Pergunta:",
      escapeHtml(question.trim()),
    ].join("\n");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    let res: Response;
    try {
      res = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
          }),
        }
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!res.ok) {
      const err = await res.text();
      console.error("Telegram API error:", err);
      return NextResponse.json(
        { error: "Failed to send message" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API Error sending telegram message:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
