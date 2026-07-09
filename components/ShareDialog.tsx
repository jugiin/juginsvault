"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SiX, SiWhatsapp } from "react-icons/si";
import { TbLink, TbDots, TbCheck } from "react-icons/tb";

const SHARE_URL = "https://links.juginsvault.com";
const SHARE_TITLE = "Jugin's Links";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return typeof navigator !== "undefined" && !!navigator.share;
}

function getServerSnapshot() {
  return false; // navigator doesn't exist during server render
}

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ShareDialog({ open, onOpenChange }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const canNativeShare = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(SHARE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleX = () => {
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(SHARE_URL)}&text=${encodeURIComponent(SHARE_TITLE)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleWhatsapp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${SHARE_TITLE} ${SHARE_URL}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title: SHARE_TITLE, url: SHARE_URL });
    } catch {
      // user cancelled, do nothing
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-neutral-900 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="text-center">Share Jugin&apos;s Links</DialogTitle>
        </DialogHeader>

        <div className="flex justify-center gap-4 py-4">
          <button onClick={handleCopy} className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              {copied ? <TbCheck className="h-5 w-5" /> : <TbLink className="h-5 w-5" />}
            </div>
            <span className="text-xs">{copied ? "Copied" : "Copy Link"}</span>
          </button>

          <button onClick={handleX} className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <SiX className="h-5 w-5" />
            </div>
            <span className="text-xs">X</span>
          </button>

          <button onClick={handleWhatsapp} className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <SiWhatsapp className="h-5 w-5" />
            </div>
            <span className="text-xs">WhatsApp</span>
          </button>

          {canNativeShare && (
            <button onClick={handleNativeShare} className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <TbDots className="h-5 w-5" />
              </div>
              <span className="text-xs">More</span>
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}