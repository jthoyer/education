# Education ruleset

These rules govern the Education learning hub. Read them before changing
structure, navigation, styling, or any game. When a rule and a new idea
conflict, change the idea or update this file deliberately — do not quietly
break the rule.

## 1. No popups

- Games must not open as overlays, modals, dialogs, drawers, or full-screen
  popups over the dashboard.
- Do not add fixed-position `.game-overlay` containers, backdrop dimming,
  `aria-modal` game dialogs, or open/close state for a game.
- The dashboard stays a dashboard. A game is its own page.

## 2. Games are standalone pages

- Every game lives in its own HTML file at the repository root:
  `math.html`, `wordle.html`, `2048.html`, `pattern.html`, `sounds.html`, `circuits.html`,
  `waves.html`, `crayon.html`, `fold.html`, `sandboxels.html`, `projectile.html`, `balance.html`,
  `area.html`, `functions.html`, `fractions.html`, and any future game.
- A game page loads `styles.css` plus only the scripts it needs (a game may
  keep its word or puzzle data in its own file, as `wordle-words.js` does).
- A game page uses the shared game page shell: the `game-page` body class,
  the `game-page-header` with the Education brand linking to `index.html`,
  and an "All systems" back link to `index.html`.
- Every game page header has a Refresh button (`data-refresh`, wired by
  `appbar.js`) beside "All systems". A home-screen web app has no browser
  reload, so the page supplies one. It reloads in place and is not a close button.
- On phones, `appbar.js` adds a bottom app bar to the dashboard only: Home, Continue (the last other game played, kept in `localStorage`
  inside a `try/catch`) and Refresh. It is a fixed bar, not an overlay, and it
  opens nothing over the page. The desktop layout has no bar.
- On phones and iPads a game fills the screen. The header is slim (brand,
  Refresh, "All systems") and is the way back; there is no bottom bar. The
  decorative headings are hidden from sight but stay for screen readers. The
  touch rules are one `@media` block at the end of `styles.css`.
- Framed games (`game-page--frame`) take all the height under the header, with
  a one- or two-line credit below. The page itself does not scroll. The short
  credit hides the `.credit-lede` sentence; the maker and "Open the original"
  always show.
- `2048-fit.js` scales the hosted 2048 page so its board fills the frame. Its
  sizes are measured from that page: re-check them if the host changes it.
- Game pages have no close button and no Escape-to-close behaviour. Returning
  to the hub is a normal link navigation.
- **Hosted games.** A game made and hosted by someone else (today: 2048, the PhET simulations, Crayon Contraptions and Fold & Fly) is
  not copied here. Its page uses the same shell and embeds the maker's site in
  an inline `iframe` with a descriptive `title`, plus a credit and an
  "Open the original" link. The frame sits in the page flow, never over it.
  Copy a game into this repo only when we need to change it (see README,
  "Link or clone").
- **Games that refuse framing.** Test every hosted game in a frame first. If
  the host blocks framing (Sandboxels does), the page is a launch page: same
  shell, a short description, a credit, and one link that opens the maker's
  site in the same tab. Never frame a blank page.
- Game page titles and headings are unique and descriptive, and each page has
  exactly one `h1`.

## 3. Opening and navigation

- Dashboard game actions are real links, not script-driven buttons.
- Games open in the current tab. Do not use `target="_blank"`, popup windows,
  or `window.open` unless this rule is explicitly changed.
- Every game page must return to `index.html` through the brand and the
  "All systems" link, and the browser back button must work normally.
- Dashboard links always use relative paths, so the site works from
  `file://` and from a static host.

## 4. Dashboard structure

- `index.html` is the only dashboard. It lists playable systems as cards with
  a status pill, a short description, and a direct link.
- A playable card links to its page. An unbuilt card is marked "Coming next"
  and must not link to a missing file.
- Games sit on subject shelves: Numbers & patterns, Build & test, Science &
  engineering, Words & reading. A shelf picker of four tiles under the hero jumps to each. Each shelf is a `section.shelf-group` with a heading, a note and
  a game count; the shelf picker links to each one. A new game goes on
  the shelf for its subject. Start a new shelf only when a subject has two
  games or more.
- Keep the shelf count (`15 / 15`) and each shelf's count in step with playable
  systems versus total systems.
- Each shelf is a grid of equal cards (art, status pill, skill, title, blurb,
  one button). When a system is planned but unbuilt, show it below the shelf
  as a dashed, unlinked "Coming next" card. Today every system is built, so
  there is none.
- Remove dead game markup and unused scripts from the dashboard when a game
  moves to its own page.

## 5. Learning design

- Low stakes, high attention: no grades, timers, or streak pressure.
- Math Them Together is paper-first. Show the cards and target; let the
  learner work on paper before revealing routes.
- Wordle gives six guesses, marks right letter/right spot and right letter/
  wrong spot, and only accepts five-letter words from its word list (about 12,000 words,
  with 496 of them used as answers).
- Pattern spotter is graded in steps of five patterns. A wrong answer gets a
  hint and no penalty; a right answer says what changed and what stayed.
  Patterns are made up as you play, and progress is the steps finished.
- Sound builder drills a few sounds at a time in three kinds of round: say it
  (self-checked, no marking), find the word, build the word. A wrong answer gets
  a hint and no penalty. Its words and key words are written for this site; do
  not copy a commercial phonics programme's lists, order or name.
- Every result screen offers one clear next action.

## 6. Visual system

- Use the tokens in `styles.css`: ink `#182331`, paper `#f6f1e8`, card
  `#fffdf8`, coral `#f4775c`, mint `#b8dfc4`, plus blue, yellow, and lavender
  accents.
- `Fraunces` for display headings, numbers, and game prompts. `DM Sans` for
  navigation, labels, controls, and body text.
- Rounded cards (22px), pill buttons, thin borders, generous spacing.
- No dark modal chrome, no blurred backdrops, no floating panels over page
  content.
- New components reuse existing classes where they fit. Add a new class only
  when the pattern is genuinely new, and style it in `styles.css`.

## 7. Accessibility and behaviour

- Every interactive control has a visible `:focus-visible` outline.
- State changes and results are announced through a live status region.
- Colour is never the only signal: Wordle tiles and keys also carry text or
  `aria-label` state.
- Honour `prefers-reduced-motion`.
- Game state that should survive a reload (such as solved puzzles) uses
  `localStorage` inside a `try/catch`.
- No console errors on load or during play.

## 8. Adding a game

1. Create `<name>.html` with the game page shell.
2. Add `<name>.js` and only the styles it needs.
3. Add or update its card on `index.html` with a direct link.
4. Update the shelf count.
5. Run `node --check` on every script and exercise the page in a browser.
6. Update this ruleset and `README.md` if the structure changed.

## 9. Verification

- Static: `node --check appbar.js`, `node --check app.js` and `node --check wordle.js` `node --check wordle-words.js`, and `node --check pattern.js`, `node --check sounds.js`, `node --check appbar.js`, `node --check 2048-fit.js`.
- Serve with `python3 -m http.server 8000` or open the files directly.
- Confirm: dashboard loads clean; each game link lands on its own page; no
  overlay appears; the back link returns to the dashboard; the game's core
  loop works; and the layout holds at phone width.
- The repeatable recipe lives in `.claude/skills/verify/SKILL.md`.
