"use client";

import * as React from "react";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { transitionFromMode } from "@/lib/motion-presets";
import { useControls } from "@/stores/use-controls";
import type { OverlayDirection, OverlayKind } from "@/stores/use-controls";
import { cn } from "@/lib/utils";

export { OverlayControlsPanel } from "./controls";

function offsetFor(direction: OverlayDirection): { x?: number; y?: number; scale?: number } {
  switch (direction) {
    case "top":
      return { y: -40 };
    case "bottom":
      return { y: 40 };
    case "left":
      return { x: -40 };
    case "right":
      return { x: 40 };
    case "scale":
      return { scale: 0.92 };
  }
}

export function OverlayDemo() {
  const overlay = useControls((s) => s.overlay);
  const setOverlay = useControls((s) => s.setOverlay);
  const [open, setOpen] = React.useState(false);
  const [toastId, setToastId] = React.useState<number | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const trigger = () => {
    if (overlay.kind === "toast") {
      setToastId((id) => (id ?? 0) + 1);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastId(null), 2200);
      return;
    }
    setOpen(true);
  };

  React.useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const transition: Transition = transitionFromMode(
    overlay.enterMode,
    overlay.duration,
    overlay.springName,
  );

  const exitTransition: Transition = overlay.symmetricExit
    ? transition
    : { duration: Math.min(0.2, overlay.duration), ease: [0.4, 0, 1, 1] };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4">
      <Tabs
        value={overlay.kind}
        onValueChange={(v) => {
          setOverlay("kind", v as OverlayKind);
          setOpen(false);
        }}
      >
        <TabsList>
          <TabsTrigger value="dialog">Dialog</TabsTrigger>
          <TabsTrigger value="sheet">Sheet</TabsTrigger>
          <TabsTrigger value="toast">Toast</TabsTrigger>
        </TabsList>
      </Tabs>
      <Button onClick={trigger} variant="outline">
        Open {overlay.kind}
      </Button>

      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
        <AnimatePresence>
          {open && overlay.kind !== "toast" ? (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: `blur(${overlay.blur}px)` }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={transition}
              onClick={() => setOpen(false)}
              className="pointer-events-auto absolute inset-0 bg-black/40"
            />
          ) : null}

          {open && overlay.kind === "dialog" ? (
            <DialogPanel
              key="dialog"
              direction={overlay.direction}
              transition={transition}
              exitTransition={exitTransition}
              onClose={() => setOpen(false)}
            />
          ) : null}

          {open && overlay.kind === "sheet" ? (
            <SheetPanel
              key="sheet"
              direction={overlay.direction}
              transition={transition}
              exitTransition={exitTransition}
              onClose={() => setOpen(false)}
            />
          ) : null}

          {toastId !== null ? (
            <ToastPanel
              key={`toast-${toastId}`}
              direction={overlay.direction}
              transition={transition}
              exitTransition={exitTransition}
              onDismiss={() => setToastId(null)}
            />
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

type PanelProps = {
  direction: OverlayDirection;
  transition: Transition;
  exitTransition: Transition;
  onClose?: () => void;
  onDismiss?: () => void;
};

function DialogPanel({ direction, transition, exitTransition, onClose }: PanelProps) {
  const offset = offsetFor(direction);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, ...offset }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        exit={{ opacity: 0, ...offset, transition: exitTransition }}
        transition={transition}
        className="pointer-events-auto w-full max-w-xs rounded-xl border bg-popover p-4 text-popover-foreground shadow-xl"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium">Confirm action</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              This is a sample dialog driven by the overlay controls.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 -mt-1 rounded p-1 text-muted-foreground hover:bg-accent"
            aria-label="Close"
          >
            <XIcon className="size-3.5" />
          </button>
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <Button size="sm" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={onClose}>
            Confirm
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

function SheetPanel({ direction, transition, exitTransition, onClose }: PanelProps) {
  const sideClass = (() => {
    switch (direction) {
      case "left":
        return "left-0 top-0 h-full w-64 rounded-l-none rounded-r-xl";
      case "top":
        return "top-0 left-0 w-full rounded-t-none rounded-b-xl";
      case "bottom":
        return "bottom-0 left-0 w-full rounded-b-none rounded-t-xl";
      case "right":
      case "scale":
      default:
        return "right-0 top-0 h-full w-64 rounded-r-none rounded-l-xl";
    }
  })();

  const enterOffset = (() => {
    if (direction === "scale") return { x: "100%" };
    if (direction === "top") return { y: "-100%" };
    if (direction === "bottom") return { y: "100%" };
    if (direction === "left") return { x: "-100%" };
    return { x: "100%" };
  })();

  return (
    <motion.div
      initial={{ opacity: 0, ...enterOffset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, ...enterOffset, transition: exitTransition }}
      transition={transition}
      className={cn(
        "pointer-events-auto absolute border bg-popover p-4 text-popover-foreground shadow-xl",
        sideClass,
      )}
    >
      <div className="flex items-start justify-between">
        <h3 className="text-sm font-medium">Side sheet</h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1 text-muted-foreground hover:bg-accent"
          aria-label="Close"
        >
          <XIcon className="size-3.5" />
        </button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Slides in from the configured edge. Try swapping direction on the right.
      </p>
    </motion.div>
  );
}

function ToastPanel({ direction, transition, exitTransition, onDismiss }: PanelProps) {
  const enterOffset = (() => {
    if (direction === "scale") return { scale: 0.92 };
    if (direction === "top") return { y: -16 };
    if (direction === "left") return { x: -16 };
    if (direction === "right") return { x: 16 };
    return { y: 16 };
  })();

  return (
    <motion.div
      initial={{ opacity: 0, ...enterOffset }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, ...enterOffset, transition: exitTransition }}
      transition={transition}
      className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-lg"
    >
      <span className="size-1.5 rounded-full bg-emerald-500" />
      Saved successfully.
      <button
        type="button"
        onClick={onDismiss}
        className="ml-2 rounded p-0.5 text-muted-foreground hover:bg-accent"
        aria-label="Dismiss"
      >
        <XIcon className="size-3" />
      </button>
    </motion.div>
  );
}
