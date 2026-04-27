"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { SparklesIcon } from "lucide-react";

import { useControls } from "@/stores/use-controls";
import { cn } from "@/lib/utils";

export { ButtonControlsPanel } from "./controls";

type Ripple = { id: number; x: number; y: number };

let nextRippleId = 1;

export function ButtonDemo() {
  const button = useControls((s) => s.button);
  const buttonRef = React.useRef<HTMLButtonElement | null>(null);

  const [ripples, setRipples] = React.useState<Ripple[]>([]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: button.springStiffness, damping: button.springDamping });
  const sy = useSpring(y, { stiffness: button.springStiffness, damping: button.springDamping });

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!button.magnetic) return;
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * button.magneticStrength);
    y.set((e.clientY - cy) * button.magneticStrength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!button.ripple) return;
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const id = nextRippleId++;
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8">
      <motion.button
        ref={buttonRef}
        onMouseMove={onMouseMove}
        onMouseLeave={reset}
        onClick={onClick}
        whileHover={{ scale: button.hoverScale }}
        whileTap={{ scale: button.pressScale }}
        style={{ x: sx, y: sy }}
        className={cn(
          "relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground",
          "ring-1 ring-primary/20 transition-shadow duration-300",
          button.glow ? "hover:shadow-[0_0_28px_2px_color-mix(in_oklch,var(--primary)_45%,transparent)]" : "",
        )}
      >
        <SparklesIcon className="size-4" />
        <span className="relative z-10">Hover, drag, click</span>
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ opacity: 0.45, scale: 0 }}
              animate={{ opacity: 0, scale: 5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="pointer-events-none absolute size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40"
              style={{ left: r.x, top: r.y }}
            />
          ))}
        </AnimatePresence>
      </motion.button>
      <p className="max-w-xs text-center text-xs text-muted-foreground">
        Move your cursor over the button — when magnetic is on, it follows your pointer. Click to fire a
        ripple.
      </p>
    </div>
  );
}
