export const sampleResponses = [
  "Sure — animation timing is mostly about easing curves. Try `easeOutExpo` for entrances and a stiff spring for snappy interactions.",
  "Good question. The trick with stagger is keeping the per-item delay short enough that the group still feels like one motion (60–90ms is usually right).",
  "Auto-scroll-sticking should release the moment the user scrolls up — otherwise it feels like the page is fighting you.",
  "For chat bubbles, try a small upward translate plus a fade. Avoid scaling up from 0 — it tends to feel cartoonish.",
];

export function pickResponse(seed: number) {
  return sampleResponses[seed % sampleResponses.length]!;
}
