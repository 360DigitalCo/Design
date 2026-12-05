# Workbench Expressive demos

Standalone interaction prototypes for the 360 Workbench Expressive study.

Open `index.html` to browse the demos. No build step or framework is required.

## Pages

- `buttons.html`: primary, outline, danger, text, account and icon buttons
- `controls.html`: switches, checkboxes, radios and segmented controls
- `fields.html`: text fields, selects, dates, textareas and range controls
- `navigation.html`: sidebar navigation, chips, tabs, selectable rows and cards
- `surfaces.html`: interactive cards, accordions, menus, dialogs and toast feedback
- `motion.html`: shape choreography, progress, loading and interaction timing

## Interaction model

Workbench dimensions and structure remain the resting state. Press, keyboard activation, focus and value changes
can trigger an expressive response: a gentle press, corner morphing, smooth return, selected-state changes,
checkmark draw-in or a directional reveal. Hover alone never triggers an animation. The response is temporary unless the component's actual state calls for a persistent
selected treatment.

The shared stylesheet and script are `wbe.css` and `wbe.js`. They use the existing 360 theme tokens and support
light and dark appearances. The demos include reduced-motion handling and use native HTML controls and semantics.

Dialogs, menus and toasts retain their Signature treatment rather than receiving a second Workbench morph.
