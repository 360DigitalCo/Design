# Design rules

This file says how 360 should look and move. It exists because the pages grew one at a time and ended up with
slightly different buttons, dark backgrounds and corner sizes. Where the repo already agreed with itself, this
file just writes it down. Where it did not, a choice is made here, and the old values are listed near the end so
they can be cleaned up as pages get touched. If you want to change a rule, change it here in the same pull request.

## Two kinds of screen

Every screen is either part of 360's face or a tool people use to get something done.

Face screens are the home page, search, new tab, welcome and about pages, app launchers, anything that
loads or confirms something, and anything marketing or docs. They use the 360 style described below: flat,
outlined, quick, no resting shadows.

Tool screens are lists and forms: history, downloads, bookmarks, passwords, permissions, account settings, admin
tables, error pages. People come to these already knowing how a list or a settings page should work, so they
copy a familiar Material Design 2 look: cards with a little shadow, outlined text fields, a narrow switch. This
is our own CSS imitating that look. We do not load Material's library or code.

Three exceptions keep the two from fighting each other.

- Dialogs, menus, loaders and toasts are always the 360 versions, even on a tool screen.
- A tool screen keeps 360's colours, font, tone and the gradient on its primary button. Only shape, depth and
  field style change.
- A single component is one style or the other. Never a button with a Material shadow and a 360 hover fill.

When it is not obvious which kind a screen is, treat it as a face screen.

## Colour

The base tokens already live in `assets/css/main.css`. Use those names and do not write the hex values again.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f3f4f7` | `#050509` (`--bgd`) |
| `--txt` | `#111827` | `#e7e7ea` (`--txtd`) |
| `--mut` | `#6b7280` | `#a3a7b3` (`--mutd`) |
| `--br` | `rgba(148,163,184,.4)` | same |
| `--a` | `#3b82f6` | same |
| `--a2` | `#06b6d4` | same |

`--a` and `--a2` are the defaults, not fixed colours. People can pick a theme (ocean, midnight, sunset, mint,
neon, mono) and everything that uses the accent has to follow it. That includes loading bars, active switches,
focus rings and the primary button. Never hardcode `#3b82f6` in a component.

The primary action gets `linear-gradient(135deg, var(--a), var(--a2))`. So do the "on" state of a switch and the
fill of a progress bar. Nothing else gets the gradient.

Status colours are red `#ef4444` for danger and errors, green `#22c55e` for success, amber `#f59e0b` for
warnings. Do not use colour alone to say something. Pair it with text or an icon.

Panels in dark mode sit one step above the background (for example `#1a2236` on `#121826`), with a line colour
a little lighter than the panel (`#2c3550`). Pick these two for any new dark panel instead of inventing a third.

Every screen has to work in light and dark, and has to follow the system setting unless the person chose one.

## Type

System font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`. Form controls inherit it
(`font-family: inherit`), which most pages already do. Monospace is `ui-monospace, SFMono-Regular, Menlo, monospace`.
A display face may be used for the logo and very large headings but never for body text or controls.

Sizes: 12 for captions and group headings, 14 for body and controls, 16 for lead text and for inputs on phones
(smaller makes iOS zoom in), 18 for dialog titles, 24 and up for page titles. Weights are 400, 500, and 600 or
700 for headings. Tracking on buttons is `-0.01em`.

Write labels in sentence case. Say what the person can do. No exclamation marks, no blame, no jargon. A button
says what it does ("Clear history"), not "OK".

## Shape and space

Space comes in multiples of 4. The usual steps are 8, 12, 16 and 24.

| Thing | Radius |
|---|---|
| Buttons | 6px |
| Menus, fields, small cards | 8px |
| Cards and panels | 12px |
| Dialogs | 16px |
| Chips and tags | 999px |

Content widths: 640px for a form or a single column of text, 900px for lists and settings, 1200px for
dashboards. Breakpoints are 640px (phone), 900px (tablet) and 1200px (wide). The repo has a handful of 600, 700,
760 and 768 breakpoints from earlier pages. Move them to the three above when you are in there anyway.

## Depth

Face screens have no resting shadows. A line (`--br`) does the separating. Only things that float above the page
get a shadow: menus `0 8px 24px rgba(0,0,0,.18)`, dialogs `0 20px 50px rgba(0,0,0,.25)`.

Tool screens use three levels of Material-style elevation. Level 1 is for cards, level 2 for the top bar and
hovered primary buttons, level 4 for floating menus. In dark mode shadows barely show, so keep the line as well.

The glass looks in `wide.css` and `gallium.css` are optional skins people switch on. They change surfaces and
blur, but the sizes, radii, spacing and motion in this file still apply under them.

## Components

Buttons. The 360 button has a 1px outline at about 30% of the text colour, a 6px radius, and a fill that slides
up from the bottom on hover while the text colour flips. That is `.c-ripple-btn` in
`.templates/buttonTemplate.html`. The primary button is the same shape filled with the gradient, with no shadow.
Put one primary button on a screen. On a tool screen the button is outlined with accent text, 36px high, and the
primary one is a filled button with a level 1 shadow that rises to level 2 on hover. No uppercase.

Fields. 8px radius and a 1px line on face screens, focus is the accent border plus a soft 3px ring. On tool
screens the field is a 40px outlined box, 6px radius, and focus thickens the border to 2px in the accent colour.
Always keep a visible label or placeholder. Show the problem under the field in the danger colour.

Switches. Face screens use the 40 by 23 track with a 17px knob inset 3px, filled with the gradient when on, with
the knob gliding across. Tool screens use the narrow 14px track with a 20px knob that sits above it and casts a
shadow. A switch that is redrawn by a script must animate from where it was, not jump.

Dialogs. 16px radius, 1px line, 24px padding, title 18px, actions on the right with cancel first and the
confirming action last. The backdrop is dark with a light blur and fades in over 200ms. Escape and a click
outside both cancel. Anything destructive asks first and names what will be removed.

Menus and dropdowns. Panel colour, 1px line, 8px radius, 4px padding, items with a 5px radius that tint on
hover. Arrow keys move through them and Escape closes.

Lists. Rows at least 52px tall on tool screens with a thin divider. Group headings are short and plain, for
example "Today - Tuesday, December 1, 2026".

Empty states say what belongs here and what to do next, in one or two lines.

## Motion

Hover colour and background changes take 150ms. Opacity and small moves take 200ms. Panels and drawers take 300ms.
Use `ease-out` by default and `cubic-bezier(0.25, 1, 0.5, 1)` for the button fill. Dialogs come in with
`cubic-bezier(0.16, 1, 0.3, 1)`.

The ripple on a press starts at the pointer and grows to 2.3 times its starting size while it fades. Its length
depends on what was pressed. Up to a 48px control it lasts 1.2s. Past that, add 0.25s for every further 100px,
and stop at 2.6s. A wave crossing a wide row should feel slower than one on a small switch. Turn the ripple off
for anything that is not a real control, and for people who have chosen reduced motion.

Never animate opacity from zero on page load. Content that fades in after the page has already drawn looks like a
flicker. A short slide of a few pixels is fine.

Every animation stops under `prefers-reduced-motion: reduce`, and under any in-app motion off setting.

## Loading

Do not show a blank page while something loads. For page loads, draw a thin bar (3px) along the top edge of the
page in the accent colour. It creeps forward fast at first and then slowly, never reaching the end by itself,
jumps to the end when loading finishes and then fades out in about 300ms. If the same view starts loading again,
the bar starts again from zero.

For a block of content inside a page, use the ring spinner (28px, 3px stroke, accent on the top) or the sliding
progress segment from `loadingTemplate.html`. Do not leave a spinner running with no way out. After about ten
seconds say what is happening and offer to try again.

## First paint

The first thing drawn must already be right. Set the theme, accent, light or dark scheme and the font in the HTML
and CSS that the server or build produces, not in a script that runs after the page has drawn. A script that
applies the theme afterwards makes the whole page jump from the default look to the real one, and this is the
most visible kind of flicker. In practice: put the theme as attributes on `<html>`, put the accent as inline CSS
variables on `<html>`, set `color-scheme`, and give `body` its font and background in the stylesheet. Scripts may
still change these later when the person changes a setting.

## Accessibility

Text is at least 4.5:1 against its background (3:1 for large text and icons). Every control has a visible
`:focus-visible` style. Everything works from the keyboard, with a sensible tab order. Icon buttons need an
`aria-label`. Targets are at least 32px, and 44px on touch screens (`@media (hover: none) and (pointer: coarse)`).
Respect reduced motion everywhere.

## Old values to clean up

These exist in the repo today and are not the rule. Move them when you touch the page.

- Dark page backgrounds that are not `--bgd`: `#07071a` (settings), `#0b0f19` (templates), `#0a0f1e`, `#0d1322`.
- Dialog radius 14px in `confirmationTemplate.html` and 18px in `assets/css/main.css`. The rule is 16px.
- Field radius of 10px and 18px on several pages. The rule is 8px.
- Breakpoints at 600, 700, 760 and 768.
- Hardcoded `#3b82f6` and `#06b6d4` in page styles instead of `--a` and `--a2`.
- Pages that hide the page until a script has finished, or fade the body in from zero opacity.

## Before you open a pull request

Check that it works in light and dark, with the keyboard only, and with reduced motion on. Check that the colour
comes from tokens and that the accent follows the theme. Say in the pull request which kind of screen it is. If
AI helped, say so, as `AI_POLICY.md` asks.
