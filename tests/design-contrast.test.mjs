import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../Event Waiting Screen.dc.html', import.meta.url), 'utf8');
const logic = html.match(/<script[^>]*data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];

// Evaluate the class definition WITHOUT instantiating it; then harvest VARIANTS
// and DEFAULT_PAL from the prototype.
const ctx = vm.createContext({ DCLogic: class {}, console });
const Component = vm.runInNewContext(logic + '\nComponent;', ctx);
// Class fields initialize on the instance; mirror how contrast.test.mjs
// builds its Stage, then read VARIANTS off a real instance.
const inst = new Component();
const VARIANTS = inst.VARIANTS;

// WCAG luminance + contrast
const ch = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const lum = ([r, g, b]) => 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// Parse hex colors out of a css gradient string; ALSO parse rgb() forms.
function colorTokens(str) {
  const out = [];
  if (!str) return out;
  const hex = str.match(/#([0-9a-f]{3,8})\b/gi) || [];
  for (const h of hex) {
    let body = h.slice(1);
    if (body.length === 3) body = body.split('').map(c => c + c).join('');
    if (body.length === 8) body = body.slice(0, 6); // ignore alpha for surface estimate
    out.push([parseInt(body.slice(0,2),16), parseInt(body.slice(2,4),16), parseInt(body.slice(4,6),16)]);
  }
  const rgbs = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g) || [];
  for (const r of rgbs) {
    const m = r.match(/\d+/g);
    out.push([+m[0], +m[1], +m[2]]);
  }
  return out;
}

test('VARIANTS loaded', () => { assert.ok(Array.isArray(VARIANTS) && VARIANTS.length > 10); });

test('every css-mode design ink is readable over its background (WCAG >= 3.0 vs worst bg stop, 4.5 vs average)', () => {
  const failures = [];
  for (const v of VARIANTS) {
    if (v.mode !== 'css' || !v.background) continue;
    const inks = colorTokens(v.ink);
    const bgs = colorTokens(v.background);
    if (!inks.length || !bgs.length) { failures.push(v.name + ': unparsable colors'); continue; }
    const ink = inks[0];
    // Worst-case stop = the background color ink contrasts LEAST against.
    // Frosted countdown backing tints toward background; a mostly-transparent
    // band can expose near-raw background, so require >=3.0 worst-stop.
    const ratios = bgs.map(bg => contrast(ink, bg));
    const worst = Math.min(...ratios);
    const avg = ratios.reduce((s, r) => s + r, 0) / ratios.length;
    if (worst < 3.0 || avg < 4.5) {
      failures.push(`${v.name}: worst ${worst.toFixed(2)}, avg ${avg.toFixed(2)}`);
    }
  }
  assert.deepEqual(failures, [], 'Low-contrast designs: ' + failures.join('; '));
});
