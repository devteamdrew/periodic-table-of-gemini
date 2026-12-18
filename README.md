# Periodic Table of Gemini

A periodic table tracker for Google's Gemini model releases, with a little pixel guy for every released element.

**Live: https://devteamdrew.github.io/periodic-table-of-gemini/**

Every Gemini model is an element. 6 of 118 are out so far. Drag to pan, scroll or pinch to zoom, and click a released tile to open its card: the little guy, a short entry, and six benchmark bars (intelligence, coding, reasoning, speed, value, arena).

<table><tr>
<td align="center"><img src="guys/H/stack/still_256.png" width="128" height="128" alt="Hydrogen"><br><b>Hydrogen</b><br>1 H</td>
<td align="center"><img src="guys/He/stack/still_256.png" width="128" height="128" alt="Helium"><br><b>Helium</b><br>2 He</td>
<td align="center"><img src="guys/C/stack/still_256.png" width="128" height="128" alt="Carbon"><br><b>Carbon</b><br>6 C</td>
<td align="center"><img src="guys/Ne/stack/still_256.png" width="128" height="128" alt="Neon"><br><b>Neon</b><br>10 Ne</td>
<td align="center"><img src="guys/Ar/stack/still_256.png" width="128" height="128" alt="Argon"><br><b>Argon</b><br>18 Ar</td>
<td align="center"><img src="guys/Ti/stack/still_256.png" width="128" height="128" alt="Titanium"><br><b>Titanium</b><br>22 Ti</td>
</tr></table>

## Run it

It is a plain static page with no build step. Open `index.html` from disk, or serve the folder with any static server. It needs internet on first load because three.js is pulled from jsDelivr at a pinned version.

## Add a release

Add one line to `releases.js`, for example `{n:26,sym:'Fe'}`, then run:

```
node tools/sync-guys.mjs
```

That regenerates `guys-manifest.js` from the guy folders. For the tile to show its little guy and a full card, the element also needs:

- its pixel guy in `guys/<SYM>/stack/` (`meta.json`, the `idle/` and `idle_256/` frame sets, `strip.png`)
- an entry in `data/descriptions.js` (a line or two of text)
- its numbers in `data/benchmarks.js`, keyed by symbol (missing numbers show as "no data")

## Credits

- Benchmark data: [Artificial Analysis](https://artificialanalysis.ai) and [arena.ai](https://arena.ai), retrieved 2026-12-17. Metrics, anchors and caveats are written up in `data/SOURCES.md`.
- Built with [three.js](https://threejs.org).
- Font: Drew Sans, derived from Patrick Hand, licensed under the SIL Open Font License 1.1 (`fonts/OFL.txt`).

## Disclaimer

Unofficial fan project. Not affiliated with or endorsed by Google. Gemini is a trademark of Google LLC.
