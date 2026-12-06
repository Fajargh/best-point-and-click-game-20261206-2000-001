// scene.js — the painted scene of Gullrock Bay at dusk: sky, sea, the
// cottage, the lamp, and the two people in it. Everything is drawn with
// canvas shapes in one warm, painterly palette; there are no image files.

import { HOTSPOTS } from './hotspots.js';

const SKY_TOP = '#1b2f52';
const SKY_MID = '#3c4a6e';
const SKY_HORIZON = '#c96f3f';
const SEA = '#16324a';
const SEA_LIGHT = '#2a5a74';

// Fixed stars so every frame paints the same sky.
const STARS = [
  [60, 60], [140, 30], [230, 80], [330, 40], [420, 90], [520, 35], [610, 70],
  [700, 30], [790, 85], [880, 45], [980, 75], [1080, 35], [1180, 80], [1240, 45],
  [180, 130], [470, 120], [760, 130], [1030, 120], [90, 170], [650, 160],
];

function drawSky(ctx, width, height, lit, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_HORIZON);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, 330);
  // Stars, steady in the upper sky.
  ctx.fillStyle = 'rgba(255, 250, 230, 0.9)';
  for (const [sx, sy] of STARS) {
    const twinkle = 0.5 + 0.3 * Math.sin(time / 700 + sx);
    ctx.globalAlpha = twinkle;
    ctx.fillRect(sx, sy, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;
  // A low moon over the water.
  ctx.fillStyle = '#f5e9c8';
  ctx.beginPath();
  ctx.arc(1050, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(245, 233, 200, 0.25)';
  ctx.beginPath();
  ctx.arc(1050, 110, 46, 0, Math.PI * 2);
  ctx.fill();
  // The lighthouse beam, only once the lamp is lit.
  if (lit) {
    const beam = ctx.createLinearGradient(300, 250, 60, 120);
    beam.addColorStop(0, 'rgba(255, 214, 110, 0.55)');
    beam.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(300, 250);
    ctx.lineTo(40, 90);
    ctx.lineTo(40, 210);
    ctx.closePath();
    ctx.fill();
  }
}

function drawSea(ctx, width) {
  ctx.fillStyle = SEA;
  ctx.fillRect(0, 330, width, 130);
  ctx.strokeStyle = SEA_LIGHT;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.7;
  for (let row = 0; row < 4; row++) {
    const y = 352 + row * 28;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 16) {
      const wave = Math.sin((x + row * 90) / 55) * 3;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Two fishing boats waiting for the light.
  drawBoat(ctx, 120, 380, 1);
  drawBoat(ctx, 1150, 405, -1);
}

function drawBoat(ctx, x, y, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 12);
  ctx.lineTo(-24, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2a2019';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -26);
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.lineTo(0, -4);
  ctx.lineTo(20, -4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawGround(ctx, width) {
  // Rocky headland the cottage stands on.
  ctx.fillStyle = '#2c3a2e';
  ctx.fillRect(0, 460, width, 140);
  ctx.fillStyle = '#35463a';
  ctx.beginPath();
  ctx.moveTo(0, 460);
  ctx.quadraticCurveTo(320, 430, 640, 462);
  ctx.quadraticCurveTo(960, 490, 1280, 455);
  ctx.lineTo(1280, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#46583f';
  for (const [rx, ry, rr] of [[120, 520, 9], [420, 545, 12], [700, 525, 8], [980, 550, 11], [1220, 520, 9]]) {
    ctx.beginPath();
    ctx.arc(rx, ry, rr, 0, Math.PI * 2);
    ctx.fill();
  }
  // Grass tufts.
  ctx.strokeStyle = '#5a7046';
  ctx.lineWidth = 2;
  for (const gx of [80, 200, 520, 660, 820, 940, 1160]) {
    ctx.beginPath();
    ctx.moveTo(gx, 560);
    ctx.lineTo(gx - 5, 540);
    ctx.moveTo(gx, 560);
    ctx.lineTo(gx + 4, 538);
    ctx.stroke();
  }
}

function drawCottage(ctx) {
  // The keeper's cottage: whitewashed walls, red roof, one warm window.
  ctx.fillStyle = '#e6dcc4';
  ctx.fillRect(640, 300, 260, 160);
  ctx.fillStyle = '#b8452f';
  ctx.beginPath();
  ctx.moveTo(620, 302);
  ctx.lineTo(770, 220);
  ctx.lineTo(920, 302);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a3222';
  ctx.fillRect(620, 300, 300, 8);
  // Door.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(745, 380, 52, 80);
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(790, 420, 4, 0, Math.PI * 2);
  ctx.fill();
  // Window, warm with lamplight.
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(665, 330, 56, 56);
  ctx.fillStyle = '#ffcf6e';
  ctx.fillRect(670, 335, 46, 46);
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(693, 335);
  ctx.lineTo(693, 381);
  ctx.moveTo(670, 358);
  ctx.lineTo(716, 358);
  ctx.stroke();
  // Chimney with a curl of smoke.
  ctx.fillStyle = '#7a6a58';
  ctx.fillRect(855, 235, 26, 55);
  ctx.strokeStyle = 'rgba(230, 230, 230, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(868, 232);
  ctx.quadraticCurveTo(880, 205, 868, 185);
  ctx.quadraticCurveTo(856, 165, 870, 148);
  ctx.stroke();
}

function drawLanternStand(ctx, state, time) {
  const lamp = HOTSPOTS[0];
  // Brass stand and the great lamp.
  ctx.fillStyle = '#4a3a22';
  ctx.fillRect(lamp.x - 8, lamp.y + 30, 16, 130);
  ctx.fillStyle = '#6b5636';
  ctx.beginPath();
  ctx.ellipse(lamp.x, lamp.y + 160, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // The lamp glass.
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(lamp.x - 34, lamp.y + 28);
  ctx.lineTo(lamp.x - 26, lamp.y - 34);
  ctx.lineTo(lamp.x + 26, lamp.y - 34);
  ctx.lineTo(lamp.x + 34, lamp.y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = state.lampLit ? '#ffe9a0' : (state.lampOiled ? '#8a7a52' : '#5c5340');
  ctx.beginPath();
  ctx.moveTo(lamp.x - 26, lamp.y + 24);
  ctx.lineTo(lamp.x - 20, lamp.y - 28);
  ctx.lineTo(lamp.x + 20, lamp.y - 28);
  ctx.lineTo(lamp.x + 26, lamp.y + 24);
  ctx.closePath();
  ctx.fill();
  // Brass cap and ring.
  ctx.fillStyle = '#8a6d2f';
  ctx.beginPath();
  ctx.moveTo(lamp.x - 28, lamp.y - 34);
  ctx.lineTo(lamp.x - 18, lamp.y - 52);
  ctx.lineTo(lamp.x + 18, lamp.y - 52);
  ctx.lineTo(lamp.x + 28, lamp.y - 34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lamp.x, lamp.y - 58, 10, Math.PI, 0);
  ctx.stroke();
  // Flame glow once lit.
  if (state.lampLit) {
    const flicker = 0.5 + 0.12 * Math.sin(time / 180);
    const glow = ctx.createRadialGradient(lamp.x, lamp.y - 5, 4, lamp.x, lamp.y - 5, 150);
    glow.addColorStop(0, `rgba(255, 214, 110, ${flicker})`);
    glow.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lamp.x, lamp.y - 5, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(lamp.x, lamp.y - 6, 9, 16 + 3 * Math.sin(time / 200), 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRadio(ctx, state) {
  const radio = HOTSPOTS[1];
  // Small table and the old radio beside Tomas.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(radio.x - 52, radio.y + 52, 104, 8);
  ctx.fillRect(radio.x - 44, radio.y + 60, 8, 96);
  ctx.fillRect(radio.x + 36, radio.y + 60, 8, 96);
  ctx.fillStyle = '#6b4a2a';
  ctx.beginPath();
  ctx.roundRect(radio.x - 40, radio.y + 8, 80, 44, 6);
  ctx.fill();
  ctx.fillStyle = state.radioPlayed ? '#ffd97a' : '#3a2c1c';
  ctx.beginPath();
  ctx.arc(radio.x - 18, radio.y + 22, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(radio.x + 4 + i * 9, radio.y + 14);
    ctx.lineTo(radio.x + 4 + i * 9, radio.y + 30);
    ctx.stroke();
  }
  ctx.strokeStyle = '#c9a24a';
  ctx.beginPath();
  ctx.moveTo(radio.x + 28, radio.y + 8);
  ctx.lineTo(radio.x + 48, radio.y - 34);
  ctx.stroke();
}

function drawChest(ctx, state, time) {
  const chest = HOTSPOTS[2];
  const open = state.chestUnlocked;
  ctx.save();
  ctx.translate(chest.x, chest.y);
  // The sea chest: dark wood, brass bands, salt on the hinges.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.roundRect(-62, -18, 124, 62, 6);
  ctx.fill();
  ctx.fillStyle = open ? '#3a2412' : '#6b4527';
  ctx.beginPath();
  if (open) {
    ctx.moveTo(-62, -18);
    ctx.lineTo(-62, -52);
    ctx.lineTo(62, -52);
    ctx.lineTo(62, -18);
    ctx.closePath();
  } else {
    ctx.moveTo(-62, -18);
    ctx.quadraticCurveTo(0, -58, 62, -18);
    ctx.closePath();
  }
  ctx.fill();
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(-62, -4, 124, 8);
  ctx.fillRect(-8, -18, 16, 62);
  if (!open) {
    // The padlock.
    ctx.fillStyle = '#8a8f96';
    ctx.beginPath();
    ctx.roundRect(-12, 2, 24, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a8f96';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 2, 9, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#2c2f38';
    ctx.beginPath();
    ctx.arc(0, 13, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (!state.flintTaken) {
    // The flint, glinting inside the open chest.
    const glint = 0.6 + 0.4 * Math.sin(time / 300);
    ctx.fillStyle = `rgba(255, 217, 122, ${glint})`;
    ctx.beginPath();
    ctx.moveTo(-14, -30);
    ctx.lineTo(6, -44);
    ctx.lineTo(20, -26);
    ctx.lineTo(0, -18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// Mira, the keeper: yellow raincoat, red scarf, dark hair in a braid —
// readable by silhouette against the dusk.
function drawMira(ctx, x, y, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  // Raincoat.
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.moveTo(-26, 10);
  ctx.lineTo(-18, -52);
  ctx.lineTo(18, -52);
  ctx.lineTo(26, 10);
  ctx.lineTo(12, 14);
  ctx.lineTo(-12, 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9932f';
  ctx.fillRect(-26, 2, 52, 5);
  // Red scarf.
  ctx.fillStyle = '#b8452f';
  ctx.beginPath();
  ctx.moveTo(-14, -50);
  ctx.lineTo(14, -50);
  ctx.lineTo(10, -38);
  ctx.lineTo(-10, -38);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(6, -42, 22, 7);
  // Head and braid.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -66, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath();
  ctx.arc(0, -70, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-15, -70, 6, 26);
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath();
  ctx.arc(-13, -46, 4, 0, Math.PI * 2);
  ctx.fill();
  // Legs and boots.
  ctx.fillStyle = '#2c2f38';
  ctx.fillRect(-12, 12, 9, 26);
  ctx.fillRect(3, 12, 9, 26);
  ctx.fillStyle = '#1c1e26';
  ctx.fillRect(-14, 34, 13, 8);
  ctx.fillRect(1, 34, 13, 8);
  // Her own small hand-lantern.
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(18, -30);
  ctx.lineTo(34, -22);
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(36, -12, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Old Tomas: navy peacoat, white beard, flat cap, leaning on his stick.
function drawTomas(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#2c3a52';
  ctx.beginPath();
  ctx.moveTo(-24, 10);
  ctx.lineTo(-16, -50);
  ctx.lineTo(16, -50);
  ctx.lineTo(24, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c2636';
  ctx.fillRect(-24, 2, 48, 5);
  // Beard and face.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -62, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-12, -58);
  ctx.quadraticCurveTo(0, -34, 12, -58);
  ctx.quadraticCurveTo(0, -50, -12, -58);
  ctx.fill();
  // Flat cap.
  ctx.fillStyle = '#2c3a52';
  ctx.beginPath();
  ctx.ellipse(0, -72, 16, 7, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-16, -74, 32, 4);
  // Walking stick.
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(26, -40);
  ctx.lineTo(30, 40);
  ctx.stroke();
  // Legs and boots.
  ctx.fillStyle = '#1c2636';
  ctx.fillRect(-11, 8, 9, 28);
  ctx.fillRect(2, 8, 9, 28);
  ctx.restore();
}

// Paint the whole scene for the current state. `time` is a millisecond
// clock used only for gentle animation (glow, twinkle, flame).
export function drawScene(ctx, width, height, state, time) {
  drawSky(ctx, width, height, state.lampLit, time);
  drawSea(ctx, width);
  drawGround(ctx, width);
  drawCottage(ctx);
  drawLanternStand(ctx, state, time);
  drawRadio(ctx, state);
  drawChest(ctx, state, time);
  drawMira(ctx, 480, 520, 1);
  drawTomas(ctx, 800, 520);
  // Title banner across the top of the scene.
  ctx.save();
  ctx.fillStyle = 'rgba(8, 16, 30, 0.72)';
  ctx.fillRect(0, 0, width, 44);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('The Lantern Keeper’s Last Light', width / 2, 15);
  ctx.fillStyle = 'rgba(242, 234, 216, 0.75)';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Gullrock Bay — one dark lamp, one long night', width / 2, 33);
  ctx.restore();
  if (state.won) {
    ctx.save();
    ctx.fillStyle = 'rgba(8, 16, 30, 0.78)';
    ctx.fillRect(390, 60, 500, 120);
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 2;
    ctx.strokeRect(390, 60, 500, 120);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('The light is lit!', 640, 100);
    ctx.fillStyle = '#f2ead8';
    ctx.font = '17px Georgia, serif';
    ctx.fillText(`The boats are coming home. Finished in ${state.moves} moves.`, 640, 134);
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillStyle = 'rgba(242, 234, 216, 0.8)';
    ctx.fillText('Click anywhere to play again.', 640, 162);
    ctx.restore();
  }
}
