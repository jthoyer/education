# Education

A front-end-only learning hub: one dashboard and standalone game pages. It
currently ships fifteen games on four subject shelves.

- **Numbers & patterns:** Math Them Together, Pattern spotter, 2048.
- **Words & reading:** Wordle, Sound builder.
- **Build & test:** Projectile Motion, Balancing Act, Area Model Multiplication, Function Builder, Fractions: Intro.
- **Science & engineering:** Sandboxels, Circuit Construction Kit, Wave Interference, Crayon Contraptions, Fold & Fly.

## Run it

Open `index.html` directly, or serve this folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Files

- `index.html` — the dashboard and learning shelf.
- `math.html` + `app.js` — Math Them Together, a paper-first number game.
- `wordle.html` + `wordle.js` — Wordle with a 30-puzzle archive.
- `wordle-words.js` — the word lists: 496 answers and about 12,000 more accepted
  guesses (from the MIT-licensed npm package `word-list`; its notice is in the file).
- `pattern.html` + `pattern.js` — Pattern spotter, a graded pattern game.
- `sounds.html` + `sounds.js` — Sound builder, a graded phonics game.
- `2048.html`, `circuits.html`, `waves.html`, `crayon.html`, `fold.html`, `projectile.html`, `balance.html`, `area.html`, `functions.html`, `fractions.html` — frames around hosted games (no code copied).
- `sandboxels.html` — a launch page. Sandboxels blocks framing, so the page describes it and links to the maker's site.
- `apple-touch-icon.png` (180px) and `icon.svg` — the home-screen and tab icon: four pastel tiles on ink navy, one per game, with a coral dot in the gap. Every page links both.
- `2048-fit.js` — scales the hosted 2048 page to fill a phone or iPad screen.
- `appbar.js` — the phone app bar (Home, Continue, Refresh) on the dashboard, and the Refresh button in each game page header. Built for the home-screen web app, which has no browser reload or address bar.
- `styles.css` — the shared visual system and game page styles.
- `.claude/rules/education.md` — the binding ruleset for this project.
- `.claude/skills/verify/SKILL.md` — the verification recipe.

## Navigation model

Games are pages, not popups. The dashboard links to `math.html`, `wordle.html`, `2048.html`, `pattern.html`, `sounds.html` or a science page
in the current tab. Each game page uses the shared header: the Education brand
and an “All systems” link both return to `index.html`. There is no close button
and no Escape-to-close behaviour. See the ruleset before adding a game.

## Design system

### Point of view

The interface makes learning feel like finding something. It is warm,
editorial, and low-pressure: cream paper for the canvas, ink navy for
confidence, coral for invitation/action, and mint for progress.

### Tokens

- **Ink:** `#182331` — primary text, dark surfaces, strong contrast
- **Paper:** `#f6f1e8` — page background
- **Card:** `#fffdf8` — raised surfaces
- **Coral:** `#f4775c` — primary action and emphasis
- **Mint:** `#b8dfc4` — featured learning surface
- **Blue / yellow / lavender:** supporting system accents
- **Radius:** 22px cards, 999px pills, 12–16px controls
- **Spacing:** 8px base rhythm, with 24/48/80px section steps

### Typography

`Fraunces` is the expressive display face for learning prompts, numbers, and
headlines. `DM Sans` handles navigation, labels, controls, and supporting text.
The fallback stack keeps the layout usable if fonts are unavailable.

### Components

- **Button / link-button:** rounded, concise label, arrow only when it signals
  movement.
- **Card:** bordered, soft paper surface, generous internal space.
- **Eyebrow:** uppercase micro-label with coral dot.
- **Number card:** large, high-contrast, tactile selection target.
- **Status pill:** short state label; never the only way state is communicated.
- **Game page shell:** brand and back link above a single game panel. No overlay.

### Interaction rules

Every action has a visible state. Focus rings are dark and 3px. Game progress
is announced through a live status region. Reduced-motion preferences disable
transitions. The math game deliberately leaves the working to the learner:
cards are presented clearly, but calculations happen with pen and paper.

### Mobile behaviour

The front screen is a hero and a shelf of equal cards, one per playable
system, in a two-column grid (a "Coming next" card appears below when a system is unbuilt). At phone widths the shelf stacks
into one column of compact cards, and a persistent
bottom navigation keeps Home, Explore, and Profile within thumb reach. On phones and
iPads a game page fills the screen under a slim header that leads back to the
dashboard, with the board stacking above any score card.

## Link or clone

Our point of view: **link by default, clone only to change.**

- A hub's value is the shelf and the shared shell, not the code of each game.
  Framing a game keeps its maintenance with its maker and costs us one small
  page.
- Clone (copy with licence and credit) only when we must change the game: fix
  accessibility, remove third-party calls, or keep it working offline.
- Trade-offs of linking: we depend on the host staying up, and the host
  controls what loads. 2048, for example, loads a Twitter share widget inside
  the frame. Check each game before adding it, and drop it if it breaks. If a
  host blocks framing, use a launch page, as Sandboxels does.

## Game rules

### Math Them Together

Each round creates six cards from Countdown-style small numbers (1–10) and
large numbers (25, 50, 75, 100), plus a target from 100–999. Use each card at
most once and work through addition, subtraction, multiplication, and division
on paper. Division by zero and divisions that leave a remainder are useful
constraints to notice. Reveal answers to compare routes; closeness is the goal.

### 2048

Slide the tiles with the arrow keys (or swipe). Equal tiles merge when they
touch. Reach the 2048 tile. The game is by Gabriele Cirulli; the version framed
here is hosted at `mgarciaisaia.github.io/2048`.

### Science & engineering

Five hosted games, all free to play in the browser.

- **Sandboxels** by R74n: pour sand, water, fire and plants and see what reacts. Open-ended, so the page carries a note for grown-ups.
- **Circuit Construction Kit: DC** and **Wave Interference** by PhET, University of Colorado Boulder.
- **Crayon Contraptions** by winchxyz (MIT): draw a ramp and set off the chain reaction.
- **Fold & Fly** by StewAlexander-com (MIT): fold a paper plane and test the flight.

We have checked that each page loads and links back. We have not played the framed games in depth.

### Build & test

Maths you do with your hands. Five hosted PhET simulations (University of Colorado Boulder, free to use with credit).

- **Projectile Motion:** fire a cannon, change angle and speed, predict where it lands.
- **Balancing Act:** balance a seesaw. Weight and distance both count.
- **Area Model Multiplication:** a multiplication is a rectangle. Split it to see the parts.
- **Function Builder:** feed numbers into a machine and find the hidden rule.
- **Fractions: Intro:** cut shapes into equal parts and shade some.

Each one loaded in a frame at desktop and phone width. We tried a first move in each: the cannon fired, the plank tilted, the area changed its numbers, and Function Builder and Fractions opened their first screen. We have not played every mode. Density and Desmos Marbleslides were left out: Density is more science than maths, and Marbleslides opens a teacher sign-in page, not a game.

### Pattern spotter

Six steps, five patterns each: Repeats, Counting on, Skips, Grow and shrink, Two
steps, and Taking turns. Each pattern shows a row with a gap and four pieces to
choose from. A wrong piece greys out with a hint and costs nothing. The right
piece fills the gap and says what changed and what stayed. There is no score or
clock. Patterns are generated as you play, and finished steps are remembered in
`localStorage`.

### Sound builder

Eight steps of five or six sounds each: short vowels, two sets of consonants, two
letters with one sound (`sh`, `ck`), vowel teams (`ai`, `ee`), r-sounds, sound
pairs, and tricky spellings (`kn`, `tion`). Each step mixes three rounds. **Say
it**: say the sound aloud, check it, and mark it "Got it" or "Needs another
look" (nothing is marked wrong). **Find the word**: pick the word that has those
letters. **Build the word**: tap the sounds of a word in order. There is no score
or clock, and a wrong choice gets a hint. A "Hear the word" button uses the
browser's speech if it has it. Finished steps are remembered in `localStorage`.
The sounds, key words and word list are written for this site; the game is not
affiliated with any commercial phonics programme.

### Wordle

Six guesses for a five-letter word. Green marks the right letter in the right
spot, yellow marks the right letter in the wrong spot, and grey rules a letter
out. Guesses must be five-letter words from the game's word list. The archive
holds the last 30 daily puzzles: open it to replay any of them, and Next game
serves a random one. Solved puzzles are marked and remembered in
`localStorage`.

## Strategy concepts (math)

- **Scale:** compare the target with the cards before choosing a route. Large
  targets usually need multiplication; smaller gaps can be adjusted with + or −.
- **Backbone:** build a strong approximate result first, then use the remaining
  cards to fine-tune it.
- **Flexibility:** do not spend every useful card at the beginning. Keep a card
  that can correct the final gap.
- **Divisibility:** look for pairs that divide cleanly. A whole-number result
  gives you a stable number to build on.
