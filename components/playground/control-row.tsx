"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

type SliderConfig = {
  type: "slider";
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format?: (n: number) => string;
  onChange: (value: number) => void;
};

type SwitchConfig = {
  type: "switch";
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

type SelectConfig<T extends string> = {
  type: "select";
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
};

export type ControlConfig = SliderConfig | SwitchConfig | SelectConfig<string>;

export function ControlRow(props: ControlConfig) {
  const id = React.useId();

  if (props.type === "slider") {
    return (
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor={id} className="text-xs">
            {props.label}
          </Label>
          <span className="text-xs tabular-nums text-muted-foreground">
            {props.format ? props.format(props.value) : props.value}
          </span>
        </div>
        <Slider
          id={id}
          value={[props.value]}
          min={props.min}
          max={props.max}
          step={props.step}
          onValueChange={(v) => {
            const next = Array.isArray(v) ? v[0] : v;
            if (typeof next === "number") props.onChange(next);
          }}
        />
      </div>
    );
  }

  if (props.type === "switch") {
    return (
      <div className="flex items-center justify-between">
        <Label htmlFor={id} className="text-xs">
          {props.label}
        </Label>
        <Switch id={id} checked={props.value} onCheckedChange={props.onChange} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs">
        {props.label}
      </Label>
      <Select
        value={props.value}
        onValueChange={(v) => {
          if (typeof v === "string") props.onChange(v);
        }}
      >
        <SelectTrigger id={id} className="h-8 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {props.options.map((o) => (
            <SelectItem key={o.value} value={o.value} className="text-xs">
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
