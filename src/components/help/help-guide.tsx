"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, BookOpen, ChevronDownIcon, InfoIcon, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { GUIDE_STAGES, STOCK_RULES, type GuideStep } from "@/lib/help/guide";
import type { BusinessSettings } from "@/lib/types";
import { cn } from "@/lib/utils";
import { OPEN_GUIDE_EVENT, openHelpGuide } from "./help-events";

const FLOW = ["Add items", "Buy", "Make", "Sell", "Get paid", "Track"];

/** Step numbers run on across stages: 1, 2, 3… */
const STEP_NUMBER = new Map(GUIDE_STAGES.flatMap((s) => s.steps).map((step, i) => [step.id, i + 1]));

/**
 * The full "how it all works" guide, opened from the Help button at the bottom left
 * or from any screen's (i) dialog. Rendered once in the app layout.
 */
export function HelpGuide({ settings }: { settings: BusinessSettings }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const scrollTo = useRef<string | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const step = (e as CustomEvent<{ step?: string }>).detail?.step ?? null;
      setExpanded(step);
      scrollTo.current = step;
      setOpen(true);
    };
    window.addEventListener(OPEN_GUIDE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_GUIDE_EVENT, onOpen);
  }, []);

  // Bring the requested step into view once the sheet has rendered.
  useEffect(() => {
    if (!open || !scrollTo.current) return;
    const id = scrollTo.current;
    scrollTo.current = null;
    const t = window.setTimeout(() => document.getElementById(`guide-step-${id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 150);
    return () => window.clearTimeout(t);
  }, [open, expanded]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="gap-0 p-0 data-[side=left]:w-full data-[side=left]:sm:max-w-md">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-base">
            <BookOpen className="size-4 text-primary" /> How Velqora works
          </SheetTitle>
          <SheetDescription>
            The full journey from buying materials to getting paid. Follow the steps in order the first time — tap any step to see how.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <ol className="mb-5 flex flex-wrap items-center gap-1 text-xs" aria-label="The process at a glance">
            {FLOW.map((f, i) => (
              <li key={f} className="flex items-center gap-1">
                <span className="rounded-full bg-muted px-2 py-0.5 font-medium">{f}</span>
                {i < FLOW.length - 1 && <ArrowRight className="size-3 text-muted-foreground" aria-hidden />}
              </li>
            ))}
          </ol>

          {GUIDE_STAGES.map((stage) => (
            <section key={stage.title} className="mb-5">
              <h3 className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{stage.title}</h3>
              <p className="mb-2 text-xs text-muted-foreground">{stage.description}</p>
              <ol className="grid gap-2">
                {stage.steps.map((step) => (
                    <GuideStepCard
                      key={step.id}
                      number={STEP_NUMBER.get(step.id) ?? 0}
                      step={step}
                      enabled={!step.module || Boolean(settings[step.module])}
                      expanded={expanded === step.id}
                      onToggle={() => setExpanded((cur) => (cur === step.id ? null : step.id))}
                      onNavigate={() => setOpen(false)}
                    />
                ))}
              </ol>
            </section>
          ))}

          <section className="rounded-xl border p-4">
            <h3 className="mb-3 flex items-center gap-2 font-medium">
              <Package className="size-4 text-primary" /> When does stock change?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-1 flex items-center gap-1 text-xs font-medium text-success">
                  <ArrowUp className="size-3.5" /> Goes up
                </p>
                <ul className="grid list-disc gap-0.5 pl-4 text-xs text-muted-foreground">
                  {STOCK_RULES.up.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
              <div>
                <p className="mb-1 flex items-center gap-1 text-xs font-medium text-destructive">
                  <ArrowDown className="size-3.5" /> Goes down
                </p>
                <ul className="grid list-disc gap-0.5 pl-4 text-xs text-muted-foreground">
                  {STOCK_RULES.down.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Drafts, planned batches and purchases that haven&apos;t been received never change stock. Every change is listed in Inventory → Stock history.
            </p>
          </section>

          <p className="mt-4 flex items-start gap-1.5 text-xs text-muted-foreground">
            <InfoIcon className="mt-0.5 size-3.5 shrink-0" /> Tip: every screen has an <InfoIcon className="inline size-3" aria-label="info" /> button next to its title that explains that screen.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function GuideStepCard({
  number,
  step,
  enabled,
  expanded,
  onToggle,
  onNavigate,
}: {
  number: number;
  step: GuideStep;
  enabled: boolean;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `guide-panel-${step.id}`;
  return (
    <li id={`guide-step-${step.id}`} className={cn("scroll-mt-4 rounded-xl border", expanded && "border-primary/40 bg-primary/[0.03]")}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left"
      >
        <span
          className={cn(
            "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular",
            enabled ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
          )}
        >
          {number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5 font-medium">
            {step.title}
            {step.optional && <span className="rounded bg-muted px-1.5 text-[10px] font-normal text-muted-foreground">Optional</span>}
            {!enabled && <span className="rounded bg-muted px-1.5 text-[10px] font-normal text-muted-foreground">Turned off</span>}
          </span>
          <span className="block text-xs text-muted-foreground">{step.summary}</span>
        </span>
        <ChevronDownIcon className={cn("mt-1 size-4 shrink-0 text-muted-foreground transition-transform", expanded && "rotate-180")} />
      </button>

      {expanded && (
        <div id={panelId} className="grid gap-3 px-3 pb-3 pl-12">
          <ol className="grid list-decimal gap-1 pl-4 text-sm">
            {step.how.map((h) => <li key={h}>{h}</li>)}
          </ol>
          {step.stock && (
            <p className="flex items-start gap-1.5 rounded-lg bg-muted/50 px-2.5 py-1.5 text-xs">
              <Package className="mt-0.5 size-3.5 shrink-0 text-primary" /> {step.stock}
            </p>
          )}
          {enabled ? (
            <Button asChild size="sm" className="justify-self-start">
              <Link href={step.href} onClick={onNavigate}>
                {step.linkLabel} <ArrowRight />
              </Link>
            </Button>
          ) : (
            <p className="text-xs text-muted-foreground">
              This feature is turned off for your business.{" "}
              <Link href="/settings" onClick={onNavigate} className="font-medium text-primary underline-offset-4 hover:underline">
                Turn it on in Settings → Features
              </Link>
              .
            </p>
          )}
        </div>
      )}
    </li>
  );
}

/** Full-width Help button for the bottom of the desktop sidebar. */
export function SidebarHelpButton() {
  return (
    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" onClick={() => openHelpGuide()}>
      <BookOpen /> Help &amp; guide
    </Button>
  );
}

/** Floating Help button at the bottom left on small screens, where the sidebar is hidden. */
export function FloatingHelpButton() {
  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="fixed bottom-4 left-4 z-40 rounded-full shadow-md lg:hidden"
      aria-label="Help & guide"
      onClick={() => openHelpGuide()}
    >
      <BookOpen />
    </Button>
  );
}
