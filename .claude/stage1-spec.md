# Stage 1 — Math Them Together MVP spec

## Objective
Create a calm, playful education hub with a front-page dashboard and a complete
browser game in which the learner combines six generated numbers with arithmetic
to get as close as possible to a seventh target.

## Acceptance criteria
1. The repository runs as a static site by opening `index.html` or serving the
   directory with a basic local web server.
2. The dashboard names the product, explains the learning purpose, presents the
   game as the featured learning system, and provides a clear start action.
3. A game round generates six visible numbers and one visible target. A new
   round changes the puzzle.
4. The learner can build an arithmetic expression using every number exactly
   once, using `+`, `−`, `×`, and `/`, with no division by zero.
5. The UI shows the current expression, running result, remaining numbers,
   completion state, distance from target, and a meaningful score.
6. Reset/undo and new-round actions work without page reload. Completed rounds
   explain the result and provide a next action.
7. Keyboard focus, semantic labels, visible focus styles, sufficient contrast,
   and a live status region are present for core controls.
8. A design system is documented in `README.md` and implemented through shared
   CSS tokens, typography, spacing, color, component, and interaction patterns.

## Non-goals
- Accounts, leaderboards, cloud persistence, backend APIs, analytics, or
  multiplayer.
- A full curriculum, teacher dashboard, or answer solver.
- Supporting arbitrary operator precedence; the MVP evaluates left-to-right so
  the learner can see each step.

## Design direction
Use a warm editorial learning interface: ink navy, paper cream, coral action
color, and mint success color. Use a display serif for confidence and a
friendly sans-serif for controls. Use rounded cards, thin borders, generous
spacing, and small moments of motion without relying on animation to convey
meaning.

## Risks
- A sequential expression builder is easier to understand but less expressive
  than a full equation editor.
- Random puzzles are not guaranteed to have an exact solution; the product
  should celebrate closeness rather than imply perfection.

