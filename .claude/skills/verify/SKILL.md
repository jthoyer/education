---
name: verify
description: Verify the Education static site, Math Them Together, Wordle, 2048, Pattern spotter, Sound builder and the science games.
---

# Verify Education

From the repository root:

```bash
node --check app.js
node --check wordle.js
node --check wordle-words.js
node --check pattern.js
node --check sounds.js
node --check appbar.js
node --check 2048-fit.js
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser and check:

1. The dashboard loads without console errors and links to `math.html`,
   `wordle.html`, `2048.html`, `pattern.html`, `sounds.html`, `circuits.html`,
   `waves.html`, `crayon.html`, `fold.html` and `sandboxels.html`, `projectile.html`, `balance.html`, `area.html`,
   `functions.html` and `fractions.html`. The four shelf tiles jump to each shelf, and the counts read `15 / 15`.
2. No game opens as an overlay or popup; each link navigates to its own page in
   the same tab.
3. Each game page shows the Education brand and an “All systems” link, and both
   return to `index.html`.
4. Math: the page shows six cards and a target; New puzzle changes them; Reveal
   answers shows routes and a strategy tip without a modal.
5. Wordle: typing (or the on-screen keyboard) fills the grid; Enter submits;
   Backspace deletes; invalid words are rejected; colours match the answer.
6. Wordle: solve or exhaust six guesses, confirm the result panel, Next game,
   Share, the archive toggle, Today’s puzzle, and that solved puzzles survive a
   reload.
7. 2048: the page loads the hosted game in its frame (needs network), the board
   takes arrow keys after a click, and the credit and original link show.
8. Pattern spotter: pick a wrong piece (it greys out and a hint shows, no penalty),
   then the right one (the gap fills and the rule shows); Next pattern leads on;
   after five patterns the step-done panel offers Next step; finished steps show
   a tick and survive a reload.
9. Sound builder: Say it (Check reveals the sound; Got it and Needs another look both
   move on), Find the word (wrong greys out with a hint, right moves on), Build the
   word (tap sounds in order; a wrong tile shakes with a hint). The step-done panel
   lists sounds marked for another look; ticks survive a reload.
10. Science and Build & test pages: `circuits.html`, `waves.html`, `crayon.html`, `fold.html`, `projectile.html`, `balance.html`, `area.html`,
   `functions.html` and `fractions.html` load
   their hosted game in a frame (needs network). `sandboxels.html` is a launch page:
   its button points to `https://sandboxels.r74n.com/` and opens in the same tab.
11. Every game page has a Refresh button in its header; clicking it reloads the page.
12. On a phone and an iPad (touch, portrait and landscape), each game fills the screen under a slim header
    with Refresh and All systems; framed pages do not scroll; the 2048 board shows in full.
    On a phone, the bottom app bar (Home, Continue, Refresh) shows on the dashboard only. Continue opens the last other game played, or reads "Games" when none; Refresh reloads.
13. Escape does not close anything, focus rings stay visible, and layouts hold at
   phone width.
14. `.claude/rules/education.md` is still accurate for the structure you tested.
