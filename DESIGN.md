# Bubble UI
A quiet channel interface, inspired by the public Wii Menu preview at https://designbycurio.com/nintendo-wii-menu-channels-2006. Original implementation, not Curio's paid guide.

## Integration
Read components.json (id, title, group, usage, html). Link bubble.css once. Reuse the smallest relevant subset of the markup, replacing labels, destinations and example values. Keep native elements and keyboard focus; wire actions and state to the host app. No dependencies. Use unique SVG IDs and radio group names per instance. Replace demo hashes with real routes.

## Strength
Set --aero: .45 on a parent, or scope it per component. For an existing UI start at .2 and apply only .rp and the variant class to selected elements. At 0 the controls stay legible and restrained. At 1, a launcher may use a full channel wall, sky and meadow illustration, glass highlights and silver dock. --bubble-accent defaults to #008bc7. Check contrast after changing it.

## Launcher geometry only
Use a 4px unit. For a console launcher at desktop size use four equal columns and three rows, 16px gutters, pane width (available width − 48px)/4. Use 16:9 visual wells, 20px outer corners with 6px inset and 14px inner radius. Collapse to fewer columns before the content overflows. Put a compact caption underneath. Keep scanlines faint and off the text. Use one blue edge above a shallow convex silver dock. Use Inter or a contemporary system sans, tabular time, dark slate text and one active cyan highlight. Reserve green for nature or availability.

## Light
A = clamp(0, --aero, 1). Elevation offset = 1 + 4A px, blur = 2 + 9A px, shadow opacity = .06 + .18A. Keep light above the control. Change surface effects, never padding, layout, hit targets or meaning, when adjusting A. Keep hover movement within 2px and honor reduced motion.

## Agent traversal / React 18+
Start at components.json. Match id, title, group or tags. Follow related[].id for a one-hop neighbor; shared lists the matching tags. Treat edges as suggestions, not dependencies. Track visited IDs to avoid cycles. Open url relative to this directory for a visual preview. Use react.export as the named import from ./Bubble.jsx. Keep bubble.css adjacent; JSX imports it. Example: import { SilverDock, DockClock } from './Bubble.jsx'; render <SilverDock><DockClock /></SilverDock>. For native inputs pass standard HTML props and onChange; for SegmentedControl use string options and for PageDots use a one-based page number. The HTML examples and JSX share styles but use independent sample content and artwork. To extend: add the HTML entry in components.js, its export in Bubble.jsx, and [export name, space-separated tags, icon path] in relations.js keyed by id. Run node refresh.cjs to update generated components.json and design.js.

## Local layout rules for working applications
Treat density and gloss as independent decisions. Do not tile a workbench like a launcher. Look up each entry's placement.role, placement.rule and placement.companions in components.json. Companions are optional spatial neighbors, not imports or required feature matches. Use related for semantic discovery instead.

Start with the object being edited and attach its tools to the nearest edge. Use 4px between a label and value, 8px among peer controls, 16px of indentation for a dependent setting. Prefer a single alignment line across siblings over individually centered panels. Flush pane seams use a 1px divider; do not add gutters and shadows between every child. Reserve pronounced depth for things that can be pressed. One persistent selection should drive the title, preview, available commands and status together.

- Browse (Explorer / mail clients): source tree → contents → optional properties. Filter just above the collection. Selection in either view updates the same inspector. On narrow screens put the primary view first and fold or stack secondary panes. No selection? Keep the pane, clear stale actions and state why it is empty.
- Adjust (desktop preferences): label, adjustable control and value stay on a common line. A parent switch disables dependent settings in place. Put Reset or Apply at the lower trailing edge of its own group, not in a global header.
- Navigate (media players / consoles): align playback controls with the content they affect. Put time or position between lateral actions, not in an unrelated metric panel. Larger targets and wider spacing are appropriate for a launcher.

Optional classes in bubble.css work in HTML or JSX with className: rp-split for sibling aside and section panes, rp-tools for a local command strip, rp-dependent for subordinate settings, rp-setting for a label/slider/output row, rp-commands for trailing actions. Use only the relationships the task needs. Example:

```jsx
<fieldset className="rp-dependent" disabled={!sound}>
  <label className="rp-setting">Volume
    <AquaSlider aria-label="Volume" value={volume} onChange={e => setVolume(e.target.valueAsNumber)} />
    <output>{volume}%</output>
  </label>
</fieldset>
```

To extend, add [role, rule, ...companionIDs] in layout.js before running node refresh.cjs.

## Bubble traits
Glass, curvature, motion amplitude and Aero lighting are independent. Read traits.axes and traits.selector in components.json. CSS variables --bubble-glass, --bubble-round, --bubble-pulse and --aero are unitless 0–1 values. The glass mix changes the surface rather than fading its label. The corner cap interpolates from 4px to 35px; tile wells use smaller radii. At pulse P the shape grows by 7.5P% horizontally and 9.5P% vertically, then contracts by 2.2P% and returns to rest without reflow. Avoid pulsing precision controls while dragging. Respect reduced motion.

The default is one 860ms pulse on hover or focus. For continuous breathing set --bubble-rest:bubble-breathe; --bubble-contact:bubble-breathe; --bubble-time:3.6s; --bubble-repeat:infinite. Set both animation names to none for Off. Use the final mix at the end of exported bubble.css as the source of truth. Apply it after base styles, using .rp for library values and .rp-orb, .rp-tile etc. for local exceptions. In JSX, instance-specific style={{'--bubble-pulse':0.2,'--bubble-glass':0.8}} can be applied to the root. Keep the rp-* class names as the existing component API.

## Typography and finish
Use Inter (bundled in fonts/ with its OFL) for the workbench. In a host app use --bubble-font to inherit its modern sans-serif stack. Set labels at 13–14px with medium weight, headings at 17–21px with slightly tighter tracking, and use tabular digits for changing values. Keep text crisp: no bevel, glow or text shadow. Keep the period cues in the materials: one translucent aqua window, a luminous top edge, recessed glossy wells with labels underneath and a small green check overlapping the selected corner. Use clean typography and spacing, not flat white surfaces, to modernize. Preserve the connected panes and local control groups rather than turning every section into a card.

## Aqua window
Use `bu-window` on the enclosing workspace, not every pane. Give it scenery to transmit. Keep an attached category rail and put the settings close to the item they change. `bu-well` is for the preview only; the caption stays below it. Use `is-selected` and an accessible selected state on the relevant control. Retain the upper reflection, darker lower rim and overlapping green check. Adapt the column count, font size and touch spacing to the screen. Never lower text opacity along with its background.

## Agent composition protocol
Read `parts.json` before making a new control. `components.json` is the catalog of finished controls; `recipe` points to a recipe by JSON Pointer. `parts.json` describes patterns, not a pixel-perfect renderer. For an exact existing component use its catalog HTML or named React export.

1. Start with **behavior** and state, not a shape. Choose exactly one behavior. Native HTML owns keyboard and focus. A link navigates, a command acts, a latch toggles pressed state and a preference changes checked state. These are not interchangeable even with identical art.
2. Follow `parts[id].usedBy` to find precedents. Intersect lists to search multiple axes. Follow `children` recursively for a smaller vocabulary. `usedBy` includes nested occurrences in the 12 originals; empty means an extension or composition-only part. `recipes[id].parts` is deduplicated for searching, not rendering.
3. Copy a recipe, swap one dimension at a time. Shape and layout may be null. Use zero or one face material. `slots` are ordered `[region, ...partIds]`; `[]` in a region name means repeat it. Apply `rootClasses` once on the root with bubble.css. A slot may describe a region inside the root, not a new element: the row in a beacon need not create a second row. Only `className` is CSS. Descriptive parts need native markup or host logic. Never add every nested class to the root. No nested buttons or links. Use real labels, IDs and destinations.
4. Tune the four normalized parameters independently. Use the actual mixed stylesheet for overrides. Clamp to [0,1]. Motion must not carry information, and disabling it must not change state or layout.
5. Inspect `examples` for working HTML. For mute, bind `button` to that instance before running setup, or use React state and `aria-pressed`. Wire the actual audio action in the host. For unread, update the total from real data. Test empty, long-label, disabled, keyboard and reduced-motion cases. Reject any design that requires color or movement alone to read state.
