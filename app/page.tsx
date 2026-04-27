import Link from "next/link";

import { ButtonControlsPanel, ButtonDemo } from "@/components/demos/button";
import { ChatControlsPanel, ChatDemo } from "@/components/demos/chat";
import { InputControlsPanel, InputDemo } from "@/components/demos/input";
import { OverlayControlsPanel, OverlayDemo } from "@/components/demos/overlay";
import { PlaygroundCard } from "@/components/playground/playground-card";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            UI Animation Playground
          </h1>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Tweak the controls on each card to feel out easings, springs, and entrance choreography.
            Built with Next.js, shadcn/ui, and Motion.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="https://motion.dev/"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            motion.dev
          </Link>
          <Link
            href="https://ui.shadcn.com/"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            shadcn/ui
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PlaygroundCard
          title="LLM chat window"
          description="Streaming bubbles, typing dots, and scroll-stick that releases on user scroll."
          preview={<ChatDemo />}
          controls={<ChatControlsPanel />}
        />
        <PlaygroundCard
          title="Button hover & press"
          description="Magnetic pull, spring-driven scale, ripple, and a soft glow on hover."
          preview={<ButtonDemo />}
          controls={<ButtonControlsPanel />}
        />
        <PlaygroundCard
          title="Input field interactions"
          description="Floating label, animated focus ring, shake-on-error, success check draw-in."
          preview={<InputDemo />}
          controls={<InputControlsPanel />}
        />
        <PlaygroundCard
          title="Overlays: dialog, sheet, toast"
          description="Same controls, three surfaces. Compare entrance directions and easings side-by-side."
          preview={<OverlayDemo />}
          controls={<OverlayControlsPanel />}
          previewClassName="min-h-[320px]"
        />
      </main>

      <footer className="pt-2 text-center text-xs text-muted-foreground">
        Drop a new demo into <code className="font-mono">components/demos/&lt;name&gt;</code> and
        register it in <code className="font-mono">app/page.tsx</code>.
      </footer>
    </div>
  );
}
