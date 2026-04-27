"use client";

import { ControlRow } from "@/components/playground/control-row";
import { useControls } from "@/stores/use-controls";

export function ButtonControlsPanel() {
  const button = useControls((s) => s.button);
  const setButton = useControls((s) => s.setButton);

  return (
    <>
      <ControlRow
        type="slider"
        label="Hover scale"
        value={button.hoverScale}
        min={1}
        max={1.2}
        step={0.01}
        format={(n) => n.toFixed(2)}
        onChange={(v) => setButton("hoverScale", v)}
      />
      <ControlRow
        type="slider"
        label="Press scale"
        value={button.pressScale}
        min={0.8}
        max={1}
        step={0.01}
        format={(n) => n.toFixed(2)}
        onChange={(v) => setButton("pressScale", v)}
      />
      <ControlRow
        type="switch"
        label="Magnetic"
        value={button.magnetic}
        onChange={(v) => setButton("magnetic", v)}
      />
      <ControlRow
        type="slider"
        label="Magnetic pull"
        value={button.magneticStrength}
        min={0}
        max={1}
        step={0.05}
        format={(n) => n.toFixed(2)}
        onChange={(v) => setButton("magneticStrength", v)}
      />
      <ControlRow
        type="switch"
        label="Ripple on click"
        value={button.ripple}
        onChange={(v) => setButton("ripple", v)}
      />
      <ControlRow
        type="switch"
        label="Glow"
        value={button.glow}
        onChange={(v) => setButton("glow", v)}
      />
      <ControlRow
        type="slider"
        label="Spring stiffness"
        value={button.springStiffness}
        min={50}
        max={600}
        step={10}
        onChange={(v) => setButton("springStiffness", v)}
      />
      <ControlRow
        type="slider"
        label="Spring damping"
        value={button.springDamping}
        min={5}
        max={40}
        step={1}
        onChange={(v) => setButton("springDamping", v)}
      />
    </>
  );
}
