// inventory.js — the inventory strip: the two objects Mira carries from the
// start, the flint she earns, and how items are picked and drawn.

export const ITEMS = {
  key: {
    id: 'key',
    name: 'Brass Key',
    blurb: 'Warm from my pocket. It fits the sea chest.',
    draw: drawKey,
  },
  oil: {
    id: 'oil',
    name: 'Oil Can',
    blurb: 'Heavy, sloshing. Enough for one lamp, one night.',
    draw: drawOilCan,
  },
  flint: {
    id: 'flint',
    name: 'Flint Striker',
    blurb: 'Grandfather’s striker, worn smooth by his hands.',
    draw: drawFlint,
  },
};

// The items Mira starts with, in strip order.
export function startingInventory() {
  return ['key', 'oil'];
}

// The inventory after the chest is opened: the flint joins the strip.
export function inventoryFor(state) {
  const items = startingInventory();
  if (state.flintTaken) items.push('flint');
  return items;
}

function drawKey(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#e8b64c';
  ctx.fillStyle = '#e8b64c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-size * 0.22, 0, size * 0.24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-size * 0.02, 0);
  ctx.lineTo(size * 0.42, 0);
  ctx.moveTo(size * 0.28, 0);
  ctx.lineTo(size * 0.28, size * 0.2);
  ctx.moveTo(size * 0.42, 0);
  ctx.lineTo(size * 0.42, size * 0.2);
  ctx.stroke();
  ctx.restore();
}

function drawOilCan(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#7d8a99';
  ctx.strokeStyle = '#3c4654';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-size * 0.3, -size * 0.2, size * 0.6, size * 0.45, 5);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-size * 0.05, -size * 0.2);
  ctx.lineTo(size * 0.05, -size * 0.42);
  ctx.lineTo(size * 0.16, -size * 0.42);
  ctx.lineTo(size * 0.16, -size * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.3, -size * 0.12);
  ctx.lineTo(size * 0.48, -size * 0.34);
  ctx.lineTo(size * 0.52, -size * 0.26);
  ctx.lineTo(size * 0.36, -size * 0.02);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawFlint(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#5a5f6b';
  ctx.strokeStyle = '#2c2f38';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-size * 0.34, size * 0.1);
  ctx.lineTo(-size * 0.1, -size * 0.3);
  ctx.lineTo(size * 0.3, -size * 0.05);
  ctx.lineTo(size * 0.12, size * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.moveTo(size * 0.34, -size * 0.32);
  ctx.lineTo(size * 0.42, -size * 0.1);
  ctx.lineTo(size * 0.24, -size * 0.02);
  ctx.lineTo(size * 0.3, -size * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Draw the inventory strip: a row of item slots at the bottom right of the
// scene, above the dialogue bar. `selectedId` is highlighted.
export function drawInventoryStrip(ctx, width, height, itemIds, selectedId, focusedIndex) {
  const slot = 64;
  const gap = 10;
  const stripWidth = itemIds.length * slot + (itemIds.length - 1) * gap;
  const stripX = width - stripWidth - 18;
  const stripY = height - 206;
  ctx.save();
  ctx.fillStyle = 'rgba(8, 16, 30, 0.82)';
  ctx.fillRect(stripX - 12, stripY - 30, stripWidth + 24, slot + 46);
  ctx.strokeStyle = 'rgba(255, 217, 122, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(stripX - 12, stripY - 30, stripWidth + 24, slot + 46);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('INVENTORY', stripX - 2, stripY - 26);
  itemIds.forEach((itemId, i) => {
    const item = ITEMS[itemId];
    const x = stripX + i * (slot + gap);
    const isSelected = itemId === selectedId;
    const isFocused = i === focusedIndex;
    ctx.fillStyle = isSelected ? 'rgba(255, 217, 122, 0.28)' : 'rgba(255, 255, 255, 0.07)';
    ctx.fillRect(x, stripY, slot, slot);
    ctx.strokeStyle = isSelected ? '#ffd97a' : 'rgba(242, 234, 216, 0.35)';
    ctx.lineWidth = isSelected ? 3 : 1.5;
    ctx.strokeRect(x, stripY, slot, slot);
    if (isFocused) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 4, stripY - 4, slot + 8, slot + 8);
    }
    item.draw(ctx, x + slot / 2, stripY + slot / 2, 44);
    ctx.fillStyle = '#f2ead8';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, x + slot / 2, stripY + slot + 4);
  });
  ctx.restore();
  return { x: stripX - 12, y: stripY - 30, width: stripWidth + 24, height: slot + 46, slot, gap, stripX, stripY };
}

// Which inventory slot, if any, a point falls in. Returns the item id or null.
export function itemAtPoint(strip, itemIds, x, y) {
  for (let i = 0; i < itemIds.length; i++) {
    const slotX = strip.stripX + i * (strip.slot + strip.gap);
    if (x >= slotX && x <= slotX + strip.slot && y >= strip.stripY && y <= strip.stripY + strip.slot) {
      return itemIds[i];
    }
  }
  return null;
}
