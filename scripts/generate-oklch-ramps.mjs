#!/usr/bin/env node
// scripts/generate-oklch-ramps.mjs
// Generates perceptually uniform color ramps using OKLCH color space.
// Outputs hex values compatible with React Native.
//
// Usage: node scripts/generate-oklch-ramps.mjs > src/theme/tokens/_generated-ramps.ts
//
// OKLCH primer:
//   L = perceptual lightness (0 = black, 1 = white)
//   C = chroma (0 = gray, ~0.4 = max saturation)
//   H = hue angle (0-360°)
//
// We define each ramp by its hue (H) and peak chroma (C at the core stop).
// Lightness is distributed uniformly across 11 stops.
// Chroma follows a bell curve — peaks at mid-lightness, drops at extremes.

// ── OKLCH → sRGB conversion (no dependencies) ──────────────────────────────

function oklchToOklab(L, C, H) {
  const hRad = (H * Math.PI) / 180;
  return [L, C * Math.cos(hRad), C * Math.sin(hRad)];
}

function oklabToLinearSrgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  return [
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
}

function linearToSrgb(c) {
  if (c <= 0.0031308) return 12.92 * c;
  return 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function oklchToHex(L, C, H) {
  const [labL, labA, labB] = oklchToOklab(L, C, H);
  const [lr, lg, lb] = oklabToLinearSrgb(labL, labA, labB);
  const r = Math.round(clamp01(linearToSrgb(lr)) * 255);
  const g = Math.round(clamp01(linearToSrgb(lg)) * 255);
  const b = Math.round(clamp01(linearToSrgb(lb)) * 255);
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

// ── Gamut mapping: reduce chroma until in sRGB gamut ────────────────────────

function isInGamut(L, C, H) {
  const [labL, labA, labB] = oklchToOklab(L, C, H);
  const [lr, lg, lb] = oklabToLinearSrgb(labL, labA, labB);
  const r = linearToSrgb(lr);
  const g = linearToSrgb(lg);
  const b = linearToSrgb(lb);
  const eps = 0.001;
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}

function gamutMapOklch(L, C, H) {
  if (isInGamut(L, C, H)) return [L, C, H];
  let lo = 0, hi = C;
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2;
    if (isInGamut(L, mid, H)) lo = mid;
    else hi = mid;
  }
  return [L, lo, H];
}

// ── Ramp generation ─────────────────────────────────────────────────────────

// 11 stops: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
const STOP_KEYS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

// Lightness distribution — perceptually uniform from light to dark
// Tuned so 50 is very light (~0.96) and 950 is very dark (~0.22)
const LIGHTNESS_STOPS = [0.96, 0.92, 0.84, 0.76, 0.68, 0.60, 0.52, 0.44, 0.36, 0.28, 0.22];

// Chroma distribution — bell curve peaking at mid-lightness (stop 400-500)
// Normalized 0-1, multiplied by peak chroma
const CHROMA_CURVE = [0.15, 0.25, 0.50, 0.75, 0.92, 1.00, 0.92, 0.80, 0.65, 0.45, 0.30];

function generateRamp(hue, peakChroma, options = {}) {
  const {
    lightnessStops = LIGHTNESS_STOPS,
    chromaCurve = CHROMA_CURVE,
    coreStop = 500,  // which stop is the "core" color
  } = options;

  const ramp = {};
  for (let i = 0; i < STOP_KEYS.length; i++) {
    const L = lightnessStops[i];
    const C = peakChroma * chromaCurve[i];
    const [mL, mC, mH] = gamutMapOklch(L, C, hue);
    ramp[STOP_KEYS[i]] = oklchToHex(mL, mC, mH);
  }
  return ramp;
}

// ── Neutral ramp generation (low chroma, hue-tinted) ────────────────────────

// 20 stops for neutrals: 0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950
const NEUTRAL_KEYS = [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950];

function generateNeutralRamp(hue, tintChroma, options = {}) {
  const {
    lightEnd = 1.0,   // L for stop 0
    darkEnd = 0.10,   // L for stop 950
  } = options;

  const ramp = {};
  for (let i = 0; i < NEUTRAL_KEYS.length; i++) {
    const t = i / (NEUTRAL_KEYS.length - 1);
    const L = lightEnd + t * (darkEnd - lightEnd);
    // Chroma increases slightly toward mid-tones, drops at extremes
    const chromaT = Math.sin(t * Math.PI);
    const C = tintChroma * chromaT * 0.6 + tintChroma * 0.4;
    const [mL, mC, mH] = gamutMapOklch(L, C, hue);
    ramp[NEUTRAL_KEYS[i]] = oklchToHex(mL, mC, mH);
  }
  return ramp;
}

// ── Ramp definitions ────────────────────────────────────────────────────────
// Each ramp: { name, hue (°), peakChroma, description }
// Hues calibrated to match existing brand colors as closely as possible.

const RAMP_DEFS = [
  { name: 'azureRamp',       hue: 220,  peakChroma: 0.175, desc: 'Accent Azure — brand identity, CTAs' },
  { name: 'deepBlueRamp',    hue: 235,  peakChroma: 0.170, desc: 'Deep Blue — accent secondary, gradients' },
  { name: 'cyanRamp',        hue: 195,  peakChroma: 0.155, desc: 'Primary Cyan — FEEDBACK ONLY' },
  { name: 'greenRamp',       hue: 155,  peakChroma: 0.175, desc: 'Gain Green — buy, success, positive P&L' },
  { name: 'redRamp',         hue: 25,   peakChroma: 0.185, desc: 'Loss Red — sell, destructive, negative P&L' },
  { name: 'amberRamp',       hue: 70,   peakChroma: 0.160, desc: 'Warn Amber — warnings, caution' },
  { name: 'orangeRamp',      hue: 45,   peakChroma: 0.175, desc: 'Orange — notifications, highlights' },
  { name: 'amberBrightRamp', hue: 90,   peakChroma: 0.170, desc: 'Amber Bright — featured, premium' },
  { name: 'limeRamp',        hue: 135,  peakChroma: 0.190, desc: 'Lime — eco, health, fresh' },
  { name: 'purpleRamp',      hue: 300,  peakChroma: 0.200, desc: 'Purple — premium, charts, creativity' },
  { name: 'pinkRamp',        hue: 325,  peakChroma: 0.180, desc: 'Pink — social, trending, gamification' },
];

const NEUTRAL_DEFS = [
  { name: 'neutralDark', hue: 240, tintChroma: 0.020, lightEnd: 1.0, darkEnd: 0.10, desc: 'Dark Neutrals — slate-blue tinted navy' },
];

// ── Generate and output ─────────────────────────────────────────────────────

console.log('// AUTO-GENERATED by scripts/generate-oklch-ramps.mjs');
console.log('// Do not edit manually. Regenerate with: node scripts/generate-oklch-ramps.mjs');
console.log('//');
console.log('// OKLCH color space — perceptually uniform lightness and chroma distribution.');
console.log('// All values are sRGB-gamut-mapped hex strings compatible with React Native.');
console.log('');

for (const def of RAMP_DEFS) {
  const ramp = generateRamp(def.hue, def.peakChroma);
  console.log(`/** ${def.desc} */`);
  console.log(`export const ${def.name} = {`);
  for (const key of STOP_KEYS) {
    const marker = key === 500 ? '  // ● core' : (key === 400 ? '  // ● dark core' : (key === 700 ? '  // ● light core' : ''));
    console.log(`  ${key}: '${ramp[key]}',${marker}`);
  }
  console.log('} as const;\n');
}

for (const def of NEUTRAL_DEFS) {
  const ramp = generateNeutralRamp(def.hue, def.tintChroma, { lightEnd: def.lightEnd, darkEnd: def.darkEnd });
  console.log(`/** ${def.desc} */`);
  console.log(`export const ${def.name} = {`);
  for (const key of NEUTRAL_KEYS) {
    const markers = {
      0: '  // white',
      50: '  // light.background',
      800: '  // ● dark.background',
    };
    console.log(`  ${key}: '${ramp[key]}',${markers[key] || ''}`);
  }
  console.log('} as const;\n');
}

// Output the OKLCH parameters as documentation
console.log('// ── OKLCH Source Parameters ──');
console.log('// Ramp definitions used to generate the above:');
console.log('//');
for (const def of RAMP_DEFS) {
  console.log(`//   ${def.name}: H=${def.hue}° C=${def.peakChroma}`);
}
for (const def of NEUTRAL_DEFS) {
  console.log(`//   ${def.name}: H=${def.hue}° C=${def.tintChroma} (neutral)`);
}
