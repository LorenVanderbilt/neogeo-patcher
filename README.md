# Neo Geo Plus Patcher

A web patcher for Loren Vanderbilt III's Neo Geo fan updates. Drop in your own copy of the original game, pick what
you play on (MAME, RetroArch, MiSTer, Analogue Pocket, BackBit Platinum) and download a zip laid out for that system,
with a README. Everything happens in your browser: your files are never uploaded, and this repo holds no game data.

Live at https://lorenvanderbilt.github.io/neogeo-patcher/ (it lists the games), or straight to one game:

| Game | Original (MAME set) | Link |
|---|---|---|
| Blue's Journey Plus | Blue's Journey (`bjourney`) | [`?game=bjplus`](https://lorenvanderbilt.github.io/neogeo-patcher/?game=bjplus) |
| The Irritating Maze Plus | The Irritating Maze (`irrmaze`) | [`?game=timplus`](https://lorenvanderbilt.github.io/neogeo-patcher/?game=timplus) |
| Andro Dunos Dev Menu | Andro Dunos (`androdun`) | [`?game=ad-devmenu`](https://lorenvanderbilt.github.io/neogeo-patcher/?game=ad-devmenu) |
| Joy Joy Kid Plus | Puzzled / Joy Joy Kid (`joyjoy`) | [`?game=jjkplus`](https://lorenvanderbilt.github.io/neogeo-patcher/?game=jjkplus) |

## How it fits together

- `index.html` is the page. `?game=<id>` picks the game; with no game it lists them.
- `patcher.js` is the engine: it reads zips and folders, finds the game's files by checksum (a MAME set or a
  Darksoft-style folder), patches them, checks every patched file's checksum and builds each system's package.
- `games.js` holds each game's wording (names, MAME set, credit, itch page, and `tag`, the heading's word after
  the name when it isn't "Plus"). Edit it by hand; a new game needs an entry here as well as its data.
- `games/<id>/patchdata.js` is one release's data: checksums, patch bytes, Darksoft layout, packages and install
  steps. Each game's `tools/release.py` writes it, with `--publish`; don't edit it.
- `tools/ngpatcher.py` is what each game's `release.py` imports (this repo sits next to theirs): it wraps the
  data, writes it here, and makes a copy of the page for one game alone (a release's patcher/, to try before publishing).
- The download kit (`<name>_patch_kit.zip` from each release.py, made by `ngpatcher.kit`): the patcher as one
  offline HTML file, a README for players, and "patch by hand/" with each file's patch and the checksums. A game
  can add its own sections to that README (`about`: Andro Dunos Dev Menu's menu tables and credit).
- `tools/convert_old.js` converted the two Beta 1 releases, made before this repo existed. Not needed again.

## Testing

```
node tools/test.js bjplus ../blues-journey-plus/roms/bjourney.zip ../blues-journey-plus/dist/bjplus-beta2
node tools/test.js timplus ../tim-plus/roms/irrmaze.zip ../tim-plus/dist/timplus-beta1
node tools/test.js ad-devmenu ../ad-devmenu/roms/androdun.zip ../ad-devmenu/dist/ad-devmenu-1.1
node tools/test.js jjkplus ../jjk-plus/roms/joyjoy.zip ../jjk-plus/dist/jjkplus-beta1
```

Each game's folder sits next to this one; the release folder is that game's latest. These patch the original set the way the page does and check every package against the release's own
ready-patched copies.
