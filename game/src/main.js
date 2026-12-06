// main.js — bootstrap and input for The Lantern Keeper's Last Light.
//
// The game is one canvas: the painted scene, three glowing hotspots, a
// dialogue bar, and an inventory strip. Mouse and keyboard both play it:
// click a hotspot (or Tab to it and press Enter), click an inventory item
// to hold it, then click a hotspot to use it. Esc closes a conversation.

import { drawScene } from './scene.js';
import { HOTSPOTS, hotspotAt, drawHotspot, cursorFor } from './hotspots.js';
import { drawDialogueBar } from './dialogue.js';
import { ITEMS, inventoryFor, drawInventoryStrip, itemAtPoint } from './inventory.js';
import { createGameState, openingLine, useItemOn, examineHotspot } from './puzzle.js';
import { stateForShot, shotFromUrl } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const WIDTH = 1280;
const HEIGHT = 720;

const shot = shotFromUrl();
const state = shot ? stateForShot(shot) : createGameState();
if (!shot) state.dialogue = openingLine();

// What the pointer is over right now, for the cursor and the hover ring.
let hoveredSpot = null;
let mouseX = 0;
let mouseY = 0;
// Keyboard focus: which hotspot Tab has reached, and which inventory slot.
let focusedSpotIndex = 0;
let focusedItemIndex = -1;
let stripGeometry = null;

function announce(text) {
  statusLine.textContent = text;
}

function say(line) {
  state.dialogue = line;
  announce(`${line.speaker === 'tomas' ? 'Old Tomas' : 'Mira'}: ${line.text}`);
}

// Activate a hotspot: with an item in hand the item is used on it,
// otherwise Mira simply examines it.
function activateHotspot(spot) {
  if (state.won) {
    restartGame();
    return;
  }
  let line;
  if (state.selectedItem) {
    line = useItemOn(state, state.selectedItem, spot.id);
    if (line === null) {
      line = {
        speaker: 'mira',
        text: `The ${ITEMS[state.selectedItem].name.toLowerCase()} does nothing here.`,
      };
    }
    state.selectedItem = null;
  } else {
    line = examineHotspot(state, spot.id);
  }
  say(line);
}

function restartGame() {
  const fresh = createGameState();
  Object.assign(state, fresh);
  state.dialogue = openingLine();
  focusedSpotIndex = 0;
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const point = canvasPoint(event);
  mouseX = point.x;
  mouseY = point.y;
  hoveredSpot = hotspotAt(point.x, point.y);
  canvas.style.cursor = cursorFor(hoveredSpot, state.selectedItem);
});

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(event);
  const items = inventoryFor(state);
  const picked = stripGeometry ? itemAtPoint(stripGeometry, items, point.x, point.y) : null;
  if (picked) {
    state.selectedItem = state.selectedItem === picked ? null : picked;
    if (state.selectedItem) announce(`Holding the ${ITEMS[picked].name}. Click a hotspot to use it.`);
    else announce('Put the item away.');
    return;
  }
  const spot = hotspotAt(point.x, point.y);
  if (spot) {
    activateHotspot(spot);
    return;
  }
  if (state.won) restartGame();
});

canvas.addEventListener('keydown', (event) => {
  const items = inventoryFor(state);
  if (event.key === 'Tab') {
    event.preventDefault();
    const step = event.shiftKey ? -1 : 1;
    focusedSpotIndex = (focusedSpotIndex + step + HOTSPOTS.length) % HOTSPOTS.length;
    focusedItemIndex = -1;
    const spot = HOTSPOTS[focusedSpotIndex];
    announce(`${spot.label}. ${spot.verb}. Press Enter to use it.`);
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    activateHotspot(HOTSPOTS[focusedSpotIndex]);
  } else if (event.key === 'Escape') {
    state.dialogue = null;
    state.selectedItem = null;
    announce('Conversation closed.');
  } else if (event.key >= '1' && event.key <= String(items.length)) {
    const itemId = items[Number(event.key) - 1];
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    announce(state.selectedItem ? `Holding the ${ITEMS[itemId].name}.` : 'Put the item away.');
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    focusedItemIndex = (focusedItemIndex + step + items.length) % items.length;
    announce(`${ITEMS[items[focusedItemIndex]].name}. Press Enter to hold it.`);
  }
});

// Make the canvas focusable so keyboard play works on first click.
canvas.setAttribute('tabindex', '0');
canvas.addEventListener('click', () => canvas.focus());

function frame(time) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  const pulse = 0.5 + 0.5 * Math.sin(time / 500);
  drawScene(ctx, WIDTH, HEIGHT, state, time);
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const spot = HOTSPOTS[i];
    drawHotspot(ctx, spot, pulse, i === focusedSpotIndex && document.activeElement === canvas, state.lampLit);
  }
  const items = inventoryFor(state);
  const selectedName = state.selectedItem ? ITEMS[state.selectedItem].name : null;
  stripGeometry = drawInventoryStrip(ctx, WIDTH, HEIGHT, items, state.selectedItem, focusedItemIndex);
  drawDialogueBar(ctx, WIDTH, HEIGHT, state.dialogue, selectedName);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
