import { create } from "zustand";

import type { EasingName, SpringName } from "@/lib/motion-presets";

export type EnterAxis = "y" | "x" | "scale";
export type EnterMode = "spring" | EasingName;

export type ChatControls = {
  tokensPerSecond: number;
  enterMode: EnterMode;
  springName: SpringName;
  duration: number;
  staggerMs: number;
  axis: EnterAxis;
  dotAmplitude: number;
};

export type ButtonControls = {
  hoverScale: number;
  pressScale: number;
  magnetic: boolean;
  magneticStrength: number;
  ripple: boolean;
  glow: boolean;
  springStiffness: number;
  springDamping: number;
};

export type InputLabelStyle = "float" | "inline";
export type InputRingStyle = "underline" | "full";
export type InputRule = "required" | "min6" | "email";

export type InputControls = {
  labelStyle: InputLabelStyle;
  ringStyle: InputRingStyle;
  shakeDistance: number;
  shakeDuration: number;
  rule: InputRule;
};

export type OverlayDirection = "top" | "right" | "bottom" | "left" | "scale";
export type OverlayKind = "dialog" | "sheet" | "toast";

export type OverlayControls = {
  kind: OverlayKind;
  direction: OverlayDirection;
  enterMode: EnterMode;
  springName: SpringName;
  duration: number;
  blur: number;
  symmetricExit: boolean;
};

type ControlsState = {
  chat: ChatControls;
  button: ButtonControls;
  input: InputControls;
  overlay: OverlayControls;
  setChat: <K extends keyof ChatControls>(key: K, value: ChatControls[K]) => void;
  setButton: <K extends keyof ButtonControls>(key: K, value: ButtonControls[K]) => void;
  setInput: <K extends keyof InputControls>(key: K, value: InputControls[K]) => void;
  setOverlay: <K extends keyof OverlayControls>(key: K, value: OverlayControls[K]) => void;
};

export const useControls = create<ControlsState>((set) => ({
  chat: {
    tokensPerSecond: 18,
    enterMode: "spring",
    springName: "gentle",
    duration: 0.35,
    staggerMs: 60,
    axis: "y",
    dotAmplitude: 4,
  },
  button: {
    hoverScale: 1.04,
    pressScale: 0.96,
    magnetic: true,
    magneticStrength: 0.35,
    ripple: true,
    glow: true,
    springStiffness: 260,
    springDamping: 18,
  },
  input: {
    labelStyle: "float",
    ringStyle: "full",
    shakeDistance: 8,
    shakeDuration: 0.45,
    rule: "required",
  },
  overlay: {
    kind: "dialog",
    direction: "scale",
    enterMode: "easeOutExpo",
    springName: "gentle",
    duration: 0.32,
    blur: 8,
    symmetricExit: true,
  },
  setChat: (key, value) => set((s) => ({ chat: { ...s.chat, [key]: value } })),
  setButton: (key, value) => set((s) => ({ button: { ...s.button, [key]: value } })),
  setInput: (key, value) => set((s) => ({ input: { ...s.input, [key]: value } })),
  setOverlay: (key, value) => set((s) => ({ overlay: { ...s.overlay, [key]: value } })),
}));
