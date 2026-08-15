"use client";

import { useState } from "react";
import { TbShare2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import ShareDialog from "@/components/links/ShareDialog";

export default function ShareButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label="Share"
        className="absolute top-4 right-4 rounded-full border-white/10 bg-white/10 text-white hover:bg-white/20"
      >
        <TbShare2 />
      </Button>

      <ShareDialog open={open} onOpenChange={setOpen} />
    </>
  );
}