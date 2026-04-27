"use client";

import { ControlRow } from "@/components/playground/control-row";
import { useControls } from "@/stores/use-controls";

export function ChatControlsPanel() {
  const chat = useControls((s) => s.chat);
  const setChat = useControls((s) => s.setChat);

  return (
    <>
      <ControlRow
        type="slider"
        label="Tokens / sec"
        value={chat.tokensPerSecond}
        min={2}
        max={60}
        step={1}
        onChange={(v) => setChat("tokensPerSecond", v)}
      />
      <ControlRow
        type="select"
        label="Enter mode"
        value={chat.enterMode}
        options={[
          { value: "spring", label: "Spring" },
          { value: "easeOut", label: "ease-out" },
          { value: "easeOutExpo", label: "ease-out-expo" },
          { value: "easeOutBack", label: "ease-out-back" },
          { value: "easeInOut", label: "ease-in-out" },
        ]}
        onChange={(v) => setChat("enterMode", v as typeof chat.enterMode)}
      />
      {chat.enterMode === "spring" ? (
        <ControlRow
          type="select"
          label="Spring preset"
          value={chat.springName}
          options={[
            { value: "gentle", label: "Gentle" },
            { value: "wobbly", label: "Wobbly" },
            { value: "stiff", label: "Stiff" },
            { value: "slow", label: "Slow" },
          ]}
          onChange={(v) => setChat("springName", v as typeof chat.springName)}
        />
      ) : (
        <ControlRow
          type="slider"
          label="Duration"
          value={chat.duration}
          min={0.1}
          max={1.2}
          step={0.05}
          format={(n) => `${n.toFixed(2)}s`}
          onChange={(v) => setChat("duration", v)}
        />
      )}
      <ControlRow
        type="select"
        label="Enter axis"
        value={chat.axis}
        options={[
          { value: "y", label: "Translate Y" },
          { value: "x", label: "Translate X" },
          { value: "scale", label: "Scale" },
        ]}
        onChange={(v) => setChat("axis", v as typeof chat.axis)}
      />
      <ControlRow
        type="slider"
        label="Typing dot bounce"
        value={chat.dotAmplitude}
        min={0}
        max={10}
        step={1}
        format={(n) => `${n}px`}
        onChange={(v) => setChat("dotAmplitude", v)}
      />
    </>
  );
}
