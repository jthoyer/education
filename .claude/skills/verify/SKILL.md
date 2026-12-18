---
name: verify
description: Verify the Education static site, Math Them Together, Wordle and 2048.
---

# Verify Education

From the repository root:

```bash
node --check app.js
node --check wordle.js
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser and check:

1. The dashboard loads without console errors and links to `math.html`,
   `wordle.html` and `2048.html`.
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
8. Escape does not close anything, focus rings stay visible, and layouts hold at
   phone width.
9. `.claude/rules/education.md` is still accurate for the structure you tested.
