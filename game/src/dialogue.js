// dialogue.js — the dialogue bar: who speaks, what is said, and how the
// conversation is drawn at the bottom of the scene.

export const SPEAKERS = {
  mira: { name: 'Mira, the keeper', color: '#ffd97a' },
  tomas: { name: 'Old Tomas', color: '#9fd8c9' },
};

// Word-wrap a line of dialogue to fit the dialogue bar.
export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

// Draw the dialogue bar across the bottom of the canvas. Returns nothing;
// the bar is always drawn, showing the current line or a quiet prompt.
export function drawDialogueBar(ctx, width, height, dialogue, selectedItemName) {
  const barY = height - 118;
  const barHeight = 104;
  ctx.save();
  ctx.fillStyle = 'rgba(8, 16, 30, 0.88)';
  ctx.fillRect(14, barY, width - 28, barHeight);
  ctx.strokeStyle = 'rgba(255, 217, 122, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, barY, width - 28, barHeight);
  ctx.strokeStyle = 'rgba(255, 217, 122, 0.18)';
  ctx.lineWidth = 1;
  ctx.strokeRect(18, barY + 4, width - 36, barHeight - 8);

  if (dialogue) {
    const speaker = SPEAKERS[dialogue.speaker] || SPEAKERS.mira;
    ctx.fillStyle = speaker.color;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(speaker.name, 34, barY + 12);
    ctx.fillStyle = '#f2ead8';
    ctx.font = '17px Georgia, serif';
    const lines = wrapText(ctx, dialogue.text, width - 90);
    lines.slice(0, 3).forEach((line, i) => {
      ctx.fillText(line, 34, barY + 38 + i * 22);
    });
  } else {
    ctx.fillStyle = 'rgba(242, 234, 216, 0.6)';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('The bay is quiet. Click something that glows.', 34, barY + 40);
  }

  if (selectedItemName) {
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`Holding: ${selectedItemName} — click a hotspot to use it`, width - 34, barY + 12);
  }
  ctx.restore();
}
