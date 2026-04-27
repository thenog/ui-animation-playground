"use client";

import * as React from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CodeSnippet({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = React.useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={cn("relative overflow-hidden rounded-md border bg-muted/40", className)}>
      <Button
        variant="ghost"
        size="icon"
        onClick={onCopy}
        className="absolute right-1.5 top-1.5 size-7 text-muted-foreground hover:text-foreground"
        aria-label="Copy code"
      >
        {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
      </Button>
      <pre className="overflow-x-auto p-3 pr-10 font-mono text-[11px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
