# Bubble UI

[Component library](https://pomidium.github.io/bubble-ui/) · [3D Atlas](https://pomidium.github.io/bubble-ui/Atlas.html) · [Design guide](DESIGN.md)

Browse 12 components, explore their relationships and adjust transparency, curvature and motion independently. Open `Bubble.html` locally with no server or installation.

- HTML: use the snippets in `components.json` with `bubble.css`.
- React 18+: import named components from `Bubble.jsx` and keep `bubble.css` alongside it.
- Agents: start with `DESIGN.md` and traverse the `related` and `placement` fields in `components.json`.

After changing the registry, placement rules, JSX, guide or component CSS, run `node refresh.cjs` to update the offline exports.

The workbench uses Inter, bundled for offline use under the [SIL Open Font License](fonts/OFL.txt). The reusable components also work with system fonts.
