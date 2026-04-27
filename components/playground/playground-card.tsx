import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type PlaygroundCardProps = {
  title: string;
  description?: string;
  preview: React.ReactNode;
  controls: React.ReactNode;
  previewClassName?: string;
};

export function PlaygroundCard({
  title,
  description,
  preview,
  controls,
  previewClassName,
}: PlaygroundCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <Separator />
      <CardContent className="grid grid-cols-1 gap-0 p-0 md:grid-cols-[1fr_280px]">
        <div
          className={cn(
            "relative flex min-h-[280px] items-center justify-center overflow-hidden bg-muted/30 p-6",
            previewClassName,
          )}
        >
          {preview}
        </div>
        <div className="border-t border-border bg-card/40 p-4 md:border-t-0 md:border-l">
          <div className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Controls
          </div>
          <div className="flex flex-col gap-4">{controls}</div>
        </div>
      </CardContent>
    </Card>
  );
}
