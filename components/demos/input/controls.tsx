"use client";

import { ControlRow } from "@/components/playground/control-row";
import { useControls } from "@/stores/use-controls";

export function InputControlsPanel() {
  const input = useControls((s) => s.input);
  const setInput = useControls((s) => s.setInput);

  return (
    <>
      <ControlRow
        type="select"
        label="Label style"
        value={input.labelStyle}
        options={[
          { value: "float", label: "Floating" },
          { value: "inline", label: "Inline (static)" },
        ]}
        onChange={(v) => setInput("labelStyle", v as typeof input.labelStyle)}
      />
      <ControlRow
        type="select"
        label="Ring style"
        value={input.ringStyle}
        options={[
          { value: "full", label: "Full border" },
          { value: "underline", label: "Underline grow" },
        ]}
        onChange={(v) => setInput("ringStyle", v as typeof input.ringStyle)}
      />
      <ControlRow
        type="select"
        label="Validation"
        value={input.rule}
        options={[
          { value: "required", label: "Required" },
          { value: "min6", label: "Min 6 chars" },
          { value: "email", label: "Email format" },
        ]}
        onChange={(v) => setInput("rule", v as typeof input.rule)}
      />
      <ControlRow
        type="slider"
        label="Shake distance"
        value={input.shakeDistance}
        min={2}
        max={20}
        step={1}
        format={(n) => `${n}px`}
        onChange={(v) => setInput("shakeDistance", v)}
      />
      <ControlRow
        type="slider"
        label="Shake duration"
        value={input.shakeDuration}
        min={0.15}
        max={1}
        step={0.05}
        format={(n) => `${n.toFixed(2)}s`}
        onChange={(v) => setInput("shakeDuration", v)}
      />
    </>
  );
}
