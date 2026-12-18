# Education

A front-end-only learning hub: one dashboard and standalone game pages. It
currently ships **Math Them Together**, **Wordle** and **2048**.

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
- `2048.html` — a frame around the hosted 2048 game (no code copied).
- `apple-touch-icon.png` (180px) and `icon.svg` — the home-screen and tab icon: the coral brand mark. Every page links both.
- `styles.css` — the shared visual system and game page styles.
- `.claude/rules/education.md` — the binding ruleset for this project.
- `.claude/skills/verify/SKILL.md` — the verification recipe.

## Navigation model

Games are pages, not popups. The dashboard links to `math.html`, `wordle.html` or `2048.html`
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
system, with a dashed "Coming next" card below. At phone widths the shelf stacks
into one column of compact cards, and a persistent
bottom navigation keeps Home, Explore, and Profile within thumb reach. Game
pages drop the dashboard navigation and use the shared game header, with the
panel running edge to edge and the board stacking above the score card.

## Link or clone

Our point of view: **link by default, clone only to change.**

- A hub's value is the shelf and the shared shell, not the code of each game.
  Framing a game keeps its maintenance with its maker and costs us one small
  page.
- Clone (copy with licence and credit) only when we must change the game: fix
  accessibility, remove third-party calls, or keep it working offline.
- Trade-offs of linking: we depend on the host staying up, and the host
  controls what loads. 2048, for example, loads a Twitter share widget inside
  the frame. Check each game before adding it, and drop it if it breaks.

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
