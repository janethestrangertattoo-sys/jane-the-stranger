"use client";

import { useState } from "react";

type Region = { id: string; x: number; y: number; w: number; h: number; layer?: number };

// Hand-placed hotspot coordinates on a 300x620 viewBox. Convention:
// anatomical "left" = viewer's right side of the image (the person is
// facing the viewer), matching standard front/back body-map conventions.
// Regions are rendered as adjacent colored blocks (no separate silhouette
// outline needed - the blocks themselves form the body shape). Higher
// `layer` values render later (on top), used for center/overlap regions
// like the sternum and shoulder blades.

const FRONT_REGIONS: Region[] = [
  { id: "Head and neck", x: 120, y: 10, w: 60, h: 60 },
  { id: "Chest left", x: 150, y: 80, w: 40, h: 60 },
  { id: "Chest right", x: 110, y: 80, w: 40, h: 60 },
  { id: "Chest center sternum", x: 140, y: 80, w: 20, h: 60, layer: 1 },
  { id: "Ribs left", x: 150, y: 140, w: 45, h: 50 },
  { id: "Ribs right", x: 105, y: 140, w: 45, h: 50 },
  { id: "Stomach / abdomen", x: 110, y: 190, w: 80, h: 60 },
  { id: "Hip left", x: 150, y: 250, w: 45, h: 40 },
  { id: "Hip right", x: 105, y: 250, w: 45, h: 40 },
  { id: "Upper arm outer left", x: 240, y: 80, w: 20, h: 70 },
  { id: "Upper arm inner left", x: 220, y: 80, w: 20, h: 70 },
  { id: "Upper arm outer right", x: 40, y: 80, w: 20, h: 70 },
  { id: "Upper arm inner right", x: 60, y: 80, w: 20, h: 70 },
  { id: "Forearm outer left", x: 240, y: 150, w: 20, h: 70 },
  { id: "Forearm inner left", x: 220, y: 150, w: 20, h: 70 },
  { id: "Forearm outer right", x: 40, y: 150, w: 20, h: 70 },
  { id: "Forearm inner right", x: 60, y: 150, w: 20, h: 70 },
  { id: "Hand left", x: 225, y: 220, w: 30, h: 30 },
  { id: "Hand right", x: 45, y: 220, w: 30, h: 30 },
  { id: "Thigh front left", x: 150, y: 290, w: 45, h: 130 },
  { id: "Thigh front right", x: 105, y: 290, w: 45, h: 130 },
  { id: "Knee left", x: 150, y: 420, w: 45, h: 40 },
  { id: "Knee right", x: 105, y: 420, w: 45, h: 40 },
  { id: "Shin / lower leg front left", x: 150, y: 460, w: 45, h: 120 },
  { id: "Shin / lower leg front right", x: 105, y: 460, w: 45, h: 120 },
  { id: "Foot left", x: 140, y: 580, w: 55, h: 30 },
  { id: "Foot right", x: 105, y: 580, w: 55, h: 30 },
];

const BACK_REGIONS: Region[] = [
  { id: "Back of neck", x: 120, y: 10, w: 60, h: 60 },
  { id: "Upper back left", x: 150, y: 80, w: 40, h: 60 },
  { id: "Upper back right", x: 110, y: 80, w: 40, h: 60 },
  { id: "Upper back center", x: 140, y: 80, w: 20, h: 60, layer: 1 },
  { id: "Shoulder blade left", x: 155, y: 90, w: 40, h: 50, layer: 2 },
  { id: "Shoulder blade right", x: 105, y: 90, w: 40, h: 50, layer: 2 },
  { id: "Mid back left", x: 150, y: 140, w: 45, h: 50 },
  { id: "Mid back right", x: 105, y: 140, w: 45, h: 50 },
  { id: "Mid back center", x: 140, y: 140, w: 20, h: 50, layer: 1 },
  { id: "Lower back", x: 110, y: 190, w: 80, h: 60 },
  { id: "Glutes left", x: 150, y: 250, w: 45, h: 40 },
  { id: "Glutes right", x: 105, y: 250, w: 45, h: 40 },
  { id: "Back of upper arm left", x: 220, y: 80, w: 40, h: 70 },
  { id: "Back of upper arm right", x: 40, y: 80, w: 40, h: 70 },
  { id: "Back of forearm left", x: 220, y: 150, w: 40, h: 55 },
  { id: "Back of forearm right", x: 40, y: 150, w: 40, h: 55 },
  { id: "Elbow left", x: 225, y: 205, w: 30, h: 25 },
  { id: "Elbow right", x: 45, y: 205, w: 30, h: 25 },
  { id: "Thigh back left", x: 150, y: 290, w: 45, h: 130 },
  { id: "Thigh back right", x: 105, y: 290, w: 45, h: 130 },
  { id: "Back of knee left", x: 150, y: 420, w: 45, h: 40 },
  { id: "Back of knee right", x: 105, y: 420, w: 45, h: 40 },
  { id: "Calf left", x: 150, y: 460, w: 45, h: 120 },
  { id: "Calf right", x: 105, y: 460, w: 45, h: 120 },
  { id: "Ankle left", x: 140, y: 580, w: 55, h: 30 },
  { id: "Ankle right", x: 105, y: 580, w: 55, h: 30 },
];

export function BodyPlacementSelector({
  value,
  onChange,
}: {
  value: string[];
  onChange: (regions: string[]) => void;
}) {
  const [facing, setFacing] = useState<"front" | "back">("front");
  const regions = (facing === "front" ? FRONT_REGIONS : BACK_REGIONS).slice().sort(
    (a, b) => (a.layer ?? 0) - (b.layer ?? 0)
  );

  function toggleRegion(id: string) {
    if (value.includes(id)) {
      onChange(value.filter((r) => r !== id));
    } else {
      onChange([...value, id]);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setFacing("front")}
          className={`rounded px-3 py-1 text-sm ${
            facing === "front" ? "bg-neutral-100 text-neutral-900" : "bg-neutral-800 text-neutral-300"
          }`}
        >
          Front
        </button>
        <button
          type="button"
          onClick={() => setFacing("back")}
          className={`rounded px-3 py-1 text-sm ${
            facing === "back" ? "bg-neutral-100 text-neutral-900" : "bg-neutral-800 text-neutral-300"
          }`}
        >
          Back
        </button>
      </div>

      <svg viewBox="0 0 300 620" className="mx-auto h-[420px] w-full max-w-[200px]">
        {regions.map((r) => {
          const selected = value.includes(r.id);
          return (
            <rect
              key={r.id}
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              rx={6}
              className="cursor-pointer transition-colors"
              fill={selected ? "#e8b04b" : "#27272a"}
              stroke="#0a0a0a"
              strokeWidth={1.5}
              onClick={() => toggleRegion(r.id)}
            >
              <title>{r.id}</title>
            </rect>
          );
        })}
      </svg>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((r) => (
            <span
              key={r}
              className="flex items-center gap-1 rounded-full bg-neutral-800 px-3 py-1 text-xs text-neutral-200"
            >
              {r}
              <button
                type="button"
                onClick={() => toggleRegion(r)}
                aria-label={`Remove ${r}`}
                className="text-neutral-500 hover:text-neutral-200"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <p className="text-xs text-neutral-500">
        Tap one or more areas. Toggle front/back, your selections are kept.
      </p>
    </div>
  );
}
