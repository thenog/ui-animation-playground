# UI Animation Playground

A personal sandbox for experimenting with UI animations on top of [shadcn/ui](https://ui.shadcn.com/).
Each card on the dashboard pairs a real component with live controls that tune its motion.

Stack: Next.js 16 (App Router), TypeScript, Tailwind v4, shadcn/ui, [Motion](https://motion.dev/), Zustand, next-themes.

## Demos in v1

- **LLM chat window** — fake token-by-token streaming, typing dots, scroll-stick that releases when you scroll up
- **Button hover/press** — magnetic pull, spring-tuned scale, ripple, hover glow
- **Input field** — floating label, focus ring (full or underline grow), shake-on-error, success check draw-in
- **Overlays** — same direction/easing/duration/blur controls drive Dialog, Sheet, and Toast

## Run it

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Adding a new demo

1. Create `components/demos/<name>/index.tsx` exporting `XDemo` (the preview UI)
2. Create `components/demos/<name>/controls.tsx` exporting `XControlsPanel`
3. Add a slice to `stores/use-controls.ts` and a setter
4. Register the demo in `app/page.tsx` inside a `<PlaygroundCard>`

Each demo reads/writes its own slice of the Zustand store, so controls and preview stay in sync without prop drilling.

## Layout conventions

- `lib/motion-presets.ts` — shared easings and spring presets; pull from here so changes propagate
- `components/playground/playground-card.tsx` — the two-pane card (preview | controls)
- `components/playground/control-row.tsx` — single control row that renders Slider, Switch, or Select based on the discriminated-union prop
