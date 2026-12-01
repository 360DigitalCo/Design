# 360 design rules

These rules are for anything that carries the 360 name: the website and its apps, Orbit, the browser
extensions (WeBlock, ManyTweaks, CleanLinks, VideoPlus), OS pages, docs and emails. If you are about to make a
screen, a button or an email and you have not seen the 360 look before, read this first. You do not need to read
the rest of the repo.

The rules come from what the repo actually does. The screenshots in `design/` were taken from the real pages
and templates, and each caption says which file it came from. Where the pages disagreed with each other, a choice
is made here and the old value is listed at the end so it can be cleaned up when a page is next touched. If you
want to change a rule, change it in this file in the same pull request.

## The short version

- Font is Didact Gothic, then Inter, then the system font.
- The accent is `--a`, with `--a2` as its partner, and people can change both. Never write the blue in by hand.
- The main action is filled with `linear-gradient(120deg, var(--a), var(--a2))`. Only that action.
- Sidebar items, chips and search or "new" buttons in a bar are pills. Buttons inside forms, cards and dialogs
  have 8px corners.
- Everything works in light and dark, from the keyboard, and with reduced motion.
- The first paint is already the right theme. Do not fix it up with a script afterwards.

## Two styles

360 uses two styles. They share colours, font, tone and motion, and they differ in shape and depth.

**Signature** is 360's own face. It is soft and rounded, mostly flat, with pill-shaped navigation and a gradient
on the main action. Use it for the home page, search, new tab, welcome, about and app launcher pages, the app
shell (top bar and sidebar), anything marketing, and anything that confirms or loads. Figures 1 to 5 show it.

**Workbench** is for working screens: long lists, forms, tables and settings, where people want to scan and get
something done and expect a familiar layout. It is built from boxes. Cards sit on a soft shadow, fields are
outlined, rows are tall and divided, and buttons are flat with 6px corners. Use it for history, downloads,
bookmarks, passwords, permissions, account settings, admin tables and error pages. Figures 16 to 25 show it.

To decide, ask whether the screen is about 360 or about getting a job done. If it is about 360, use Signature.
If it is a job, use Workbench. If you cannot tell, use Signature.

A few things never change with the style:

- Dialogs, menus, loaders, toasts and the cookie bar are always the Signature versions, even on a Workbench page.
- A Workbench page keeps 360's colours, font, tone, and the gradient on its main button.
- One component is one style. Do not give a button a Workbench shadow and a Signature hover fill.
- An app shell (sidebar and top bar, figure 4) is Signature. Inside it, a list, form or table uses Workbench, and a
  canvas, editor or card grid stays Signature.

## Colour

The base tokens are in `assets/css/main.css`. Use the names.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f3f4f7` | `#050509` (`--bgd`) |
| `--txt` | `#111827` | `#e7e7ea` (`--txtd`) |
| `--mut` | `#6b7280` | `#a3a7b3` (`--mutd`) |
| `--br` | `rgba(148,163,184,.4)` | same |
| `--a`, `--a2` | `#3b82f6`, `#06b6d4` | same |

`--a` and `--a2` are only the defaults. People can choose a theme (ocean, midnight, sunset, mint, neon, mono) and
everything that uses the accent has to follow: progress bars, active switches, focus rings, selected items, the
main button. If you catch yourself typing `#3b82f6` in a component, use `var(--a)`.

Status colours: red `#ef4444` for danger and errors, green `#22c55e` for success, amber `#f59e0b` for warnings.
Never use colour alone to say something. Add words or an icon.

Dark panels sit one step above the page, for example `#1a2236` on `#121826` with a `#2c3550` line. Use those two
for any new dark panel instead of inventing a new pair.

Figure 1 is the home page in light and figure 2 is the same page in dark.

![Home page, light](design/home.png)
*Figure 1. Home page, `index.html`. Dark "Menu" pill top left, tinted Sign In and Sign Up, clock chip, search with a
gradient button.*

![Home page, dark](design/home-dark.png)
*Figure 2. The same page in dark. Same shapes, only the colours change.*

## Type

The font stack is `"DidactGothic", "Inter", system-ui, sans-serif`. The file is `assets/DidactGothic-Regular.ttf`.
Controls inherit it (`font-family: inherit`). Some of the templates in `.templates/` use only the system font, so
change those to match when you copy them. Code is `ui-monospace, SFMono-Regular, Menlo, monospace`.

Sizes: 11 for section labels, 12 for captions, 14 for body and controls, 16 for lead text and for inputs on a
phone (anything smaller makes iOS zoom in), 18 for dialog titles, 24 and up for page titles. Weights are 400, 500
and 600 or 700. Section labels in sidebars are 11px, bold, uppercase, with `.08em` spacing.

Labels are in sentence case. Say what the person can do, no exclamation marks, no blame. A button says what it
does, "Clear history", not "OK".

## Shape and space

Space comes in multiples of 4: 8, 12, 16, 24.

Corner radius depends on the role.

| Role | Radius |
|---|---|
| Sidebar items, chips, tags, search and "new" buttons in a bar, the "Got it" button | 999px |
| Buttons in forms, cards and dialogs, small fields, menus, top-right account buttons | 8px |
| Cards and panels | 12px |
| Dialogs and the sign-in card | 16px |
| The outline ripple button from `buttonTemplate.html`, and Workbench buttons | 6px |

Content width: 640px for a form or one column of text, 900px for lists and settings, 1200px for dashboards.
Sidebar width is 260px (220px is the narrowest in use). Breakpoints are 640px, 900px and 1200px.

Layers: page content at 1, sticky bars at 200, menus at 999, dialogs and their backdrops at 10000.

## Depth

On Signature screens nothing has a resting shadow. A 1px line in `--br` separates things. Only things that float
get a shadow: menus `0 8px 24px rgba(0,0,0,.18)`, dialogs `0 20px 50px rgba(0,0,0,.25)`.

Workbench uses three levels. Level 1 is for cards (`0 2px 1px -1px rgba(0,0,0,.16), 0 1px 1px rgba(0,0,0,.1),
0 1px 3px rgba(0,0,0,.1)`). Level 2 is for the top bar and for a hovered main button. Level 4 is for floating
menus. In dark mode shadows barely show, so keep the line as well.

`assets/css/wide.css` and `assets/css/gallium.css` are optional glass skins. They change surfaces and blur, and
every other rule here still applies under them.

## Components

### Buttons

There are three kinds and they are not interchangeable.

The account buttons in the top right (Sign In, Sign Up) have an 8px corner, a tinted background and a 1px `--br`
line, and fill with the gradient on hover. The main action in a bar (Search, New doc, Got it) is a pill filled
with the gradient. See figures 1, 4 and 6.

The outline button is `.c-ripple-btn` from `.templates/buttonTemplate.html`: a 1px outline at about 30% of the
text colour, a 6px corner, and a fill that slides up from the bottom on hover while the text colour flips.
It is the Workbench button and is also used inside dialogs.

Put one main button on a screen. Buttons never use uppercase text.

![Buttons](design/template-button.png)
*Figure 3. `.templates/buttonTemplate.html`, with the first button hovered. The fill slides up and the text flips.*

### Sidebar and navigation

A sidebar item is a pill with an icon at the left. Hover is a light grey tint, the active item has a pale accent
fill, a 1px accent border and accent text at weight 600. Section labels sit above groups of items. The top bar
holds the app name as "360 | Docs", a pill search field, then the account buttons and a gradient "New" pill.

![App shell](design/workspace-docs.png)
*Figure 4. App shell, `apps/360Docs.html`. Sidebar with section labels and a pill active state, top bar with a pill
search and a gradient New button.*

Apps that are more like a workspace than a document (AI, library, plugins) use a narrow icon rail on the left
instead of a full sidebar, over a soft glass background.

![Rail layout](design/ai-rail.png)
*Figure 5. Icon rail and glass surface, `ai.html`.*

![Connector cards](design/connectors.png)
*Figure 6. Filter chips, a search field and a grid of cards each with a small outline Connect button,
`plugins.html`.*

### Cards and grids

Cards have a 12px corner, a 1px line and 16 to 20px of padding. A grid of them uses 12 to 16px gaps and collapses
from four columns to two to one at the breakpoints. App cards lead with an emoji or a simple outline icon about
28 to 32px, then a name and one line of description. A small badge at a corner (NEW, POPULAR, TOOLS) is a pill with
the accent fill and 10px text.

![Apps grid](design/apps-grid.png)
*Figure 7. App launcher, `apps.html`.*

### Chips

Filters and categories are pills. The active chip takes the gradient or the accent fill and keeps its text
readable. See the chips in figures 6 and 8.

![News](design/news.png)
*Figure 8. Cards, stat boxes and category chips, `news.html`.*

### Fields

On Signature screens a field has an 8px corner and a 1px line, and on focus the border turns to the accent with a
soft 3px ring. On Workbench screens a field is a 40px outlined box with a 6px corner and the focus border thickens
to 2px in the accent colour. Every field has a visible label or a placeholder that says what to type. A problem is
shown under the field in the danger colour with words, not just a red border.

### Sign in

The sign-in card is centred on a soft page, 16px corner, about 420px wide, with the logo at the top, a two-tab
switch for Sign In and Sign Up, labelled fields, a gradient button the width of the card, and outline buttons for
GitHub and Google below it.

![Sign in](design/sign-in.png)
*Figure 9. `signin.html`.*

### Dialogs

A dialog has a 16px corner, a 1px line, 24px padding, an 18px title, a short plain sentence, and its buttons on
the right with Cancel first and the action last. The backdrop is dark with a light blur and fades in over 200ms.
Escape and a click outside both cancel. Anything that cannot be undone names what will go, and for the most
serious ones asks the person to type a word to confirm, as the template does.

![Confirmation](design/template-confirmation.png)
*Figure 10. `.templates/confirmationTemplate.html`, open. Typed confirmation and a disabled action until it matches.*

### Menus and dropdowns

Panel colour, 1px line, 8px corner, 4px padding. Items have a 5px corner and tint on hover. Arrow keys move through
them and Escape closes them.

![Dropdown](design/template-dropdown.png)
*Figure 11. `.templates/dropdownTemplate.html`, open.*

### Cookie bar

A dark bar fixed to the bottom, the heading "360 uses cookies" in 13px bold, two lines of 12px text, a gradient
"Got it" pill and a Privacy Policy link. It is visible in most of the screenshots here.

### Empty and error pages

Centre a big number or a simple picture, a short title, one sentence that says what to do, and a gradient button
back to somewhere useful.

![Not found](design/not-found.png)
*Figure 12. `404.html`.*

## Motion

Hover colour and background changes take 150ms. Opacity and small moves take 200ms. Panels and drawers take
300ms. Default easing is `ease-out`. The button fill uses `cubic-bezier(0.25, 1, 0.5, 1)`, and dialogs enter with
`cubic-bezier(0.16, 1, 0.3, 1)`.

The press ripple starts where the pointer went down and grows to 2.3 times its starting size as it fades. How long
it lasts depends on the size of what was pressed. Up to a 48px control it is 1.2s. Past that, add 0.25s for each
further 100px, to a limit of 2.6s, so a wave across a wide row feels slower than one on a small switch. Only real
controls ripple. Switch it off when reduced motion is on.

Do not fade a page in from zero opacity. Content that appears after the page has already drawn looks like a flicker.
A slide of a few pixels is fine.

Everything stops moving under `prefers-reduced-motion: reduce` and under any motion-off setting in the product.

## Loading

Never leave a blank page. When a page is loading, draw a 3px bar along the top edge of the page in the accent
colour. It moves quickly at first and then slows, never reaching the end by itself, runs to the end when loading
finishes, then fades over about 300ms. If the same view starts loading again, the bar starts again from zero.

For a block of content, use the ring spinner (28px, 3px stroke, accent on top) or the sliding segment from the
loading template. Do not leave a spinner running with no way out. After about ten seconds say what is going on and
offer to try again.

![Loading](design/template-loading.png)
*Figure 13. `.templates/loadingTemplate.html`.*

## First paint

The first thing on screen has to already be right. Put the theme, accent, light or dark choice and the font in the
HTML and CSS that the server or the build produces. A script that applies them afterwards makes the whole page jump
from the default look to the real one, and that is the most visible flicker there is. In practice: write the theme
as attributes on `<html>`, write the accent as inline CSS variables on `<html>`, set `color-scheme`, and give `body`
its font and background in the stylesheet. A script may still change them later when someone changes a setting.

## Where the rules are used: Orbit

Orbit is the reference implementation. Its styles live in `src/pages/common.css` in three layers: the shared
foundation, a Workbench layer, and a Signature layer that switches on with `<body class="signature">`. The
screenshots below are the real pages.

The toolbar follows the person's theme and accent. While a page loads, the 3px bar runs along the bottom edge of
the toolbar in the accent colour (figure 14). Everything on the page is already in the right theme when it first
draws, because the theme, accent, scheme and motion setting are written onto `<html>` by the program before the
page is handed over.

![Toolbar while loading](design/orbit-toolbar-loading.png)
*Figure 14. Orbit toolbar mid-load. The accent-coloured bar sits under the bookmarks bar.*

![Toolbar after loading](design/orbit-toolbar.png)
*Figure 15. The same toolbar once loading has finished. The bar has run to the end and faded.*

Workbench pages are history, downloads, bookmarks, settings, privacy, permissions, extensions, about and the
error page. They share a top bar or heading, one column of boxed cards, tall divided rows, outlined fields,
flat 6px buttons and the narrow switch.

![Orbit history](design/orbit-history.png)
*Figure 16. History. Day headings, a star on bookmarked pages, search in the top bar.*

![Orbit downloads](design/orbit-downloads.png)
*Figure 17. Downloads. Search, day groups, file icon, status pill and a text button.*

![Orbit bookmarks](design/orbit-bookmarks.png)
*Figure 18. Bookmarks, grouped.*

![Orbit settings](design/orbit-settings.png)
*Figure 19. Settings, light. Sidebar of sections, boxed rows, switches.*

![Orbit settings, dark](design/orbit-settings-dark.png)
*Figure 20. Settings, dark. Same layout and shapes with the dark tokens.*

![Orbit privacy](design/orbit-privacy.png)
*Figure 21. Privacy. Checkboxes, one main button, a list of links to related pages.*

![Orbit permissions](design/orbit-permissions.png)
*Figure 22. Site permissions. Tables and small outline buttons.*

![Orbit extensions](design/orbit-extensions.png)
*Figure 23. Extensions. Rows with a switch each, grouped under small uppercase labels.*

![Orbit error page](design/orbit-error.png)
*Figure 24. A connection error page. Left aligned, a short "Try" list, one main button.*

The component sheet shows the pieces side by side: main, outline, danger and text buttons, switches in both
states, an outlined field and select, a checkbox, status pills, a dialog, then a Signature card with its own button,
switch, field and spinner.

![Orbit components](design/orbit-components.png)
*Figure 25. Components in Orbit's stylesheet.*

Signature pages are the new tab page, welcome, music and the pages that talk about 360 itself.

![Orbit new tab](design/orbit-newtab.png)
*Figure 26. New tab page, light.*

![Orbit new tab, dark](design/orbit-newtab-dark.png)
*Figure 27. New tab page, dark.*

![Orbit welcome](design/orbit-welcome.png)
*Figure 28. Welcome page.*

![Orbit music](design/orbit-music.png)
*Figure 29. Music page. Pill chips, a segmented tab switch and a player card.*

## Other products

Browser extensions: popups and options pages are Workbench. Keep them at 360px wide for a popup, use the accent
from the product's setting if it has one, and keep any footer or credit line at 12px in `--mut`. Orbit: the toolbar and tab strip follow the user's theme and accent, and its internal pages use the
two styles as above. Emails (figure 30) use a white card about 600px wide on a light grey page, the brand line at
the top, 15px body text, one dark main button and one light secondary button, and a small grey footer. Docs pages
(figure 31) use a left list of sections, one reading column about 760px wide, 24px page title, and a callout with
a green left rule for notes.

![Email](design/template-email.png)
*Figure 30. `.templates/emailTemplate.html`.*

![Docs](design/template-docs.png)
*Figure 31. `.templates/docsTemplate.html`.*

## Accessibility

Text is at least 4.5:1 against its background, and 3:1 for large text and icons. Every control shows a visible
`:focus-visible` style. Everything works from the keyboard in a sensible order. Icon-only buttons have an
`aria-label`. Targets are at least 32px, and 44px on touch screens. Respect reduced motion everywhere.

## Phones

Pages collapse to one column at 640px. Sidebars become a drawer or a bottom bar. Inputs are 16px.

![Home on a phone](design/home-phone.png)
*Figure 32. `index.html` at 390px wide.*

![Apps on a phone](design/apps-phone.png)
*Figure 33. `apps.html` at 390px wide.*

## Old values to clean up

These are in the repo today and are not the rule. Move them when you touch the page.

- Dark page backgrounds other than `--bgd`: `#07071a` (settings), `#0b0f19` (templates), `#0a0f1e`, `#0d1322`.
- Dialog corners of 14px (`confirmationTemplate.html`) and 18px (`assets/css/main.css`). The rule is 16px.
- Field corners of 10px and 18px. The rule is 8px.
- Breakpoints at 600, 700, 760 and 768.
- `#3b82f6` and `#06b6d4` written into page styles instead of `--a` and `--a2`.
- Gradients at 110deg and 135deg. The rule is 120deg.
- Templates that use only the system font.
- Pages that hide the page until a script has run, or fade the body in from zero.

## Before you open a pull request

Look at it in light and dark, with only the keyboard, and with reduced motion on. Check the colour comes from
tokens and that the accent follows the theme. Say in the pull request whether the screen is Signature or Workbench.
If AI helped, say so, as `AI_POLICY.md` asks.
