"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { transitionFromMode } from "@/lib/motion-presets";
import { useControls } from "@/stores/use-controls";
import { cn } from "@/lib/utils";

import { pickResponse } from "./sample";

export { ChatControlsPanel } from "./controls";

type Message = {
  id: number;
  author: "user" | "assistant";
  text: string;
  streaming: boolean;
};

const initialMessages: Message[] = [
  { id: 0, author: "assistant", text: "Hi! Ask me anything about UI animation.", streaming: false },
];

let nextId = 1;

export function ChatDemo() {
  const chat = useControls((s) => s.chat);
  const [messages, setMessages] = React.useState<Message[]>(initialMessages);
  const [draft, setDraft] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const [stickToBottom, setStickToBottom] = React.useState(true);
  const scrollerRef = React.useRef<HTMLDivElement | null>(null);
  const streamRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  React.useEffect(() => {
    return () => {
      if (streamRef.current) clearInterval(streamRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (!stickToBottom) return;
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, thinking, stickToBottom]);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setStickToBottom(distanceFromBottom < 24);
  };

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    setStickToBottom(true);

    const userId = nextId++;
    setMessages((m) => [...m, { id: userId, author: "user", text, streaming: false }]);

    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      const reply = pickResponse(userId);
      const assistantId = nextId++;
      setMessages((m) => [...m, { id: assistantId, author: "assistant", text: "", streaming: true }]);

      const tokens = reply.split(/(\s+)/);
      let i = 0;
      const intervalMs = Math.max(20, Math.round(1000 / chat.tokensPerSecond));
      if (streamRef.current) clearInterval(streamRef.current);
      streamRef.current = setInterval(() => {
        i += 1;
        const next = tokens.slice(0, i).join("");
        setMessages((m) =>
          m.map((msg) =>
            msg.id === assistantId ? { ...msg, text: next, streaming: i < tokens.length } : msg,
          ),
        );
        if (i >= tokens.length) {
          if (streamRef.current) clearInterval(streamRef.current);
          streamRef.current = null;
        }
      }, intervalMs);
    }, 350);
  };

  return (
    <div className="flex h-full w-full max-w-md flex-col overflow-hidden rounded-lg border bg-background shadow-sm">
      <div className="flex items-center justify-between border-b px-3 py-2 text-xs text-muted-foreground">
        <span>Chat</span>
        <span className="tabular-nums">{chat.tokensPerSecond} tok/s</span>
      </div>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="flex max-h-[260px] min-h-[200px] flex-1 flex-col gap-2 overflow-y-auto p-3"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}
          {thinking ? <TypingDots key="typing" amplitude={chat.dotAmplitude} /> : null}
        </AnimatePresence>
      </div>
      <form
        className="flex items-center gap-2 border-t p-2"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
          className="h-8 text-sm"
        />
        <Button type="submit" size="icon" className="size-8" aria-label="Send">
          <SendIcon className="size-3.5" />
        </Button>
      </form>
    </div>
  );
}

function Bubble({ message }: { message: Message }) {
  const chat = useControls((s) => s.chat);
  const isUser = message.author === "user";

  const initial: { opacity: number; y?: number; x?: number; scale?: number } = { opacity: 0 };
  if (chat.axis === "y") initial.y = 12;
  if (chat.axis === "x") initial.x = isUser ? 12 : -12;
  if (chat.axis === "scale") initial.scale = 0.92;

  return (
    <motion.div
      layout
      initial={initial}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4 }}
      transition={transitionFromMode(chat.enterMode, chat.duration, chat.springName)}
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-snug shadow-sm",
          isUser
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm bg-muted text-foreground",
        )}
      >
        {message.text || (message.streaming ? "…" : null)}
      </div>
    </motion.div>
  );
}

function TypingDots({ amplitude }: { amplitude: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-muted px-3 py-2"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block size-1.5 rounded-full bg-muted-foreground"
          animate={{ y: [0, -amplitude, 0] }}
          transition={{ duration: 0.9, ease: "easeInOut", repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </motion.div>
  );
}
