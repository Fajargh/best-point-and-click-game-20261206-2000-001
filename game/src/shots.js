// shots.js — screenshot presets. The game reads ?shot= from the page URL
// and sets a fixed story state, so each screenshot shows the game at a
// different moment, exactly as a player would reach it by playing.
//
//   ?shot=cover  — the opening: Mira, the dark lamp, Tomas, the chest,
//                  the opening line and both starting inventory items.
//   ?shot=play   — mid-game: Tomas has spoken, the chest stands open,
//                  the flint is in hand, the lamp is oiled.
//   ?shot=win    — the lamp is lit, gold light over the bay.

import { createGameState, openingLine } from './puzzle.js';

export function stateForShot(shot) {
  const state = createGameState();
  if (shot === 'cover' || shot === null) {
    state.dialogue = openingLine();
    return state;
  }
  if (shot === 'play') {
    state.metTomas = true;
    state.askedAboutKey = true;
    state.chestUnlocked = true;
    state.flintTaken = true;
    state.lampOiled = true;
    state.selectedItem = 'flint';
    state.moves = 7;
    state.dialogue = {
      speaker: 'tomas',
      text: 'Tomas: "The wick is ready. Strike the flint, girl. The bay is holding its breath."',
    };
    return state;
  }
  if (shot === 'win') {
    state.metTomas = true;
    state.chestUnlocked = true;
    state.flintTaken = true;
    state.lampOiled = true;
    state.lampLit = true;
    state.won = true;
    state.moves = 9;
    state.dialogue = {
      speaker: 'mira',
      text: 'The flint catches — and the lamp wakes! Gold light pours over the bay. The boats will see us tonight.',
    };
    return state;
  }
  state.dialogue = openingLine();
  return state;
}

// The shot name from the page URL, or null for normal play.
export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('shot');
}
