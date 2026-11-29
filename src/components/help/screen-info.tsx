"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, CircleCheckIcon, InfoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { helpForPath } from "@/lib/help/screens";
import { openHelpGuide } from "./help-events";

/**
 * Small (i) button shown next to every page title. Explains what the screen is
 * for and what can be done on it. Content lives in `src/lib/help/screens.ts`.
 */
export function ScreenInfo() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const help = helpForPath(pathname);
  if (!help) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground hover:text-foreground"
          aria-label={`About this screen: ${help.title}`}
          title="About this screen"
        >
          <InfoIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <InfoIcon className="size-4 text-primary" /> {help.title}
          </DialogTitle>
          <DialogDescription>{help.purpose}</DialogDescription>
        </DialogHeader>

        <section>
          <h3 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">What you can do here</h3>
          <ul className="grid gap-2">
            {help.actions.map((a) => (
              <li key={a.label} className="rounded-lg border bg-muted/30 px-3 py-2">
                <p className="font-medium">{a.label}</p>
                <p className="text-muted-foreground">{a.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {help.tips && help.tips.length > 0 && (
          <section className="rounded-lg bg-primary/5 px-3 py-2.5">
            <h3 className="mb-1.5 flex items-center gap-1.5 text-xs font-medium tracking-wider text-primary uppercase">
              <CircleCheckIcon className="size-3.5" /> Good to know
            </h3>
            <ul className="grid list-disc gap-1 pl-4 text-muted-foreground">
              {help.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        {help.guideStep && (
          <DialogFooter>
            <Button variant="outline" onClick={() => {
                setOpen(false);
                openHelpGuide(help.guideStep);
              }}>
              <BookOpen /> Where this fits in the full process
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
