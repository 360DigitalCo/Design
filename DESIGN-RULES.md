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

- Font is Didact Gothic, then the system font, always served from 360. Nothing loads from Google.
- The accent is `--a`, with `--a2` as its partner, and people can change both. Never write the blue in by hand.
- The main action is filled with `linear-gradient(120deg, var(--a), var(--a2))`. Only that action.
- Icons are inline SVG, never emoji or an icon font.
- Sidebar items, chips and search or "new" buttons in a bar are pills. Buttons inside forms, cards and dialogs
  have 8px corners.
- Everything works in light and dark, from the keyboard, and with reduced motion.
- The first paint is already the right theme. Do not fix it up with a script afterwards.

## Two styles

360 uses two styles. They share colours, font, tone and motion, and they differ in shape and depth.

**Signature** is 360's own face. It is soft and rounded, mostly flat, with pill-shaped navigation and a gradient
on the main action. Use it for the home page, search, new tab, welcome, about and app launcher pages, the app
shell (top bar and sidebar), anything marketing, and anything that confirms or loads. Figures 2 to 6 show it.

**Workbench** is for working screens: long lists, forms, tables and settings, where people want to scan and get
something done and expect a familiar layout. It is built from boxes. Cards sit on a soft shadow, fields are
outlined, rows are tall and divided, and buttons are flat with 6px corners. Use it for history, downloads,
bookmarks, passwords, permissions, account settings, admin tables and error pages. Figures 21 to 30 show it.

To decide, ask whether the screen is about 360 or about getting a job done. If it is about 360, use Signature.
If it is a job, use Workbench. If you cannot tell, use Signature.

A few things never change with the style, and the next sections explain how to name things and how to blend the two:

- Dialogs, menus, loaders, toasts and the cookie bar are always the Signature versions, even on a Workbench page.
- A Workbench page keeps 360's colours, font, tone, and the gradient on its main button.
- One component is one style. Do not give a button a Workbench shadow and a Signature hover fill.
- An app shell (sidebar and top bar, figure 5) is Signature. Inside it, a list, form or table uses Workbench, and a
  canvas, editor or card grid stays Signature.

## Naming things so they style themselves

Unstyled HTML is a bug. If a button, a switch or a list looks raw, the fix is never a few lines of CSS in the page.
It is naming the thing properly, and the stylesheet does the rest. Work down this list and stop at the first step
that fits.

1. Use the right HTML element. `button`, `a`, `input`, `select`, `textarea`, `table`, `details`, `progress`,
   `dialog`, `hr`, `code` and `blockquote` are styled with no class at all.
2. If no element fits, give the element its ARIA role. `role="switch"` with `aria-checked` is a switch.
   `role="tab"` and `role="tablist"`, `role="alert"` and `role="status"`, `role="menu"` and `role="menuitem"`,
   `role="dialog"`, `role="progressbar"`, `role="separator"` and `role="button"` on a non-button are all styled.
   Prefer `aria-selected`, `aria-checked`, `aria-current` and `disabled` over made-up state classes.
3. Otherwise use a class, named with the grammar below.
4. If nothing here fits, the component is missing. Add it to the stylesheet and to this file. Do not make a
   one-off.

Class names say what a thing is and where it sits.

- `c-thing` is a component: `c-btn`, `c-card`, `c-list`, `c-badge`.
- `c-thing--kind` is what kind it is, a difference in design: `c-btn--primary`, `c-btn--danger`, `c-btn--text`,
  `c-badge--good`.
- `c-thing__part` is a piece inside it, named by where it sits: `c-list__row`, `c-list__heading`, `c-list__text`,
  `c-list__meta`, `c-dialog__scrim`.
- `c-btn--bar` style words (`bar`, `form`, `card`, `nav`) say the place when the place changes the look: a main
  action in a bar is a pill in Signature, a plain button in a form.
- `u-thing` is a one-purpose helper such as `u-mono`.
- Nothing else. No names after the look (`blue-box`, `round-btn`), no names after the page (`history-button`).

What to write for common things:

| I need | I write |
|---|---|
| The main action on the screen | `<button class="c-btn c-btn--primary">` |
| A second action | `<button class="c-btn">`, or a plain `<button>` |
| A risky action | `<button class="c-btn c-btn--danger">` |
| An action that reads like a link | `<button class="c-btn--text">` |
| The main action sitting in a top bar | `c-btn c-btn--primary c-btn--bar` |
| An icon-only button | `<button class="c-icon-btn" aria-label="Remove">` |
| An on and off setting | `<button role="switch" aria-checked="true">` |
| A text field, select, checkbox | the plain element |
| A page with a top bar | `c-appbar`, then a `c-page` below it |
| A search box in the top bar | `<input class="c-search">` inside `c-appbar` |
| A box of content | `c-card` |
| A list inside a box | `c-list` with `c-list__heading` and `c-list__row`, and inside a row `c-avatar`, `c-list__text`, `c-list__meta` |
| A small label or status | `c-badge`, with `c-badge--good` or `c-badge--bad` |
| A small heading over a group | `c-section-label` |
| A line of help text | `c-note` |
| Nothing to show yet | `c-empty` |
| A dialog, a menu, a spinner | `role="dialog"` on a `c-dialog__scrim`, `role="menu"`, `c-spinner` |

Orbit also keeps its earlier short names (`.btn`, `.card`, `.row`, `.sw` and so on) working as aliases, so older
pages do not break, but new work uses the `c-` names. The 360 templates already use this grammar
(`c-ripple-btn`, `c-dropdown__item`), so they stay as they are.

## Combining Workbench and Signature

Sometimes the work-getting feel of Workbench is right for a screen, but the design asks for something Signature does
better. A pill instead of a rectangle is the usual example. This needs a safe way to do it, because mixing by hand,
one button with this radius and one card with that shadow, is how pages drift apart.

The two styles are not separate stylesheets. They are two sets of token values, and every component reads the tokens
and never names a style. The tokens fall into two groups, and each group has one owner.

| Group | Tokens | Owner when both are present |
|---|---|---|
| Identity | corner sizes, button height, text spacing, gradient use | Signature |
| Structure | depth, row and field size, focus ring, how the switch is built (can be overridden with `data-switch`) | Workbench |

A blend therefore takes Workbench's layout, depth and switch, and Signature's corners and colour. Each value has
exactly one owner, so nothing fights.

Set a style with an attribute on the element that holds the region: `data-style="workbench"`,
`data-style="signature"` or `data-style="workbench signature"`. It can go on `<html>` for a whole product or user
setting, on `<body>` for a page, or on a `<section>` for a region. Whatever is nearest wins.

Shape is a second dial, separate from style. `data-shape="pill"` makes buttons, fields, chips and nav items fully
round. `data-shape="square"` squares everything off. It changes only the corner tokens. Putting
`data-shape="pill"` on a Workbench area gives a working screen with round controls and nothing else different.

Rules for combining:

- Set the attribute on a region, not on single parts. One region, one style, one shape.
- Never write a radius, shadow or colour into a page to get a look. If you want a look, it is a style or a shape.
- Two dials, style and shape, and one exception: a region can pick its switch build with `data-switch`. Do not add more.
- Dialogs, menus, loaders and toasts ignore both dials and stay Signature.
- Do not nest more than two levels of different settings. The innermost one wins.
- Check a blend in light and dark and with reduced motion, like any other screen.

![Workbench, Signature, a blend and Workbench with pills](design/blend-demo.png)
*Figure 1. The same markup in four settings: Workbench, Signature, `workbench signature`, and Workbench with
`data-shape="pill"`. The lower card in each panel is plain HTML with no classes.*

In Orbit, Settings has two controls under Appearance: Page style (Workbench, Signature, or both) and Corner shape
(default, pill, square). They set the attributes on `<html>`, so every tool page follows them, and pages that declare
their own style on `<body>`, like the new tab page, keep it.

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

Figure 2 is the home page in light and figure 3 is the same page in dark.

![Home page, light](design/home.png)
*Figure 2. Home page, `index.html`. Dark "Menu" pill top left, tinted Sign In and Sign Up, clock chip, search with a
gradient button.*

![Home page, dark](design/home-dark.png)
*Figure 3. The same page in dark. Same shapes, only the colours change.*

## Type

The font stack is `"DidactGothic", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. The font file is
`assets/DidactGothic-Regular.ttf` and it is served from 360 itself. Controls inherit it (`font-family: inherit`).
Some of the templates in `.templates/` use only the system font, so change those to match when you copy them. Code is
`ui-monospace, SFMono-Regular, Menlo, monospace`.

Fonts are never loaded from Google. No `fonts.googleapis.com`, no `fonts.gstatic.com`, no `@import` of a Google
stylesheet. Loading them sends every visitor's address to Google, which is not what a privacy-minded product should do,
and it makes the first paint depend on someone else's server. If a page needs a face other than Didact Gothic, put the
licensed file in `assets/`, load it with `@font-face` and `font-display: swap`, and say which licence it is under in
the pull request. Inter and DM Sans are fine to use that way. Fetching them from Google is not.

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
with the gradient. See figures 2, 5 and 7.

The outline button is `.c-ripple-btn` from `.templates/buttonTemplate.html`: a 1px outline at about 30% of the
text colour, a 6px corner, and a fill that slides up from the bottom on hover while the text colour flips.
It is the Workbench button and is also used inside dialogs.

Put one main button on a screen. Buttons never use uppercase text.

![Buttons](design/template-button.png)
*Figure 4. `.templates/buttonTemplate.html`, with the first button hovered. The fill slides up and the text flips.*

Controls have a fixed height, never a minimum. A button is `--btn-h` tall and a field is `--field-h` tall, and neither
grows when the row around it is taller. In a flex row, `min-height` lets the control stretch to the tallest neighbour,
which is how a round colour dot turns into an oval and a button ends up taller than the field next to it. Give
controls `height`, `box-sizing: border-box` and `align-self: center`. Round things (dots, avatars, icon buttons,
checkboxes) get equal width and height and `flex: none`. If a button next to a field looks off, the two heights
should be the same number, not "close". When you check a page, measure the controls: any group of the same
kind of control with two different heights is a bug.

### Sidebar and navigation

A sidebar item is a pill with an icon at the left. Hover is a light grey tint, the active item has a pale accent
fill, a 1px accent border and accent text at weight 600. Section labels sit above groups of items. The top bar
holds the app name as "360 | Docs", a pill search field, then the account buttons and a gradient "New" pill.

![App shell](design/workspace-docs.png)
*Figure 5. App shell, `apps/360Docs.html`. Sidebar with section labels and a pill active state, top bar with a pill
search and a gradient New button.*

Apps that are more like a workspace than a document (AI, library, plugins) use a narrow icon rail on the left
instead of a full sidebar, over a soft glass background.

![Rail layout](design/ai-rail.png)
*Figure 6. Icon rail and glass surface, `ai.html`.*

![Connector cards](design/connectors.png)
*Figure 7. Filter chips, a search field and a grid of cards each with a small outline Connect button,
`plugins.html`.*

### Cards and grids

Cards have a 12px corner, a 1px line and 16 to 20px of padding. A grid of them uses 12 to 16px gaps and collapses
from four columns to two to one at the breakpoints. App cards lead with a simple outline SVG icon about
28 to 32px (not an emoji), then a name and one line of description. A small badge at a corner (NEW, POPULAR, TOOLS) is a pill with
the accent fill and 10px text.

![Apps grid](design/apps-grid.png)
*Figure 8. App launcher, `apps.html`.*

### Chips

Filters and categories are pills. The active chip takes the gradient or the accent fill and keeps its text
readable. See the chips in figures 7 and 9.

![News](design/news.png)
*Figure 9. Cards, stat boxes and category chips, `news.html`.*

### Fields

On Signature screens a field has an 8px corner and a 1px line, and on focus the border turns to the accent with a
soft 3px ring. On Workbench screens a field is a 40px outlined box with a 6px corner and the focus border thickens
to 2px in the accent colour. Every field has a visible label or a placeholder that says what to type. A problem is
shown under the field in the danger colour with words, not just a red border.

### Switches

A switch is a `button` with `role="switch"` and `aria-checked`, or a `c-switch`. There are two builds.

The Workbench switch has a narrow 14px track with a 20px knob that sits above it and casts a shadow. When it is on, the
track turns a half-strength accent and the knob turns the full accent. It glides across in 0.2s with a plain
decelerating curve, `cubic-bezier(0.4, 0, 0.2, 1)`.

The Signature switch is a 40 by 23 filled track with a 17px white knob inset 3px. When it is on, the whole track turns
the accent colour. The knob crosses in 0.34s with a small overshoot, `cubic-bezier(0.34, 1.56, 0.64, 1)`, so it
settles with a little spring.

Both builds do the same things around that. The track fades between its colours over the same time as the knob moves.
Hovering puts a soft halo behind the knob, grey when off and accent tinted when on. Pressing stretches the knob by about
a third, and an "on" knob keeps its right edge in place while it stretches. When a page redraws a switch after a setting
changes, the new switch starts at its old position and glides, so it never jumps. Under reduced motion the switch
just changes state.

![Switch animation](design/switch-animation.png)
*Figure 10. Turning on a Workbench switch, a Signature switch and a Signature switch inside a blend, slowed down to
1.2s. Frames are at 0, 0.18, 0.36, 0.56 and 1.4 seconds.*

Choosing between them:

- A switch follows its style by default. Workbench screens get the Workbench switch and Signature screens get the
  Signature one.
- In a blend, the default is the Workbench switch, because a blend is mostly about getting work done. Use the Signature
  switch when the switch is the point of its card: one feature turned on or off, a first-run choice, a control in a
  Signature card.
- Use the Workbench switch when there are several in a column that people scan, such as a settings list. A narrow track
  reads quickly down a list and the filled one gets heavy.
- Never mix the two builds in one list, and never mix them inside one card.
- Make the choice on the region with `data-switch="signature"` or `data-switch="workbench"`. It changes only the
  switch, nothing else about the style.
- In Orbit, Settings has a Switch style choice (follow the page style, Workbench, Signature) that does the same for
  every page.

### Checkboxes, radios and selecting things

Checkboxes and radio buttons are drawn by the stylesheet, not by the browser, so they follow the theme. A checkbox is
18px with a 5px corner and a 2px outline. When it is checked it fills with the accent colour and the tick takes the
`--on-accent` colour, which is white on the light accents and a near-black navy on the lighter accents used in dark
mode, so the tick is readable either way. The tick is wiped in from left to right over 0.2s as it is checked and
wiped back out as it is cleared, while the box fills at the same time. A radio does the same with a dot that pops in.
A partly selected group shows a dash. Hovering adds a soft halo, and the control shrinks a little while pressed.
Nothing animates under reduced motion; the checked state just appears.

![Checkbox animation](design/checkbox-animation.png)
*Figure 11. A checkbox being checked, slowed down so the steps are visible: box fills, then the tick draws in.*

Lists that can be acted on in bulk use one pattern. Each row has a checkbox that stays hidden until the row is
hovered or focused, and shows on every row as soon as anything is picked. Each group heading has one too, and it is
partly filled when only some of its rows are picked. Picked rows take the pale accent fill. Shift-click picks a range.
While something is picked, a click on a row picks it instead of opening it, and Escape clears the selection. The top
bar then swaps to a selection bar with a select-all box, a count, a Delete button and Cancel. A search never leaves
hidden rows picked, so nothing the person cannot see is deleted.

![Selecting history rows](design/orbit-history-select.png)
*Figure 12. Orbit history with two rows picked. The day heading is partly filled, the top bar has become the selection bar.*

![Selecting history rows, dark](design/orbit-history-select-dark.png)
*Figure 13. The same in dark. The accent is lighter and the tick is dark.*

### Sign in

The sign-in card is centred on a soft page, 16px corner, about 420px wide, with the logo at the top, a two-tab
switch for Sign In and Sign Up, labelled fields, a gradient button the width of the card, and outline buttons for
GitHub and Google below it.

![Sign in](design/sign-in.png)
*Figure 14. `signin.html`.*

### Dialogs

A dialog has a 16px corner, a 1px line, 24px padding, an 18px title, a short plain sentence, and its buttons on
the right with Cancel first and the action last. The backdrop is dark with a light blur and fades in over 200ms.
Escape and a click outside both cancel. Anything that cannot be undone names what will go, and for the most
serious ones asks the person to type a word to confirm, as the template does.

![Confirmation](design/template-confirmation.png)
*Figure 15. `.templates/confirmationTemplate.html`, open. Typed confirmation and a disabled action until it matches.*

### Menus and dropdowns

Panel colour, 1px line, 8px corner, 4px padding. Items have a 5px corner and tint on hover. Arrow keys move through
them and Escape closes them.

![Dropdown](design/template-dropdown.png)
*Figure 16. `.templates/dropdownTemplate.html`, open.*

### Cookie bar

A dark bar fixed to the bottom, the heading "360 uses cookies" in 13px bold, two lines of 12px text, a gradient
"Got it" pill and a Privacy Policy link. It is visible in most of the screenshots here.

### Empty and error pages

Centre a big number or a simple picture, a short title, one sentence that says what to do, and a gradient button
back to somewhere useful.

![Not found](design/not-found.png)
*Figure 17. `404.html`.*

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

### Workbench Expressive

In the WBE demo, button motion is press-led. Hover alone never morphs a button. While the pointer is held down, a Workbench button moves from its 6px corners into a Signature pill. Match the top-left theme toggle: use the shared 240ms `--expressive-time` and `--expressive-ease` for the corner morph, plus a 160ms background fade. Keep the fill as a direct background transition rather than a separate travelling layer. The expressed state remains until pointer release, then transitions smoothly back to Workbench. Do not use width-dependent timing or a short timeout that ends the expression while the pointer is still down. Keyboard activation gets the same response, and reduced motion disables it. Avoid adding bounce, rotation or overshoot.

## Loading

Never leave a blank page. When a page is loading, draw a 3px bar along the top edge of the page in the accent
colour. It moves quickly at first and then slows, never reaching the end by itself, runs to the end when loading
finishes, then fades over about 300ms. If the same view starts loading again, the bar starts again from zero.

For a block of content, use the ring spinner (28px, 3px stroke, accent on top) or the sliding segment from the
loading template. Do not leave a spinner running with no way out. After about ten seconds say what is going on and
offer to try again.

![Loading](design/template-loading.png)
*Figure 18. `.templates/loadingTemplate.html`.*

## First paint

The first thing on screen has to already be right. Put the theme, accent, light or dark choice and the font in the
HTML and CSS that the server or the build produces. A script that applies them afterwards makes the whole page jump
from the default look to the real one, and that is the most visible flicker there is. In practice: write the theme
as attributes on `<html>`, write the accent as inline CSS variables on `<html>`, set `color-scheme`, and give `body`
its font and background in the stylesheet. A script may still change them later when someone changes a setting.

## Where the rules are used: Orbit

Orbit is the reference implementation. Its styles live in `src/pages/common.css` in three layers: the shared
foundation, a Workbench layer, and a Signature layer that switches on with `data-style="signature"`. The
screenshots below are the real pages.

The toolbar follows the person's theme and accent. While a page loads, the 3px bar runs along the bottom edge of
the toolbar in the accent colour (figure 19). Everything on the page is already in the right theme when it first
draws, because the theme, accent, scheme and motion setting are written onto `<html>` by the program before the
page is handed over.

![Toolbar while loading](design/orbit-toolbar-loading.png)
*Figure 19. Orbit toolbar mid-load. The accent-coloured bar sits under the bookmarks bar.*

![Toolbar after loading](design/orbit-toolbar.png)
*Figure 20. The same toolbar once loading has finished. The bar has run to the end and faded.*

Workbench pages are history, downloads, bookmarks, settings, privacy, permissions, extensions, about and the
error page. They share a top bar or heading, one column of boxed cards, tall divided rows, outlined fields,
flat 6px buttons and the narrow switch.

![Orbit history](design/orbit-history.png)
*Figure 21. History. Day headings, a star on bookmarked pages, search in the top bar.*

![Orbit downloads](design/orbit-downloads.png)
*Figure 22. Downloads. Search, day groups, file icon, status pill and a text button.*

![Orbit bookmarks](design/orbit-bookmarks.png)
*Figure 23. Bookmarks, grouped.*

![Orbit settings](design/orbit-settings.png)
*Figure 24. Settings, light. Sidebar of sections, boxed rows, switches.*

![Orbit settings, dark](design/orbit-settings-dark.png)
*Figure 25. Settings, dark. Same layout and shapes with the dark tokens.*

![Orbit privacy](design/orbit-privacy.png)
*Figure 26. Privacy. Checkboxes, one main button, a list of links to related pages.*

![Orbit permissions](design/orbit-permissions.png)
*Figure 27. Site permissions. Tables and small outline buttons.*

![Orbit extensions](design/orbit-extensions.png)
*Figure 28. Extensions. Rows with a switch each, grouped under small uppercase labels.*

![Orbit error page](design/orbit-error.png)
*Figure 29. A connection error page. Left aligned, a short "Try" list, one main button.*

The component sheet shows the pieces side by side: main, outline, danger and text buttons, switches in both
states, an outlined field and select, a checkbox, status pills, a dialog, then a Signature card with its own button,
switch, field and spinner.

![Orbit components](design/orbit-components.png)
*Figure 30. Components in Orbit's stylesheet.*

Signature pages are the new tab page, welcome, music and the pages that talk about 360 itself.

![Orbit new tab](design/orbit-newtab.png)
*Figure 31. New tab page, light.*

![Orbit new tab, dark](design/orbit-newtab-dark.png)
*Figure 32. New tab page, dark.*

![Orbit welcome](design/orbit-welcome.png)
*Figure 33. Welcome page.*

![Orbit music](design/orbit-music.png)
*Figure 34. Music page. Pill chips, a segmented tab switch and a player card.*

## Other products

Browser extensions: popups and options pages are Workbench. Keep them at 360px wide for a popup, use the accent
from the product's setting if it has one, and keep any footer or credit line at 12px in `--mut`. Orbit: the toolbar and tab strip follow the user's theme and accent, and its internal pages use the
two styles as above. Emails (figure 35) use a white card about 600px wide on a light grey page, the brand line at
the top, 15px body text, one dark main button and one light secondary button, and a small grey footer. Docs pages
(figures 36 to 38) sit between Modrinth and Mintlify. The layout is Mintlify's: a top bar with the logo, a pill search
field and a few links, a left list of sections with small grey labels, one reading column about 760px wide, and an
"On this page" rail on the right that follows the section being read. The surfaces are Modrinth's: 16px rounded cards
with a filled tile for the icon, pill states in the list, rounded tables and code blocks, and filled chips for types
and methods. Notes, tips and warnings are callouts with an SVG icon and a tinted background, not a coloured rule. Code
blocks get a thin header with the file name and a Copy button. The accent is the 360 blue, the dot in the logo is the
360 cyan, and green is only for "ok" things such as a GET chip or a tip. The font is Didact Gothic with the system
stack behind it. The rail disappears under 1100px, and under 800px the list turns into a row of pills.

![Email](design/template-email.png)
*Figure 35. `.templates/emailTemplate.html`.*

![Docs](design/template-docs.png)
*Figure 36. `.templates/docsTemplate.html`, light.*

![Docs, dark](design/template-docs-dark.png)
*Figure 37. The same page in dark. It follows the system until the reader uses the moon button.*

![Docs, phone](design/template-docs-phone.png)
*Figure 38. The same page at 390px wide.*

## Icons

Icons are inline SVG, not emoji and not an icon font. Emoji draw differently on every system, cannot take the theme
colour, and cannot be sized or aligned to the text. An icon font is another thing to download and breaks when the font
fails to load.

- Inline `<svg>` with `viewBox="0 0 24 24"` (or 16), `fill="none"`, `stroke="currentColor"`, `stroke-width` 1.5 to 2,
  round caps and joins. `currentColor` means the icon follows the text colour, the theme and dark mode with no extra
  work.
- Sizes are 16px beside body text, 20px in buttons and rows, 24px in bars and card headers, 28 to 32px as the lead
  of a card. Keep an icon the same size across one set of items.
- An icon next to a word is decoration: `aria-hidden="true"`. An icon on its own is a button and needs an
  `aria-label`.
- Draw them in the 360 outline style (see the icons in figures of the sidebar and apps pages). Do not take icons
  from Google's Material Icons or Material Symbols, or load them from Google's servers. Draw your own or use an open
  set whose licence allows it and say which in the pull request.
- Keep each icon in one place, either in the page or in a shared sprite, and do not paste a different copy of the same
  icon into each file.

Emoji are fine inside text that a person wrote. They are not used as interface icons.

## Accessibility

Text is at least 4.5:1 against its background, and 3:1 for large text and icons. Every control shows a visible
`:focus-visible` style. Everything works from the keyboard in a sensible order. Icon-only buttons have an
`aria-label`. Targets are at least 32px, and 44px on touch screens. Respect reduced motion everywhere.

## Phones

Pages collapse to one column at 640px. Sidebars become a drawer or a bottom bar. Inputs are 16px.

![Home on a phone](design/home-phone.png)
*Figure 39. `index.html` at 390px wide.*

![Apps on a phone](design/apps-phone.png)
*Figure 40. `apps.html` at 390px wide.*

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
- Google Fonts links. About 40 files load `fonts.googleapis.com` (Inter, DM Sans, Bebas Neue, Black Ops One, Syne).
  Self-host the ones that are kept and drop the rest.
- Emoji used as app and button icons on the app launcher and other pages. Replace them with outline SVGs.

## Before you open a pull request

Look at it in light and dark, with only the keyboard, and with reduced motion on. Check that nothing loads from Google (fonts, icons, scripts), that icons are SVG, and that the colour comes from
tokens and that the accent follows the theme. Say in the pull request whether the screen is Signature or Workbench.
If AI helped, say so, as `AI_POLICY.md` asks.
