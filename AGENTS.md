# Education

This repository is the Education learning hub. The binding rules for structure,
navigation, styling, and gameplay live in `.claude/rules/education.md`. Read that
file before changing the project.

Non-negotiables:

- No popups, overlays, modals, or full-screen dialogs for games.
- Every game is a standalone page (`math.html`, `wordle.html`, `2048.html`, `pattern.html`, `sounds.html`, the science and Build & test pages, …).
- The dashboard is shelved by subject. Put a new game on its subject shelf and update the counts.
- Every game page has a Refresh button in its header, and the dashboard gets a bottom app bar on phones (Home, Continue, Refresh), both from `appbar.js`.
- On phones and iPads a game fills the screen under a slim header.
- Dashboard game actions link to those pages in the current tab, and every game
  page links back to `index.html`.
- Games made by others are linked and framed, not copied, unless we must change them.
- If a host blocks framing, the page is a launch page with one link to the maker's site (Sandboxels).
- Pattern spotter has no timer, score or penalty: a wrong answer gets a hint.
- Sound builder has no clock, score or penalty, and uses only words written for this site.
- Math Them Together stays paper-first; Wordle stays a six-guess five-letter game.
- Run `node --check` on changed scripts and exercise the page in a browser.
