# Design Brief

## Vision
Retro arcade Snake game. Dark charcoal CRT monitor aesthetic. Bright lime green snake, vivid red food, minimal UI chrome. Nostalgic 1980s cabinet feel executed with modern clarity.

## Tone
Authentic arcade — bold, purposeful, zero kitsch. High-contrast colors for gameplay clarity, not decoration.

## Palette

| Token | OKLCH | Usage |
| --- | --- | --- |
| background | 0.12 0 0 | Dark charcoal arcade cabinet |
| primary (snake) | 0.72 0.20 142 | Bright lime green snake segments |
| accent (food) | 0.55 0.28 20 | Vivid red food indicator |
| foreground | 0.90 0 0 | Light grey score & text |
| border | 0.25 0 0 | Subtle grid/UI dividers |
| secondary | 0.25 0 0 | Button backgrounds |

## Typography
- Display: Space Grotesk (geometric, futuristic arcade)
- Body: Figtree (clean, readable, retro-modern)
- Mono: Geist Mono (score/code aesthetic)

## Shape Language
- Game grid cells: 0px radius (perfect squares)
- UI buttons: 4px radius, crisp
- Shadows: minimal, arcade-authentic (no glow)

## Structural Zones
- Header: Dark background, score in monospace, no border
- Game board: 20x20 grid, dark background with subtle borders
- Footer: Control buttons (START/RESTART) in arcade style

## Component Patterns
- `.arcade-button`: Primary action (lime green, bold)
- `.arcade-button-secondary`: Secondary action (grey border)
- `.grid-cell-snake`: Green cell state
- `.grid-cell-food`: Red cell state
- `.score-display`: Monospace score readout

## Spacing & Rhythm
Dense grid (0.25rem cell padding), minimal whitespace. Buttons spaced 1rem below board. Title 2rem above.

## Motion
Crisp state changes (snake movement, food consumption). No easing animations — instant feedback for arcade authenticity.

## Anti-patterns
No gradients, no glow effects, no transparency. Color contrast is the sole design statement.

## Signature Detail
Authentic OKLCH-based arcade color palette mapped to Tailwind tokens — lime/red/charcoal combo that recalls CRT phosphor display.
