# Workbench Expressive demos

Standalone interaction prototypes for the 360 Workbench Expressive study.

Open \`index.html\` to browse the demos. No build step or framework is required.

## Pages

- \`buttons.html\`: primary, outline, danger, text, account and icon buttons
- \`controls.html\`: switches, checkboxes, radios and segmented controls
- \`fields.html\`: text fields, selects, dates, textareas and range controls
- \`navigation.html\`: sidebar navigation, chips, tabs, selectable rows and cards
- \`surfaces.html\`: interactive cards, accordions, menus, dialogs and toast feedback
- \`motion.html\`: shape changes, progress, loading and interaction timing

## Interaction model

Workbench dimensions and structure remain the resting state. Activation and actual state changes can briefly move a component toward its Signature expression: corners round, a checkmark draws in, a switch glides, or a selected surface resolves into place.

Motion is compact and direct. Buttons respond to press, not hover. While the pointer is held down, a Workbench button morphs from its 6px corners into a Signature pill and the outline fill moves up into place. Releasing the pointer lets the button return smoothly to its Workbench shape. Wide buttons use a slightly longer morph and fill transition so the movement has room to complete without looking choppy. Keyboard activation gets the same full response, and reduced motion disables it. Icon and theme buttons keep their own rounded press response.

The shared stylesheet and script are \`wbe.css\` and \`wbe.js\`. They use the existing 360 theme tokens and support light and dark appearances. The demos include reduced-motion handling and use native HTML controls and semantics.

Dialogs, menus, loaders and toasts retain their Signature treatment rather than receiving a second Workbench morph.
