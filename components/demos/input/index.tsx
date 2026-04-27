"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useControls } from "@/stores/use-controls";
import { cn } from "@/lib/utils";

export { InputControlsPanel } from "./controls";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(rule: "required" | "min6" | "email", value: string): string | null {
  if (rule === "required") {
    return value.trim().length === 0 ? "Required" : null;
  }
  if (rule === "min6") {
    return value.trim().length < 6 ? "Must be at least 6 characters" : null;
  }
  return emailRe.test(value.trim()) ? null : "Enter a valid email";
}

export function InputDemo() {
  const input = useControls((s) => s.input);
  const [value, setValue] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);
  const [shakeKey, setShakeKey] = React.useState(0);

  const filled = value.length > 0;
  const labelFloated = focused || filled;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(input.rule, value);
    if (err) {
      setError(err);
      setSuccess(false);
      setShakeKey((k) => k + 1);
      return;
    }
    setError(null);
    setSuccess(true);
  };

  React.useEffect(() => {
    setError(null);
    setSuccess(false);
  }, [input.rule]);

  return (
    <form onSubmit={onSubmit} className="flex h-full w-full max-w-sm flex-col items-stretch gap-3">
      <motion.div
        key={shakeKey}
        animate={
          shakeKey > 0
            ? { x: [0, -input.shakeDistance, input.shakeDistance, -input.shakeDistance, 0] }
            : { x: 0 }
        }
        transition={{ duration: input.shakeDuration, ease: "easeInOut" }}
        className="relative"
      >
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
            if (success) setSuccess(false);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "peer block w-full bg-transparent px-3 pb-2 pt-5 text-sm outline-none",
            input.ringStyle === "full"
              ? "rounded-md border border-input focus:border-ring"
              : "border-b border-input",
            error ? "border-destructive" : "",
          )}
        />
        {input.labelStyle === "float" ? (
          <motion.label
            initial={false}
            animate={{
              y: labelFloated ? -10 : 8,
              scale: labelFloated ? 0.82 : 1,
              color: error
                ? "var(--destructive)"
                : focused
                  ? "var(--ring)"
                  : "var(--muted-foreground)",
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-none absolute left-3 top-1/2 origin-left -translate-y-1/2 select-none text-sm"
          >
            Email address
          </motion.label>
        ) : (
          <label className="pointer-events-none absolute left-3 top-1.5 text-[10px] uppercase tracking-wide text-muted-foreground">
            Email address
          </label>
        )}
        {input.ringStyle === "underline" ? (
          <motion.span
            aria-hidden
            initial={false}
            animate={{ scaleX: focused ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className={cn(
              "pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left",
              error ? "bg-destructive" : "bg-ring",
            )}
          />
        ) : null}
        <AnimatePresence>
          {success ? (
            <motion.svg
              key="check"
              viewBox="0 0 24 24"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-emerald-500"
            >
              <motion.path
                d="M5 12.5l4.5 4.5L19 7"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
              />
            </motion.svg>
          ) : null}
        </AnimatePresence>
      </motion.div>
      <div className="flex items-center justify-between">
        <AnimatePresence mode="wait" initial={false}>
          {error ? (
            <motion.span
              key={error}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-xs text-destructive"
            >
              {error}
            </motion.span>
          ) : success ? (
            <motion.span
              key="ok"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-1 text-xs text-emerald-500"
            >
              <CheckIcon className="size-3" /> Looks good
            </motion.span>
          ) : (
            <span className="text-xs text-muted-foreground">Submit to validate.</span>
          )}
        </AnimatePresence>
        <Button type="submit" size="sm" className="h-7 text-xs">
          Submit
        </Button>
      </div>
    </form>
  );
}
