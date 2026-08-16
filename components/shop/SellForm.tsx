"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  LIMITS,
  validateSubmission,
  type SellErrors,
} from "@/lib/sell-validation";

const STORAGE_KEY = "juginsvault-sell-draft";

type Status = "idle" | "sending" | "sent" | "failed";

// pull back anything typed before the tab was closed
function loadDraft(): { name: string; cards: string; contact: string } {
  if (typeof window === "undefined") {
    return { name: "", cards: "", contact: "" };
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const draft = JSON.parse(saved);
      return {
        name: draft.name ?? "",
        cards: draft.cards ?? "",
        contact: draft.contact ?? "",
      };
    }
  } catch {
    // corrupt or unavailable storage, start blank
  }
  return { name: "", cards: "", contact: "" };
}


export default function SellForm() {
  const [draft] = useState(loadDraft);
  const [name, setName] = useState(draft.name);
  const [cards, setCards] = useState(draft.cards);
  const [contact, setContact] = useState(draft.contact);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<SellErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failMessage, setFailMessage] = useState("");

  // save on every change so nothing is lost if the tab is closed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, cards, contact }));
    } catch {
      // storage full or blocked
    }
  }, [name, cards, contact]);

  const handleSubmit = async () => {
    const found = validateSubmission({ name, cards, contact });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, cards, contact, website }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFailMessage(data.error ?? "Something went wrong sending that.");
        setStatus("failed");
        return;
      }

      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // nothing to do
      }
      setStatus("sent");
    } catch {
      setFailMessage("Couldn't reach the server. Check your connection.");
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Got it</h1>
        <p className="mt-4 max-w-md text-zinc-400">
          Thanks for getting in touch! I&apos;ll have a look at what you&apos;ve
          got and contact you soon.
        </p>
        <Button
          className="mt-8"
          nativeButton={false}
          render={<Link href="/">Back to the shop</Link>}
        />
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          That didn&apos;t send
        </h1>
        <p className="mt-4 max-w-md text-zinc-400">{failMessage}</p>
        <p className="mt-2 max-w-md text-sm text-zinc-500">
          Nothing you typed has been lost.
        </p>
        <Button className="mt-8" onClick={() => setStatus("idle")}>
          Back to the form
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-4 pb-10">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">
        Sell your cards
      </h1>
      <p className="mt-4 text-zinc-400">
        Got cards, sealed product or comics you want to move? Tell me what
        you&apos;ve got and I&apos;ll come back to you with an offer. I pay a
        fair percentage of market value, depending on the card, its condition
        and how easily it sells.
      </p>

      <div className="mt-10 flex flex-col gap-8">
        {/* name */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-white">
            Your name{" "}
            <span className="font-normal text-zinc-500">(optional)</span>
          </Label>
          <Input
            id="name"
            value={name}
            maxLength={LIMITS.name.max}
            onChange={(e) => setName(e.target.value)}
            placeholder="What should I call you?"
            className="border-white/10 bg-black/40 text-white"
            suppressHydrationWarning
          />
          {errors.name && <p className="text-sm text-red-400">{errors.name}</p>}
        </div>

        {/* description */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="cards" className="text-white">
            What are you selling?
          </Label>

          <p className="text-sm text-zinc-400">
            If you know exactly what you have, list the card name followed by
            its set number:
          </p>
          <div className="border-l-2 border-pink-400/40 pl-4">
            <p className="font-mono text-xs leading-relaxed text-zinc-500">
              Charizard 004/102
              <br />
              Nami OP08-106
              <br />
              Gardevoir ex 348/190
            </p>
          </div>
          <p className="text-sm text-zinc-400">
            A rough description is fine too, something like &quot;2 binders of
            vintage cards&quot; or &quot;job lot of marvel comics&quot;.
          </p>

          <Textarea
            id="cards"
            value={cards}
            maxLength={LIMITS.cards.max}
            onChange={(e) => setCards(e.target.value)}
            rows={8}
            placeholder="List your cards, or describe what you've got..."
            className="border-white/10 bg-black/40 text-white"
            suppressHydrationWarning
          />
          <div className="flex items-center justify-between gap-4">
            {errors.cards ? (
              <p className="text-sm text-red-400">{errors.cards}</p>
            ) : (
              <span />
            )}
            <p suppressHydrationWarning className="shrink-0 text-xs text-zinc-500">
              {cards.length} / {LIMITS.cards.max}
            </p>
          </div>
        </div>

        {/* contact */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact" className="text-white">
            How can I reach you?
          </Label>
          <p className="text-sm text-zinc-400">
            Email, Discord, Instagram or X, whatever suits you.
          </p>
          <Input
            id="contact"
            value={contact}
            maxLength={LIMITS.contact.max}
            onChange={(e) => setContact(e.target.value)}
            placeholder="you@example.com"
            className="border-white/10 bg-black/40 text-white"
            suppressHydrationWarning
          />
          {errors.contact && (
            <p className="text-sm text-red-400">{errors.contact}</p>
          )}
        </div>

        {/* honeypot, hidden from real users and skipped when tabbing */}
        <div aria-hidden className="pointer-events-none absolute left-[-9999px]">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            suppressHydrationWarning
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={status === "sending"}
          className="w-full sm:w-auto sm:self-start"
        >
          {status === "sending" ? "Sending..." : "Send it over"}
        </Button>
      </div>
    </div>
  );
}