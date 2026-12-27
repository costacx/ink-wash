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
