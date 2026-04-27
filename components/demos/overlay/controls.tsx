"use client";

import { ControlRow } from "@/components/playground/control-row";
import { useControls } from "@/stores/use-controls";

export function OverlayControlsPanel() {
  const overlay = useControls((s) => s.overlay);
  const setOverlay = useControls((s) => s.setOverlay);

  return (
    <>
      <ControlRow
        type="select"
        label="Direction"
        value={overlay.direction}
        options={[
          { value: "top", label: "From top" },
          { value: "right", label: "From right" },
          { value: "bottom", label: "From bottom" },
          { value: "left", label: "From left" },
          { value: "scale", label: "Center scale" },
        ]}
        onChange={(v) => setOverlay("direction", v as typeof overlay.direction)}
      />
      <ControlRow
        type="select"
        label="Enter mode"
        value={overlay.enterMode}
        options={[
          { value: "spring", label: "Spring" },
          { value: "easeOut", label: "ease-out" },
          { value: "easeOutExpo", label: "ease-out-expo" },
          { value: "easeOutBack", label: "ease-out-back" },
          { value: "easeInOut", label: "ease-in-out" },
        ]}
        onChange={(v) => setOverlay("enterMode", v as typeof overlay.enterMode)}
      />
      {overlay.enterMode === "spring" ? (
        <ControlRow
          type="select"
          label="Spring preset"
          value={overlay.springName}
          options={[
            { value: "gentle", label: "Gentle" },
            { value: "wobbly", label: "Wobbly" },
            { value: "stiff", label: "Stiff" },
            { value: "slow", label: "Slow" },
          ]}
          onChange={(v) => setOverlay("springName", v as typeof overlay.springName)}
        />
      ) : (
        <ControlRow
          type="slider"
          label="Duration"
          value={overlay.duration}
          min={0.1}
          max={1.2}
          step={0.05}
          format={(n) => `${n.toFixed(2)}s`}
          onChange={(v) => setOverlay("duration", v)}
        />
      )}
      <ControlRow
        type="slider"
        label="Backdrop blur"
        value={overlay.blur}
        min={0}
        max={24}
        step={1}
        format={(n) => `${n}px`}
        onChange={(v) => setOverlay("blur", v)}
      />
      <ControlRow
        type="switch"
        label="Symmetric exit"
        value={overlay.symmetricExit}
        onChange={(v) => setOverlay("symmetricExit", v)}
      />
    </>
  );
}
