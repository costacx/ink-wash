# Mini manual

## 1. Paint your first image

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/panda.js`:

```js
import { run, ease, ramp, pop, sway } from './stage.js';
import { stroke, wash, blot, behind, at, disc, word, seal, seed, rnd } from './ink.js';

// 1. bamboo: one stroke for each part of the cane, and a black knot between them
function cane(x, w, k, s) { for (let i = 0; i < 6; i++) { const y = 1300 - i * 230, q = ramp(k, i / 6, 1 / 6); stroke(`M${x + i * 5} ${y}Q${x + 6 + i * 5} ${y - 110} ${x + 5 + i * 5} ${y - 218}`, w, { ink: 0.5, thirst: 0.75, k: q, press: [1, 0.86, 1], s: s + i }); if (q >= 1) stroke(`M${x - w * 0.6 + i * 5} ${y - 222}Q${x + 5 + i * 5} ${y - 232} ${x + w * 0.7 + i * 5} ${y - 220}`, 7, { ink: 1, thirst: 0.1 }); } }
const leaf = (x, y, r, l, k, wind) => at(x, y, () => stroke(`M0 0Q${l * 0.45} ${-l * 0.12} ${l} 0`, l * 0.17, { ink: 0.95, thirst: 0.3, k, press: [0.1, 1, 0.03], soak: 0.15, s: l }), { r: r + 0.06 * wind });
const LEAVES = (() => { seed(8); return Array.from({ length: 26 }, (_, i) => { const c = [[110, 190], [120, 700], [600, 260], [560, 130]][i % 4]; return [c[0] + rnd(-20, 20), c[1] + rnd(-20, 20), rnd(0.1, 2.9), rnd(110, 200)]; }); })();

// 2. a panda: seven blots and a little water. (0, 0) is where it sits
function panda(t, k) {
  const q = (i) => ramp(k, i * 0.11, 0.3), chew = sway(t, 0.5), body = disc(0, -130, 150, 142); behind(body); wash(body, 0.16 * q(0), { soft: 4, fade: [120, 0, -120, 0] }); stroke('M-120 -200Q-190 -60 -110 0M-120 -200', 12, { ink: 0.7, thirst: 0.7, k: q(0) }); stroke('M130 -190Q186 -60 108 0', 14, { ink: 0.8, thirst: 0.7, k: q(0) });
  blot(-104, -14, 62, 1.5, q(1), { s: 3 }); blot(104, -14, 62, 1.5, q(1), { s: 4 }); if (q(2) > 0) stroke('M-128 -210Q-60 -150 40 -160', 74, { ink: 1, thirst: 0.3, k: q(2), press: [1, 0.9, 0.7] });
  at(0, -290 + 3 * chew, () => { const face = disc(0, 0, 122, 104); behind(face); wash(face, 0.12 * q(3), { soft: 4, fade: [110, 0, -90, 0] }); stroke('M-108 -40Q-140 40 -70 86Q0 118 70 88', 10, { ink: 0.75, thirst: 0.5, k: q(3) }); stroke('M-60 -92Q0 -116 62 -90Q130 -30 104 50', 10, { ink: 0.75, thirst: 0.6, k: q(3) }); for (const s of [-1, 1]) { blot(s * 92, -88, 36, 1.7, q(4), { s: 5 + s }); at(s * 46, -4, () => blot(0, 0, 32, 1.6, q(5), { s: 8 + s }), { r: s * 0.6, sy: 1.25 }); } stroke('M-15 34Q0 28 15 34', 17, { ink: 1, thirst: 0, k: q(6), soak: 0 }); stroke(`M-22 ${60 + 4 * chew}Q0 ${70 + 6 * chew} 22 ${58 + 4 * chew}`, 6, { ink: 0.9, thirst: 0, k: q(6), soak: 0 }); }, { r: 0.04 * sway(t, 2) });
  if (k >= 1) { stroke(`M30 ${-226 + 4 * chew}L190 -110`, 15, { ink: 0.6, thirst: 0.4, press: [1, 1, 1] }); leaf(176, -120, -0.5, 100, 1, chew); leaf(180, -116, 0.5, 90, 1, chew); } stroke('M134 -196Q110 -130 66 -160', 60, { ink: 1, thirst: 0.3, k: q(6), press: [1, 0.9, 0.8] });
}
function draw(t) {
  const wind = sway(t, 1.8); cane(110, 46, ramp(t, 0, 0.9), 1); cane(620, 36, ramp(t, 0.25, 0.9), 9); cane(520, 22, ramp(t, 0.4, 0.9), 20);
  LEAVES.forEach(([x, y, r, l], i) => leaf(x, y, r, l, ramp(t, 0.9 + i * 0.035, 0.15), wind)); if (t > 1.7) at(370, 1130, () => panda(t, ramp(t, 1.7, 1.3)));
  if (t > 3.3) word('slowly', 350, 640, 150, { k: ramp(t, 3.3, 0.5) }); seal('ok', 590, 1170, 84, ramp(t, 4.1, 0.12));
}
run({ draw, dur: 5, sounds: [[0, 'rub', 0.8, 0.9], [0.3, 'rub', 0.6, 0.9], ...Array.from({ length: 8 }, (_, i) => [0.95 + i * 0.1, 'tap', 0.3]), ...[1.7, 1.9, 2.1, 2.3, 2.5].map((s) => [s, 'drop', 0.4]), ...[57, 60, 64, 67, 69, 72, 69, 76].map((n, i) => [0.2 + i * 0.5, 'guitar', 0.7, n]), [3.3, 'rub', 0.7, 0.5], [4.2, 'thud', 0.9]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.7 1.5 2.3 3.2 4.7`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Paths are SVG paths. Angles are in radians. `ink` goes from 0, water, to 1, black.

## 2. The tools

| Tool | What it does |
|---|---|
| `stroke(d, width, {ink, thirst, k, press, soak, s})` | one stroke. `thirst`: 0 a full brush, 1 almost empty. `press`: `[start, middle, end]`. `s` changes its hairs |
| `wash(d, ink, {fade, soft})` | diluted ink inside a shape. `fade`: `[x0, y0, x1, y1]`, from ink to water |
| `blot(x, y, r, ink, k)` | a drop that spreads. `k`: its life, 0 to 1 |
| `splash(x, y, far, k, {n, up})` | small drops thrown away |
| `mist(x, y, rx, ry, a)` | paper that comes back over the ink |
| `behind(d)` | hides what is behind a shape. Use it before something in front |
| `tint(d, color, {a, soft})` | a shape in colour. `RED` `INDIGO` `OCHRE` `JADE` |
| `mountain(x, y, w, h, {ink, s, k, rocks})` | a mountain. It gives `at(0.5)`, the place of its edge |
| `pine(x, y, h, {lean, k})` `bird(x, y, size, flap)` | small things of the landscape |
| `word(text, x, y, size, {k, ink, thirst, color})` | words with a brush |
| `seal(text, x, y, size, k)` | the red seal |
| `at(x, y, () => { … }, {r, s})` `disc(x, y, r, r2)` | a group, and the path of an oval |
| `still(name, () => { … }, {x, y, a})` | draws once, and keeps it |

**The paper:** `run({ draw, dur, sounds, paper: { color: '#f3ecdc', ink: '#131418' } })`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A landscape in five lines

```js
still('far', () => mountain(480, 620, 460, 280, { ink: 0.25, s: 3, rocks: 0.4 }));
mist(360, 620, 420, 80, 0.9);
still('near', () => { const edge = mountain(160, 900, 420, 520, { ink: 0.85, s: 7 }); pine(...edge(0.6), 150); });
mist(180, 890, 330, 90, 1);
for (let i = 0; i < 6; i++) stroke(`M${120 + i * 70} ${980 + i * 40}q60 -8 120 0`, 6, { ink: 0.3, thirst: 0.6, press: [0.2, 1, 0.1], s: i });
```

Change `s` until you like the mountain. Each number is another one.

## 4. An animal

First hide what is behind it, then give it water, and at the end two or three black strokes, only on the side of the shadow:

```js
const body = disc(0, 0, 90, 60); behind(body); wash(body, 0.3, { fade: [80, 0, -80, 0] });
stroke('M-88 -10Q-60 -70 20 -58T92 0', 12, { thirst: 0.4 });          // the back
stroke('M92 0Q140 -20 170 -70', 22, { thirst: 0.8, press: [1, 0.8, 0.1] });   // the tail, dry
```

## 5. The sounds

Each sound is `[second, type, volume, more]`: `guitar` with its note is the string, `drop` a drop in water, `splash`, `rub` with its seconds the brush on paper, `pad` with its note a long chord, `wave`, `drum`, `thud` for the seal, `bell`. For an old air use only the notes 57 60 62 64 67 69 72 74 76.

## Prompts to copy

**A tea house**
> Use the ink-wash skill. Vertical 10-second ink wash video: a drop of ink falls and becomes steam over a cup, a branch with three red flowers grows beside it, and a brush writes our name. End with a red seal. No prices.

**A martial arts school**
> Use the ink-wash skill. An ink figure does four movements, slowly, and each one leaves a long dry stroke in the air. At the end the four strokes are a letter.

**A poem of mine**
> Use the ink-wash skill. Animate this short poem in ink, one image for each line: a crane, the rain, an empty boat. The words are written at the side, small.

**A yoga teacher**
> Use the ink-wash skill. A mountain breathes: the mist goes in and out four times, eight seconds each. Only black, grey and paper. No words.

**A still**
> Use the ink-wash skill. One vertical ink wash picture: a pine on a cliff, two birds and a big empty sky, with a small red seal.

To correct a result, name the piece and the change: "less ink in the mountains", "drier strokes", "the red only at the end", "more empty paper".

## If it does not look right

| You see | Do this |
|---|---|
| It looks like a stain|Add two dry strokes over the wash, on the side of the shadow |
| It looks like a drawing with a pen|More `width`, `thirst` over 0.5, and `press` that ends at 0.1 |
| A thing is seen through another|Call `behind` with the outline of the one in front |
| Everything is grey|One thing must be really black: `ink: 1` |
| It takes long to render|Put in `still` what does not move |
| The mountain looks like a tooth|Another `s`, more width, and `mist` over its foot |
