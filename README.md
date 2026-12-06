# best-point-and-click-game-20261206-2000-001

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Fajargh/best-point-and-click-game-20261206-2000-001/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Fajargh/best-point-and-click-game-20261206-2000-001/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Lantern Keeper's Last Light** — an original point-and-click adventure set on Gullrock Bay at dusk. The lighthouse lamp has gone dark on the night the fishing boats come home, and Mira the keeper has one chance to relight it: a brass key, an oil can, a locked sea chest, and Old Tomas, who remembers everything you have already done. Click the glowing hotspots, talk, oil the wick, strike the flint — and bring the boats home.

A complete point-and-click game: a painted scene with a character, three hotspots that look usable (the brass lantern, the old radio, the sea chest), a dialogue line, and an inventory strip with two objects in it. Played with keyboard and mouse in desktop Chrome, from static files only — no build step, no network requests. The NPC's hints change with what you have already solved, and the lamp's light answers the moment you strike the flint.

## Run it

```sh
node --version # 22.18 or later
python3 -m http.server 8080 --directory game
# open http://localhost:8080 in desktop Chrome
```

Or serve `game/` with any static HTTP server and open `index.html`. Keyboard: Tab moves between hotspots, Enter uses one, 1-3 pick an inventory item, Esc closes a conversation.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8cvj6bwy&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
