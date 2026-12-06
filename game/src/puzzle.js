// puzzle.js — the game state machine for The Lantern Keeper's Last Light.
//
// One room, one night, one job: relight the lighthouse lamp before the
// fishing boats come home. The lamp needs oil, then a spark. The sea chest
// holds the flint striker, and it is locked. Old Tomas remembers everything
// the player has already done, and his hints change with it.

export const PHASE = {
  INTRO: 'intro',
  LAMP_OILED: 'lamp_oiled',
  CHEST_OPEN: 'chest_open',
  LIT: 'lit',
};

export function createGameState() {
  return {
    // Story flags the NPC remembers.
    metTomas: false,
    askedAboutKey: false,
    chestUnlocked: false,
    flintTaken: false,
    lampOiled: false,
    lampLit: false,
    lampExamined: false,
    radioPlayed: false,
    // What the player is holding in their hand right now (item id or null).
    selectedItem: null,
    // The line currently shown in the dialogue bar, or null.
    dialogue: null,
    // Who is speaking the current line: 'mira' or 'tomas'.
    speaker: 'mira',
    // Moves the player has made; shown on the win screen.
    moves: 0,
    won: false,
  };
}

export function lampPhase(state) {
  if (state.lampLit) return PHASE.LIT;
  if (state.chestUnlocked) return PHASE.CHEST_OPEN;
  if (state.lampOiled) return PHASE.LAMP_OILED;
  return PHASE.INTRO;
}

// Using an inventory item on a hotspot. Returns the dialogue line to show,
// or null when the combination means nothing and the hotspot's own line
// should play instead.
export function useItemOn(state, itemId, hotspotId) {
  state.moves += 1;
  if (hotspotId === 'chest' && itemId === 'key' && !state.chestUnlocked) {
    state.chestUnlocked = true;
    return { speaker: 'mira', text: 'The brass key turns with a soft click. Inside, wrapped in oilcloth — a flint striker!' };
  }
  if (hotspotId === 'chest' && itemId === 'key' && state.chestUnlocked) {
    return { speaker: 'mira', text: 'The chest is already open. The flint is mine now.' };
  }
  if (hotspotId === 'lantern' && itemId === 'oil' && !state.lampOiled) {
    state.lampOiled = true;
    return { speaker: 'mira', text: 'I tip the oil can. The wick drinks it in, dark and shining. Now it only needs a spark.' };
  }
  if (hotspotId === 'lantern' && itemId === 'oil' && state.lampOiled) {
    return { speaker: 'mira', text: 'The wick is already soaked. Any more oil would only spill.' };
  }
  if (hotspotId === 'lantern' && itemId === 'flint' && state.lampOiled && !state.lampLit) {
    state.lampLit = true;
    state.won = true;
    return { speaker: 'mira', text: 'The flint catches — and the lamp wakes! Gold light pours over the bay. The boats will see us tonight.' };
  }
  if (hotspotId === 'lantern' && itemId === 'flint' && !state.lampOiled) {
    return { speaker: 'mira', text: 'Sparks alone will not catch on a dry wick. The lamp needs oil first.' };
  }
  if (hotspotId === 'lantern' && itemId === 'flint' && state.lampLit) {
    return { speaker: 'mira', text: 'The lamp is already burning bright. Let it shine.' };
  }
  return null;
}

// Plain clicking (no item in hand) on a hotspot. Returns a dialogue line.
export function examineHotspot(state, hotspotId) {
  state.moves += 1;
  if (hotspotId === 'lantern') {
    state.lampExamined = true;
    if (state.lampLit) {
      return { speaker: 'mira', text: 'The lamp burns steady and gold. Somewhere out on the water, a boat turns toward home.' };
    }
    if (state.lampOiled) {
      return { speaker: 'mira', text: 'The wick glistens with oil, waiting. One spark is all it needs.' };
    }
    return { speaker: 'mira', text: 'The great lamp is cold and dark. The wick is dry as bone — it needs oil, and then a spark.' };
  }
  if (hotspotId === 'radio') {
    state.radioPlayed = true;
    if (!state.metTomas) {
      state.metTomas = true;
      return { speaker: 'tomas', text: 'Tomas: "Evening, Mira. The boats are out past the point, and your lamp is dark. They will be watching for it."' };
    }
    if (!state.chestUnlocked) {
      state.askedAboutKey = true;
      return { speaker: 'tomas', text: 'Tomas: "Your grandfather kept the flint in the sea chest, and the key never leaves your pocket. Funny what we forget when we worry."' };
    }
    if (!state.lampOiled) {
      return { speaker: 'tomas', text: 'Tomas: "Oil first, spark second — same as your grandfather taught us. The lamp will do the rest."' };
    }
    if (!state.lampLit) {
      return { speaker: 'tomas', text: 'Tomas: "The wick is ready. Strike the flint, girl. The bay is holding its breath."' };
    }
    return { speaker: 'tomas', text: 'Tomas: "There she burns! I can hear the boats turning already. Your grandfather would be proud, Mira."' };
  }
  if (hotspotId === 'chest') {
    if (!state.chestUnlocked) {
      return { speaker: 'mira', text: 'The sea chest is locked tight, salt in its hinges. The brass key in my pocket should fit.' };
    }
    if (!state.flintTaken) {
      state.flintTaken = true;
      return { speaker: 'mira', text: 'I lift out the flint striker — grandfather’s, worn smooth by his hands. This will wake the lamp.' };
    }
    return { speaker: 'mira', text: 'The chest stands open and empty now, smelling of cedar and old rope.' };
  }
  return { speaker: 'mira', text: 'Nothing more to see here.' };
}

// The opening line, shown when the game begins.
export function openingLine() {
  return {
    speaker: 'mira',
    text: 'The lamp is dark, the boats are out, and night is coming down on Gullrock Bay. I have a key, an oil can — and one chance to get this right.',
  };
}
