# Bubble UI

[Component library](https://pomidium.github.io/bubble-ui/) · [3D Atlas](https://pomidium.github.io/bubble-ui/Atlas.html) · [Design guide](DESIGN.md)

Browse 12 components, explore their relationships and adjust transparency, curvature and motion independently. Open `Bubble.html` locally with no server or installation.

- HTML: use the snippets in `components.json` with `bubble.css`.
- React 18+: import named components from `Bubble.jsx` and keep `bubble.css` alongside it.
- Agents: start with `DESIGN.md` and traverse the `related` and `placement` fields in `components.json`.

After changing the registry, placement rules, JSX, guide or component CSS, run `node refresh.cjs` to update the offline exports.

The workbench uses Inter, bundled for offline use under the [SIL Open Font License](fonts/OFL.txt). The reusable components also work with system fonts.

### Agent workbench (no UI required)

[Parts graph](parts.json) · [Composition protocol](DESIGN.md#agent-composition-protocol) · [Finished components](components.json)

Use the JSON directly, or run these dependency-free Node commands from this folder:

```sh
node compose.cjs find binary           # same state model, different behavior
node compose.cjs find command glyph    # intersect behavior and content
node compose.cjs show handle           # child parts and reverse references
node compose.cjs show mute             # new control assembled from three originals
node compose.cjs check my-recipe.json  # validate part references and derive classes
```

A minimal `my-recipe.json` for a round link with a glyph:

```json
{"behavior":"navigate","shape":"disc","layout":"center","face":["raised"],"slots":[["direction","glyph"]]}
```

`check` validates the pattern structure, not arbitrary HTML or accessibility. Use a native anchor with an accessible name and destination for this recipe. To extend the vocabulary edit `parts.cjs`, then run `node refresh.cjs` and `node parts.test.cjs`. The same graph ships in both offline agent handoffs. No network or package install is needed.
