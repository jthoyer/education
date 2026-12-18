# Education

This repository is the Education learning hub. The binding rules for structure,
navigation, styling, and gameplay live in `.claude/rules/education.md`. Read that
file before changing the project.

Non-negotiables:

- No popups, overlays, modals, or full-screen dialogs for games.
- Every game is a standalone page (`math.html`, `wordle.html`, `2048.html`, …).
- Dashboard game actions link to those pages in the current tab, and every game
  page links back to `index.html`.
- Games made by others are linked and framed, not copied, unless we must change them.
- Math Them Together stays paper-first; Wordle stays a six-guess five-letter game.
- Run `node --check` on changed scripts and exercise the page in a browser.
