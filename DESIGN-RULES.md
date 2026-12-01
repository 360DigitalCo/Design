# 360 design rules

One place that says how 360 products look and behave, so every page, app and template agrees.
It is written from what the existing templates (`.templates/`) and pages already do. Where the repo
had no rule, one is chosen here and marked **(new)**. Change a rule here first, then the code.

## 1. Which style do I use? (the one decision rule)

Every screen is one of two kinds. Pick by asking: **"Is this screen about 360, or about getting a job done?"**

| Kind | Examples | Style |
|---|---|---|
| **Identity surface**: the screen is 360's face, or someone sees it first | Home, search, new tab, welcome, about, apps, music, loading, confirmations, menus, marketing and docs pages | **360 design** (section 3) |
| **Utility surface**: a list, form or settings page people use to manage things and want to feel familiar | History, downloads, bookmarks, passwords, permissions, privacy, error pages, long settings forms, admin tables | **Material Design 2 mock** (section 4) |

Tie-breakers, in order:
1. Dialogs, dropdown menus, loaders and toasts are **always 360**, even on a utility page.
2. A utility page keeps 360's **colours, font, accent gradient on the primary button, and tone** (section 2). Only shape, depth and field style follow the Material mock.
3. Never mix on one component. A button is 360 or Material, never half of each.
4. Unsure? Use 360.

"Material Design 2 mock" means 360's own CSS imitating the look of Material Design 2 (boxes, soft
elevation, outlined fields, a narrow switch). No Material library or Google code is used.

## 2. Shared foundations (both kinds)

**Colour tokens** (existing)
| Token | Light | Dark |
|---|---|---|
| Background | `#fff` / page `#f3f4f7` | `#121826` (deeper `#0d1322`) |
| Panel / card | `#fff` | `#1a2236` |
| Line / border | `#e5e7eb` | `#2c3550` |
| Text | `#111827` | `#eef1f7` |
| Muted text | `#6b7280` | `#98a2b8` |
| Accent | `#3b82f6` | `#3b82f6` (lighten for text on dark) |
| Accent 2 | `#06b6d4` | `#06b6d4` |
| Success | `#3ecf8e` | `#3ecf8e` |

- **Accent gradient** (new): `linear-gradient(135deg, #3b82f6, #06b6d4)`. Use it for the single primary action on a screen, active switches and progress bars. Nowhere else.
- **Dark mode is required.** Every screen follows the system setting and uses the dark column above.
- **Font:** system stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`). A display face such as Syne is allowed for logos and big headings only.
- **Type scale** (new): 12 (captions, group headings) / 14 (body, controls) / 16 (inputs on mobile, lead text) / 18 (dialog titles) / 24+ (page titles). Weights 400, 500, 600/700 for headings.
- **Spacing** (new): multiples of 4px. Common steps 8, 12, 16, 24.
- **Tone:** sentence case, short and plain, say what the person can do, no exclamation marks, no blame.
- **Focus:** every control shows a visible focus ring; everything works from the keyboard.
- **Motion:** 150-450ms. Always honour `prefers-reduced-motion` by turning animations off.
- **Contrast:** text meets WCAG AA (4.5:1; 3:1 for large text and icons).

## 3. 360 design (identity surfaces)

Flat, outlined and quick. No elevation except floating layers.

| Part | Rule |
|---|---|
| Button | `.c-ripple-btn`: 1px outline at about 30% of the text colour, **6px radius**, 500 weight, `-0.01em` tracking. On hover a fill slides up from the bottom and the text colour inverts. Easing `cubic-bezier(0.25, 1, 0.5, 1)`, 0.45s. Press: `translateY` of about 1px. |
| Primary button | Same shape, filled with the accent gradient, no shadow. One per screen. |
| Card / panel | 1px line, **12px radius**, no shadow. |
| Chips, tags | 999px radius. |
| Field | 8px radius, 1px line, focus: accent border plus a `0 0 0 3px rgba(59,130,246,.14)` ring. |
| Switch | 40x23 track, 17px knob, 3px inset; on state uses the accent gradient; knob glides, widening slightly while pressed. |
| Dialog | **14px radius**, 1px line, shadow `0 20px 50px rgba(0,0,0,.25)`, 24px padding, title 18px, actions right-aligned (cancel first, confirm last), dimmed scrim. Click outside or Escape cancels. |
| Dropdown / menu | Panel colour, 1px line, **8px radius**, 4px padding, items 5px radius with a soft accent hover, shadow `0 8px 24px rgba(0,0,0,.18)`. Arrow keys move, Escape closes. |
| Loading | 28px ring spinner (3px stroke, accent top) at 0.8s linear, or a 999px progress bar with a sliding accent segment (1.15s). Fade in over 0.22s. Never block the page with a spinner that has no end. |
| Icons | Outline style, 1.5-2px stroke, `currentColor`. |

## 4. Material Design 2 mock (utility surfaces)

Boxes with a little depth, familiar to people coming from other browsers and apps.

| Part | Rule |
|---|---|
| Elevation | Level 1 for cards: `0 2px 1px -1px rgba(0,0,0,.16), 0 1px 1px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.1)`. Level 2 for app bars and hovered primary buttons. Level 4 for floating menus. Drop shadows are lighter in dark mode. |
| App bar | White (panel) bar with level-2 shadow instead of a border, title at the left, search in the middle, actions at the right. |
| Card | 8px radius, level-1 shadow, content in one centred column of about 850px. |
| Button | Outlined: 36px high, 6px radius (the 360 micro-radius), accent text, transparent fill, soft accent tint on hover. Contained (primary): accent gradient, no outline, level 1 shadow rising to level 2 on hover. Text button: no outline, accent text. No uppercase. |
| Field | Outlined box, 40px high, 6px radius, 1px muted border, darker on hover, **2px accent border on focus**. |
| Switch | 40x24 area; a narrow 14px track (accent at 50% when on) with a 20px knob above it that casts a shadow and turns the accent colour when on. |
| Rows | At least 52px high, thin dividers, group headings in small bold text (for example "Today - Tuesday, December 1, 2026"), accent tint on hover. |

## 5. Both kinds: do and don't

- Do give each screen one primary action.
- Do keep destructive actions as outlined danger buttons that need a confirmation (a 360 dialog).
- Do use the same label for the same action everywhere.
- Don't use more than one accent gradient element per screen region.
- Don't add custom shadows, radii or colours outside this file; add a rule here first.
- Don't copy another company's code, images, icons or wordmarks. Taking inspiration from a general look is fine.

## 6. Checklist for a new screen

1. Identity or utility? (section 1)
2. Dark and light both checked.
3. Keyboard only works; focus visible.
4. Reduced motion respected.
5. Only tokens from section 2 used.
6. Dialogs, menus and loaders are the 360 versions.
