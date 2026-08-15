import { NextRequest, NextResponse } from "next/server";
import { validateSubmission, type SellSubmission } from "@/lib/sell-validation";

// reject anything larger than this.
const MAX_BODY_BYTES = 8_000;

const DISCORD_FIELD_LIMIT = 1024;

const WEBHOOK_USERNAME = "Jugin's Vault";

const RATE_LIMIT = { max: 3, windowMs: 60 * 60 * 1000 };

const submissions = new Map<string, number[]>();

// forwards a client ip from caddy.
function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT.windowMs
  );

  if (recent.length >= RATE_LIMIT.max) {
    submissions.set(ip, recent);
    return true;
  }

  recent.push(now);
  submissions.set(ip, recent);

  // stop the map growing forever.
  if (submissions.size > 5000) {
    for (const [key, times] of submissions) {
      if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) {
        submissions.delete(key);
      }
    }
  }

  return false;
}

function truncate(value: string, limit: number): string {
  return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
}

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.DISCORD_SELL_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("DISCORD_SELL_WEBHOOK_URL is not set");
    return NextResponse.json(
      { error: "Submissions aren't available right now." },
      { status: 500 }
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "That's too long." }, { status: 413 });
  }

  let body: SellSubmission;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // if a user fills this honeypot field we know they are a bot.
  // Return a success so bots dont know they've triggered anything.
  const isBot = Boolean(body.website);

  const errors = validateSubmission(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "You've sent a few already. Try again later." },
      { status: 429 }
    );
  }

  const name = body.name?.trim();
  const honeypot = body.website?.trim();

  const discordPayload = {
    username: WEBHOOK_USERNAME,
    // Blocks every discord mention in an embed.
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: isBot ? "⚠️ SUSPECTED BOT" : "NEW BUY ORDER",
        color: isBot ? 0x808080 : 0xf67afe,
        fields: [
          {
            name: "Description",
            value: truncate(body.cards.trim(), DISCORD_FIELD_LIMIT),
          },
          {
            name: "Contact",
            value: truncate(`**${body.contact.trim()}**`, DISCORD_FIELD_LIMIT),
          },
          ...(name
            ? [
                {
                  name: "Name",
                  value: truncate(name, DISCORD_FIELD_LIMIT),
                  inline: true,
                },
              ]
            : []),
          { name: "IP", value: ip, inline: true },
          ...(honeypot
            ? [
                {
                  name: "Honeypot",
                  value: truncate(honeypot, DISCORD_FIELD_LIMIT),
                },
              ]
            : []),
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordPayload),
    });

    if (!res.ok) {
      console.error(`Discord webhook failed (${res.status}): ${await res.text()}`);
      return NextResponse.json(
        { error: "Couldn't send that. Please try again." },
        { status: 502 }
      );
    }
  } catch (e) {
    console.error("Discord webhook error:", e);
    return NextResponse.json(
      { error: "Couldn't send that. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}