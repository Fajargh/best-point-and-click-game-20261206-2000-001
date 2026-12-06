// hotspots.js — the three usable hotspots of the scene, where they sit, what
// they are called, and how the cursor answers the player.

export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Brass Lantern',
    verb: 'Look at / Use',
    // The great lamp on its brass stand, left of the cottage door.
    x: 300, y: 300, radius: 78,
  },
  {
    id: 'radio',
    label: 'Old Radio — Tomas',
    verb: 'Talk to Tomas',
    // Old Tomas by the cottage window, the radio crackling beside him.
    x: 880, y: 330, radius: 82,
  },
  {
    id: 'chest',
    label: 'Sea Chest',
    verb: 'Open',
    // The locked sea chest by the steps, salt on its hinges.
    x: 960, y: 490, radius: 62,
  },
];

// The hotspot under a point, or null. Nearest wins when circles overlap.
export function hotspotAt(x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const spot of HOTSPOTS) {
    const distance = Math.hypot(x - spot.x, y - spot.y);
    if (distance <= spot.radius && distance < bestDistance) {
      best = spot;
      bestDistance = distance;
    }
  }
  return best;
}

// Draw a hotspot's glow ring and label. `pulse` is 0..1 and animates the
// ring; `focused` marks the keyboard-selected hotspot.
export function drawHotspot(ctx, spot, pulse, focused, lit) {
  const glow = 0.35 + 0.3 * pulse;
  ctx.save();
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, spot.radius + 6 + 4 * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255, 217, 122, ${glow})`;
  ctx.lineWidth = focused ? 4 : 2.5;
  ctx.setLineDash([10, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
  if (focused) {
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.radius + 14, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Label plaque under the hotspot.
  ctx.font = 'bold 15px Georgia, serif';
  const labelWidth = ctx.measureText(spot.label).width + 22;
  const labelX = spot.x - labelWidth / 2;
  const labelY = spot.y + spot.radius + 6;
  ctx.fillStyle = 'rgba(8, 16, 30, 0.85)';
  ctx.fillRect(labelX, labelY, labelWidth, 26);
  ctx.strokeStyle = 'rgba(255, 217, 122, 0.7)';
  ctx.lineWidth = 1;
  ctx.strokeRect(labelX, labelY, labelWidth, 26);
  ctx.fillStyle = lit ? '#ffe9a8' : '#f2ead8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spot.label, spot.x, labelY + 14);
  ctx.restore();
}

// The cursor the player sees: a hand over a hotspot, a crosshair while an
// inventory item is in hand, the default arrow elsewhere.
export function cursorFor(hovered, holdingItem) {
  if (hovered) return 'pointer';
  if (holdingItem) return 'crosshair';
  return 'default';
}
