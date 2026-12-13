// Builds methane_presentation.pptx (clean white academic style).
// Speaker notes are read from speaker_notes.md ("## Slide N: ..." sections).
// Needs npm packages pptxgenjs, jszip and sharp; run with NODE_PATH pointing at their node_modules.
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const { applyTheme } = require(
  "C:/Users/shardul/.claude/skills/synced/765b2d6a-29b5-47a6-add9-545e48573e8c_c3a7b63a-f526-444e-b9e6-9a7ff618e54f/pptx/scripts/apply_theme.js"
);

const HERE = __dirname;
const FIG = (f) => path.join(HERE, "..", "figures", f);
const OUT = path.join(HERE, "methane_presentation.pptx");

// ---------- notes ----------
const NOTES = {};
fs.readFileSync(path.join(HERE, "speaker_notes.md"), "utf-8")
  .split(/^## Slide (\d+):.*$/m).slice(1)
  .forEach((v, i, a) => { if (i % 2 === 0) NOTES[+v] = a[i + 1].trim(); });

// ---------- theme ----------
const HEX = { navy: "1F2A44", grey: "5B6475", panel: "F4F5F7", orange: "D9480F", peach: "FBE6DA", rule: "E3E6EB" };
const THEME = {
  name: "Methane Academic",
  headFontFace: "Georgia",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.navy, lt1: "FFFFFF", dk2: HEX.grey, lt2: HEX.panel,
    accent1: HEX.orange, accent2: "8A94A6", accent3: HEX.peach,
    accent4: "B4532A", accent5: "3D4A66", accent6: "A3A9B5",
    hlink: HEX.orange, folHlink: HEX.grey,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Why Is Methane Rising Again?";
pres.author = "Shardul Junagade";
const C = pres.SchemeColor;
const X0 = 0.7, XW = 11.93; // content left edge and width

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "COVER",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: X0, y: 2.05, w: 7.6, h: 2.0,
      fontSize: 52, bold: true, color: C.text1, valign: "top", align: "left", margin: 0, lineSpacingMultiple: 0.95 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: X0, y: 4.2, w: 7.0, h: 0.85,
      fontSize: 20, color: C.text2, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  margin: [0.5, 0.7, 0.6, 0.7],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: X0, y: 0.72, w: XW, h: 0.75,
      fontSize: 30, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
    { text: { text: "Why Is Methane Rising Again?   ·   Shardul Junagade", options: {
      x: X0, y: 7.0, w: 7, h: 0.28, fontSize: 10, color: C.accent2, margin: 0 } } },
  ],
  slideNumber: { x: 12.13, y: 7.0, w: 0.5, h: 0.28, fontSize: 10, color: C.accent2, align: "right" },
});

// ---------- helpers ----------
const T = (slide, text, o) => slide.addText(text, { margin: 0, isTextBox: true, valign: "top", ...o });
function label(slide, text) {
  T(slide, text.toUpperCase(), { x: X0, y: 0.42, w: 10, h: 0.28, fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, objectName: "Section label" });
}
function panel(slide, x, y, w, h, name, color = C.background2) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, fill: { color }, line: { color }, objectName: name });
}
async function figure(slide, file, x, y, maxW, maxH, name, align = "center") {
  const m = await sharp(FIG(file)).metadata();
  const r = m.width / m.height;
  let w = maxW, h = w / r;
  if (h > maxH) { h = maxH; w = h * r; }
  const fx = align === "left" ? x : x + (maxW - w) / 2;
  slide.addImage({ path: FIG(file), x: fx, y: y + (maxH - h) / 2, w, h, objectName: name, altText: name });
}
function stat(slide, x, y, w, value, caption, color, name, size = 40) {
  T(slide, value, { x, y, w, h: 0.75, fontSize: size, bold: true, color, fontFace: "Cambria", valign: "bottom", objectName: name + " value" });
  T(slide, caption, { x, y: y + 0.82, w, h: 0.65, fontSize: 14, color: C.text2, objectName: name + " caption" });
}
const bullets = (items) => items.map((t, i) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: i < items.length - 1 } }));
const caption = (slide, t, x, y, w, name) => T(slide, t, { x, y, w, h: 0.3, fontSize: 11, italic: true, color: C.text2, objectName: name });
const vline = (slide, x, y, h, name) => slide.addShape(pres.shapes.LINE, { x, y, w: 0, h, line: { color: HEX.rule, width: 1 }, objectName: name });

let n = 0;
function content(section, title, kicker) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  label(s, kicker);
  s.addNotes(NOTES[++n]);
  return s;
}

(async () => {
  let s;

  // ===== 1. Cover =====
  pres.addSection({ title: "Introduction" });
  s = pres.addSlide({ masterName: "COVER", sectionTitle: "Introduction" });
  T(s, [{ text: "CH" }, { text: "4", options: { subscript: true } }], { x: 5.9, y: 0.9, w: 7.0, h: 4.6, fontSize: 200, bold: true, fontFace: "Cambria", color: C.accent3, align: "right", valign: "middle", objectName: "Methane formula" });
  T(s, "EH-605 FINAL PROJECT", { x: X0, y: 1.55, w: 6, h: 0.3, fontSize: 13, bold: true, color: C.accent1, charSpacing: 3, objectName: "Course label" });
  s.addText("Why Is Methane Rising Again?", { placeholder: "title" });
  s.addText("A methane–OH box model of recent trends and the Global Methane Pledge", { placeholder: "body" });
  T(s, [
    { text: "Shardul Junagade", options: { bold: true, color: C.text1, fontSize: 18, breakLine: true } },
    { text: "23110297  ·  IIT Gandhinagar", options: { color: C.text2, breakLine: true } },
    { text: "EH-605 Modeling Earth System and Sustainability  ·  Prof. R. N. Singh", options: { color: C.text2 } },
  ], { x: X0, y: 5.45, w: 9, h: 1.1, fontSize: 14, paraSpaceAfter: 3, objectName: "Author block" });
  s.addNotes(NOTES[++n]);

  // ===== 2. Background =====
  s = content("Introduction", "Methane matters because it is strong and short-lived", "Background");
  const st = [
    ["729 → 1936", "ppb, pre-industrial to 2025", C.accent1, 32],
    ["0.57 W/m²", "forcing today, about a quarter of CO₂", C.text1, 34],
    ["~10 yr", "lifetime, set mainly by the OH radical", C.text1, 40],
    ["30 %", "cut by 2030 under the Global Methane Pledge (2021)", C.accent1, 40],
  ];
  st.forEach((v, i) => {
    const x = X0 + i * 3.05;
    if (i > 0) vline(s, x - 0.22, 1.95, 1.6, "Divider " + i);
    stat(s, x, 1.85, 2.7, v[0], v[1], v[2], "Stat " + (i + 1), v[3]);
  });
  panel(s, X0, 4.35, XW, 1.95, "Reaction panel");
  T(s, [{ text: "CH" }, { text: "4", options: { subscript: true } }, { text: " + OH → products" }], { x: X0 + 0.4, y: 4.6, w: 4.4, h: 1.45, fontSize: 26, bold: true, fontFace: "Cambria", color: C.text1, valign: "middle", objectName: "Reaction" });
  T(s, "OH is the atmosphere's main cleaning agent. Because methane is removed within about a decade, cutting emissions should show up in the air within a few years. That is the idea behind the pledge.",
    { x: 5.4, y: 4.6, w: 6.85, h: 1.45, fontSize: 17, color: C.text1, valign: "middle", objectName: "Reaction text" });

  // ===== 3. Puzzle =====
  s = content("Introduction", "The growth rate stalled, restarted and then surged", "The puzzle");
  await figure(s, "01_record_growth.png", X0, 1.7, 6.6, 5.1, "NOAA methane record and growth rate", "left");
  const ev = [["2000–06", "Stall", "Growth close to zero"], ["2007", "Restart", "Growth picks up again"], ["2020–21", "Surge", "15–18 ppb/yr during COVID, the fastest on record"]];
  ev.forEach((e, i) => {
    const y = 1.8 + i * 1.0;
    T(s, e[0], { x: 7.75, y, w: 1.3, h: 0.4, fontSize: 15, bold: true, color: C.accent1, objectName: e[1] + " years" });
    T(s, [{ text: e[1], options: { bold: true, color: C.text1, fontSize: 19, breakLine: true } }, { text: e[2], options: { color: C.text2, fontSize: 15 } }],
      { x: 9.15, y: y - 0.06, w: 3.5, h: 0.95, objectName: e[1] + " text" });
  });
  panel(s, 7.75, 4.9, 4.88, 1.85, "Inventory panel");
  T(s, [{ text: "Inventories show no pause", options: { bold: true, breakLine: true } },
    { text: "EDGAR emissions grew 3.9 Tg/yr² during the stall and only 2.8 Tg/yr² afterwards. Either the inventories miss something, or the sink changed." }],
    { x: 8.05, y: 5.1, w: 4.3, h: 1.5, fontSize: 15, color: C.text1, paraSpaceAfter: 4, objectName: "Inventory text" });

  // ===== 4. Objectives =====
  s = content("Introduction", "Three objectives", "What I set out to do");
  const ob = [
    ["Test the one-box model", "Can a single box with a constant lifetime reproduce the record since 1984? If not, why not?"],
    ["Analyse methane–OH and explain the growth rate", "Equilibria, stability, feedback strength and any tipping point. Then find which processes cause the stall, restart and surge."],
    ["Evaluate the Global Methane Pledge", "How much methane and warming it avoids by 2050, and how it compares with an economically optimal abatement path."],
  ];
  ob.forEach((o, i) => {
    const x = X0 + i * 4.1;
    if (i > 0) vline(s, x - 0.3, 1.95, 4.4, "Divider " + i);
    T(s, "0" + (i + 1), { x, y: 1.85, w: 2, h: 1.0, fontSize: 56, bold: true, fontFace: "Cambria", color: C.accent1, objectName: "Objective number " + (i + 1) });
    T(s, o[0], { x, y: 3.05, w: 3.6, h: 0.95, fontSize: 20, bold: true, color: C.text1, objectName: "Objective title " + (i + 1) });
    T(s, o[1], { x, y: 4.1, w: 3.6, h: 2.0, fontSize: 16, color: C.text2, objectName: "Objective text " + (i + 1) });
  });

  // ===== 5. Method =====
  pres.addSection({ title: "Method" });
  s = content("Method", "I built the model up one process at a time", "Method");
  const steps = [["V1", "One box", "constant lifetime"], ["V2", "+ CH₄–OH feedback", "mass-action kinetics"], ["V3", "+ NOx and CO", "drive OH production"], ["V4", "+ temperature", "Arrhenius rate constant"]];
  s.addShape(pres.shapes.LINE, { x: X0 + 0.5, y: 2.3, w: 3 * 3.1, h: 0, line: { color: HEX.rule, width: 2 }, objectName: "Ladder line" });
  steps.forEach((t, i) => {
    const x = X0 + i * 3.1, col = i === 3 ? C.accent1 : C.text1;
    s.addShape(pres.shapes.OVAL, { x, y: 1.8, w: 1.0, h: 1.0, fill: { color: col }, line: { color: C.background1, width: 3 }, objectName: "Step " + t[0] });
    T(s, t[0], { x, y: 1.8, w: 1.0, h: 1.0, fontSize: 22, bold: true, fontFace: "Cambria", color: C.background1, align: "center", valign: "middle", objectName: "Step label " + t[0] });
    T(s, [{ text: t[1], options: { bold: true, color: C.text1, fontSize: 18, breakLine: true } }, { text: t[2], options: { color: C.text2, fontSize: 15 } }],
      { x, y: 3.0, w: 2.9, h: 0.9, objectName: "Step text " + t[0] });
  });
  T(s, "A process stays only if it improves both the fit and the prediction of held-out years (fit 1984–2012, predict 2013–25).",
    { x: X0, y: 4.15, w: XW, h: 0.4, fontSize: 16, italic: true, color: C.text2, objectName: "Selection rule" });
  [["Data, all public", "NOAA global CH₄ 1983–2025, EDGAR and CEDS emissions, NOx and CO emissions, HadCRUT5 temperature, SSP scenarios"],
   ["Methods", "RK4 and Radau solvers, least-squares fit with a lifetime prior, AIC and holdout tests, two-layer energy-balance model, GEKKO optimal control"]]
    .forEach((d, i) => {
      const x = X0 + i * 6.1;
      panel(s, x, 4.85, 5.83, 1.75, d[0] + " panel");
      T(s, [{ text: d[0], options: { bold: true, color: C.accent1, breakLine: true } }, { text: d[1], options: { color: C.text1 } }],
        { x: x + 0.3, y: 5.05, w: 5.25, h: 1.4, fontSize: 15, paraSpaceAfter: 4, objectName: d[0] + " text" });
    });

  // ===== 6. One-box =====
  pres.addSection({ title: "Results" });
  s = content("Results", "A one-box model misses the record by 21 ppb", "Objective 1  ·  One-box model");
  await figure(s, "02_one_box_fit.png", X0, 1.7, 5.6, 5.05, "One-box model against observations", "left");
  await figure(s, "02_cost_surface.png", 6.55, 1.7, 3.7, 2.75, "Misfit surface over lifetime and natural emissions");
  caption(s, "Error valley: shorter lifetime traded for more natural emissions", 6.55, 4.5, 3.8, "Surface caption");
  stat(s, 10.55, 1.75, 2.1, "21 ppb", "RMS error with τ = 9.15 yr, and no stall", C.accent1, "RMS");
  stat(s, 10.55, 3.25, 2.1, "6.4 yr", "lifetime needed for a decent fit: too short", C.text1, "Lifetime");
  panel(s, 6.55, 5.0, 6.08, 1.75, "Equation panel");
  T(s, [{ text: "dC/dt = (Eₐ + Eₙ)/β − C/τ", options: { fontFace: "Cambria", italic: true, fontSize: 20, color: C.text1, breakLine: true } },
    { text: "Run backwards as a mass balance: ", options: { bold: true, fontSize: 15, color: C.text1 } },
    { text: "574 Tg/yr total emissions for 2010–19, against 575 from the Global Carbon Project.", options: { fontSize: 15, color: C.text1 } }],
    { x: 6.85, y: 5.2, w: 5.5, h: 1.4, paraSpaceAfter: 6, objectName: "Equation and mass balance" });

  // ===== 7. OH feedback =====
  s = content("Results", "Methane uses up OH, so a pulse lasts 12.7 years", "Objective 2  ·  Methane–OH feedback");
  panel(s, X0, 1.8, 5.6, 2.05, "Sink panel");
  T(s, [{ text: "OH settles in about 1 second, so the sink becomes", options: { fontSize: 15, color: C.text2, breakLine: true } },
    { text: "S(C) = kC / (aC/Cᵣ + 1 − a) + k₀C", options: { fontSize: 23, italic: true, fontFace: "Cambria", color: C.text1, breakLine: true } },
    { text: "a saturating sink with the Michaelis–Menten shape", options: { fontSize: 15, color: C.text2 } }],
    { x: X0 + 0.3, y: 1.95, w: 5.1, h: 1.75, valign: "middle", paraSpaceAfter: 6, objectName: "Sink equation" });
  stat(s, X0, 4.1, 1.75, "9.3 yr", "global lifetime", C.text1, "Global lifetime", 32);
  stat(s, X0 + 1.9, 4.1, 1.85, "12.7 yr", "perturbation lifetime", C.accent1, "Perturbation lifetime", 32);
  stat(s, X0 + 3.9, 4.1, 1.7, "1.36", "feedback factor (literature 1.3–1.4)", C.text1, "Feedback factor", 32);
  T(s, "Jacobian eigenvalues: 0.98 s for OH and 12.7 yr for methane, so the system is extremely stiff.",
    { x: X0, y: 5.85, w: 5.6, h: 0.75, fontSize: 14, color: C.text2, objectName: "Eigenvalue note" });
  await figure(s, "03_phase_portrait.png", 6.6, 1.75, 6.03, 4.2, "Phase portraits of the methane-OH system");
  caption(s, "Trajectories drop onto the OH nullcline, then move slowly to one stable node (OH slowed to make this visible).", 6.6, 5.95, 6.0, "Phase caption");

  // ===== 8. Tipping point =====
  s = content("Results", "No tipping point at any realistic emission rate", "Objective 2  ·  Stability");
  await figure(s, "03_equilibrium_threshold.png", X0, 1.7, 7.3, 5.1, "Equilibrium methane against total emissions", "left");
  T(s, [{ text: "E" }, { text: "crit", options: { subscript: true } }, { text: " = βkC" }, { text: "r", options: { subscript: true } }, { text: " / a" }], { x: 8.4, y: 1.75, w: 4.2, h: 0.45, fontSize: 20, italic: true, fontFace: "Cambria", color: C.text2, objectName: "Critical emission equation" });
  stat(s, 8.4, 2.15, 4.2, "1425 Tg/yr", "where equilibrium would vanish if OH were the only sink", C.accent1, "Critical emission");
  stat(s, 8.4, 3.65, 4.2, "≈ 2.5×", "today's total emissions of about 575 Tg/yr", C.text1, "Ratio");
  T(s, bullets(["One stable equilibrium: no bistability, no hysteresis", "Stratosphere, soil and chlorine sinks remove the limit", "Today's emissions held forever: about 1955 ppb"]),
    { x: 8.4, y: 5.1, w: 4.25, h: 1.7, fontSize: 15, color: C.text1, paraSpaceAfter: 6, objectName: "Stability points" });

  // ===== 9. Model comparison =====
  s = content("Results", "Letting OH respond cuts the error to 3 ppb", "Objective 2  ·  Model comparison");
  const labels = ["V1 fixed τ", "V1′ free τ", "V2 + OH feedback", "V3 + NOx, CO", "V4 + temperature"];
  s.addChart(pres.charts.BAR, [
    { name: "Fit RMS, 1984–2025", labels, values: [21.0, 12.6, 32.2, 3.1, 3.0] },
    { name: "Holdout RMS, 2013–25", labels, values: [34.7, 17.6, 62.6, 14.2, 6.7] },
  ], {
    x: X0 - 0.1, y: 1.65, w: 7.9, h: 5.2, barDir: "col", barGrouping: "clustered", barGapWidthPct: 55,
    chartColors: [HEX.navy, HEX.orange],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0", dataLabelFontSize: 11, dataLabelColor: HEX.grey, dataLabelFontFace: "+mn-lt",
    showLegend: true, legendPos: "t", legendFontSize: 12, legendFontFace: "+mn-lt", legendColor: HEX.grey,
    catAxisLabelColor: HEX.grey, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: true,
    valAxisLabelColor: HEX.grey, valAxisLabelFontSize: 11, valAxisLabelFontFace: "+mn-lt",
    valAxisTitle: "RMS error (ppb)", showValAxisTitle: true, valAxisTitleFontSize: 12, valAxisTitleColor: HEX.grey, valAxisTitleFontFace: "+mn-lt",
    valGridLine: { color: HEX.rule, size: 0.5 }, catGridLine: { style: "none" }, objectName: "Model hierarchy chart",
  });
  panel(s, 8.75, 1.8, 3.88, 1.75, "V2 panel");
  T(s, [{ text: "Feedback alone made it worse", options: { bold: true, breakLine: true } },
    { text: "21 → 32 ppb. The feedback amplifies rising emissions, so the model grew even faster through the stall." }],
    { x: 9.05, y: 1.98, w: 3.35, h: 1.45, fontSize: 15, color: C.text1, paraSpaceAfter: 4, objectName: "V2 text" });
  panel(s, 8.75, 3.8, 3.88, 2.95, "V4 panel", C.text1);
  T(s, [{ text: "V4 is the best model", options: { bold: true, color: C.accent3, breakLine: true } },
    { text: "3.0 ppb RMS, lowest AIC, and 6.7 ppb on held-out years.", options: { breakLine: true } },
    { text: "OH sensitivities g_N = 0.33, g_C = 0.19. Swapping EDGAR for CEDS changes the error by under 0.3 ppb." }],
    { x: 9.05, y: 4.0, w: 3.35, h: 2.6, fontSize: 15, color: C.background1, paraSpaceAfter: 8, objectName: "V4 text" });

  // ===== 10. Attribution =====
  s = content("Results", "NOx explains part of the stall and about half the surge", "Objective 2  ·  What caused the events");
  await figure(s, "04_attribution.png", X0, 1.7, 7.9, 3.7, "Contribution of each driver to methane growth", "left");
  [["Stall 2000–06", "Rising NOx raised OH by ~3 % and removed 1.6 ppb/yr. Model 1.8 vs observed 0.4, so natural emissions probably dipped too."],
   ["Restart 2007–13", "NOx peaked around 2006, OH stopped rising, and emissions kept growing."],
   ["Surge 2020–21", "The lockdown NOx drop added 3.4 ppb/yr, lower CO took away 2.0. Model 11.8 vs observed 14.1."]]
    .forEach((e, i) => T(s, [{ text: e[0], options: { bold: true, color: C.accent1, breakLine: true } }, { text: e[1], options: { color: C.text1 } }],
      { x: X0 + i * 2.7, y: 5.5, w: 2.5, h: 1.4, fontSize: 13, paraSpaceAfter: 3, objectName: e[0] + " explanation" }));
  panel(s, 8.9, 1.8, 3.73, 4.95, "Check panel");
  T(s, [{ text: "Independent check", options: { bold: true, fontSize: 18, color: C.text1, breakLine: true } },
    { text: "Stevenson et al. (2022), using full chemistry-model sensitivities for the COVID surge:", options: { fontSize: 14, color: C.text2 } }],
    { x: 9.2, y: 2.0, w: 3.2, h: 1.5, paraSpaceAfter: 6, objectName: "Check intro" });
  s.addTable([
    [{ text: "ppb/yr", options: { bold: true, color: C.text2 } }, { text: "NOx", options: { bold: true, color: C.text2 } }, { text: "CO", options: { bold: true, color: C.text2 } }],
    ["Stevenson", "+4.8", "−1.4"],
    [{ text: "This model", options: { bold: true, color: C.accent1 } }, { text: "+3.4", options: { bold: true, color: C.accent1 } }, { text: "−2.0", options: { bold: true, color: C.accent1 } }],
  ], { x: 9.2, y: 3.6, w: 3.15, colW: [1.35, 0.9, 0.9], rowH: 0.45, fontSize: 14, color: C.text1, fill: { color: C.background1 },
    border: { type: "solid", pt: 0.75, color: HEX.rule }, objectName: "Stevenson comparison" });
  T(s, "Same signs, similar size. About 25 Tg/yr of extra emissions is still needed for the full surge.",
    { x: 9.2, y: 5.15, w: 3.2, h: 1.4, fontSize: 14, color: C.text1, objectName: "Check conclusion" });

  // ===== 11. Pledge =====
  s = content("Results", "The pledge cuts 2050 methane by 330 ppb", "Objective 3  ·  The Global Methane Pledge");
  await figure(s, "07_scenarios.png", X0, 1.7, 7.4, 5.1, "Projected methane under scenarios and the pledge", "left");
  stat(s, 8.5, 1.75, 4.1, "−333 ppb", "in 2050 vs SSP2-4.5 (5–95 %: 310–352)", C.accent1, "Pledge methane");
  stat(s, 8.5, 3.25, 4.1, "−0.055 K", "warming avoided by 2050, direct forcing only", C.text1, "Pledge warming");
  T(s, bullets(["The pledge claims ≥ 0.2 K, mainly because it counts ozone and other indirect effects", "The benefit appears fast but levels off after 2040 unless cuts continue", "SSP2-4.5 check: 2005 ppb in 2050, vs 2020 from MAGICC7"]),
    { x: 8.5, y: 4.75, w: 4.13, h: 2.05, fontSize: 15, color: C.text1, paraSpaceAfter: 6, objectName: "Pledge points" });

  // ===== 12. Optimal abatement =====
  // Yearly GEKKO paths, exported by export_abatement_series.py (same solver as scripts/08).
  const AB = JSON.parse(fs.readFileSync(path.join(HERE, "abatement_series.json"), "utf-8"));
  const pct = (k, n) => AB[k].slice(0, n).map((v) => Math.round(v * 1000) / 10);
  const cutChart = (slide, series, n, name, y = 2.2, h = 4.65) => slide.addChart(pres.charts.LINE,
    series.map(([label, key]) => ({ name: label, labels: AB.years.slice(0, n).map(String), values: pct(key, n) })), {
    x: X0 - 0.1, y, w: 7.7, h, lineDataSymbol: "none", lineSize: 3,
    chartColors: series.map((sr) => sr[2]),
    showLegend: true, legendPos: "t", legendFontSize: 13, legendFontFace: "+mn-lt", legendColor: HEX.grey,
    catAxisLabelFrequency: 5, catAxisLabelColor: HEX.grey, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt",
    valAxisMinVal: 0, valAxisMaxVal: 60, valAxisMajorUnit: 10, valAxisLabelColor: HEX.grey, valAxisLabelFontSize: 12, valAxisLabelFontFace: "+mn-lt",
    valAxisTitle: "Share of human emissions cut (%)", showValAxisTitle: true, valAxisTitleFontSize: 12, valAxisTitleColor: HEX.grey, valAxisTitleFontFace: "+mn-lt",
    valGridLine: { color: HEX.rule, size: 0.5 }, catGridLine: { style: "none" }, objectName: name,
  });
  const word = (o) => ({ fontFace: "Cambria", fontSize: 20, ...o });

  // 12a. Problem A: balance the cost of cutting against climate damage
  s = content("Results", "Balancing cost and damage gives a cut of about 35%", "Objective 3  ·  Optimal abatement");
  panel(s, X0, 1.62, XW, 0.42, "Idea strip");
  T(s, [
    { text: "Cost of cutting", options: word({ bold: true, color: C.text1 }) },
    { text: "   +   ", options: word({ color: C.accent1, bold: true }) },
    { text: "climate damage", options: word({ bold: true, color: C.text1 }) },
    { text: "   =   ", options: word({ color: C.accent1, bold: true }) },
    { text: "total cost.   ", options: word({ bold: true, color: C.text1 }) },
    { text: "GEKKO finds the yearly cut that minimises it.", options: { fontSize: 15, color: C.text2 } },
  ], { x: X0 + 0.25, y: 1.62, w: XW - 0.5, h: 0.42, valign: "middle", objectName: "Idea" });
  cutChart(s, [["Optimal cut, social cost $1600 per tonne", "u_A1600", HEX.orange], ["Global Methane Pledge", "u_gmp", HEX.navy]],
    AB.years.length, "Optimal cut vs pledge chart", 2.2, 4.3);
  stat(s, 8.55, 2.3, 4.1, "≈ 35 %", "optimal cut each year at $1600 per tonne, close to the US EPA estimate", C.accent1, "Optimal cut");
  T(s, bullets([
    "Damage valued at $800 or $3200 per tonne gives 19% or 68%",
    "The pledge asks for 30%, close to this optimum",
    "Cuts fall to zero by 2100, as late cuts have no time to pay off",
  ]), { x: 8.55, y: 4.05, w: 4.08, h: 2.6, fontSize: 15, color: C.text1, paraSpaceAfter: 8, objectName: "Problem A points" });
  caption(s, "Cuts as a share of SSP2-4.5 human emissions. Damage is the social cost of methane, the money value of harm per extra tonne.", X0, 6.62, XW, "Problem A caption");

  // 12b. Problem B: cheapest way to reach the pledge's 2050 level
  s = content("Results", "A target for 2050 alone encourages late cuts", "Objective 3  ·  Optimal abatement");
  panel(s, X0, 1.62, XW, 0.42, "Question strip");
  T(s, [
    { text: "Question:  ", options: word({ bold: true, color: C.accent1 }) },
    { text: "what is the cheapest way to bring methane down to the pledge's 2050 level?", options: word({ color: C.text1 }) },
  ], { x: X0 + 0.25, y: 1.62, w: XW - 0.5, h: 0.42, valign: "middle", objectName: "Question" });
  cutChart(s, [["Cheapest path to the 2050 level", "u_B", HEX.orange], ["Global Methane Pledge", "u_gmp", HEX.navy]],
    51, "Cheapest path vs pledge chart");
  stat(s, 8.55, 2.3, 1.9, "7 %", "cut in 2030", C.text1, "Cut 2030");
  stat(s, 10.6, 2.3, 2.0, "54 %", "cut just before 2050", C.accent1, "Cut 2049");
  panel(s, 8.55, 3.95, 4.08, 2.45, "Why panel");
  T(s, [
    { text: "Why it waits", options: { bold: true, breakLine: true } },
    { text: "Methane lasts about a decade, so early cuts would have mostly worn off by 2050, and later spending is discounted.", options: { breakLine: true } },
    { text: "The pledge costs 1.5× more ($1271 vs $855 bn) but keeps methane lower through the 2030s and 2040s." },
  ], { x: 8.8, y: 4.12, w: 3.6, h: 2.2, fontSize: 14, color: C.text1, paraSpaceAfter: 8, objectName: "Why text" });

  // ===== 13. Limitations =====
  pres.addSection({ title: "Conclusion" });
  s = content("Conclusion", "Limitations and next steps", "Wrapping up");
  const lim = [
    ["One global box, annual means", "No seasonal cycle and no spatial structure in OH."],
    ["The NOx sensitivity is effective", "g_N = 0.33 probably absorbs other trends, so the NOx attribution is indicative."],
    ["Natural emissions held constant", "Wetlands respond to rainfall and El Niño, which is why the model under-predicts the 2020–22 surge."],
    ["Direct forcing only", "Warming leaves out ozone and other indirect effects; the abatement cost curve is illustrative."],
  ];
  lim.forEach((l, i) => {
    const x = X0 + (i % 2) * 6.1, y = 1.85 + Math.floor(i / 2) * 1.55;
    T(s, String(i + 1), { x, y: y - 0.08, w: 0.5, h: 0.6, fontSize: 30, bold: true, fontFace: "Cambria", color: C.accent1, objectName: "Limitation number " + (i + 1) });
    T(s, [{ text: l[0], options: { bold: true, color: C.text1, fontSize: 18, breakLine: true } }, { text: l[1], options: { color: C.text2, fontSize: 15 } }],
      { x: x + 0.6, y, w: 5.1, h: 1.3, paraSpaceAfter: 3, objectName: "Limitation " + (i + 1) });
  });
  panel(s, X0, 5.15, XW, 1.4, "Next step panel", C.text1);
  T(s, [{ text: "Next step   ", options: { bold: true, color: C.accent3 } },
    { text: "a three-box CH₄–CO–OH model, so that CO becomes a variable instead of an emission input.", options: { color: C.background1 } }],
    { x: X0 + 0.4, y: 5.15, w: XW - 0.8, h: 1.4, fontSize: 18, valign: "middle", objectName: "Next step text" });

  // ===== 14. Key findings =====
  s = content("Conclusion", "Key findings", "Summary");
  const kf = [
    ["21 ppb", "A one-box model with a realistic lifetime misses the record and shows no stall."],
    ["12.7 yr", "Perturbation lifetime from the CH₄–OH feedback (factor 1.36). No tipping point at realistic emissions."],
    ["3 ppb", "Error once OH responds to NOx, CO and temperature. The lockdown NOx drop explains about half the COVID surge."],
    ["−0.055 K", "Warming the pledge avoids by 2050. An optimal cut of about 35% is close to its 30%."],
  ];
  kf.forEach((k, i) => {
    const x = X0 + (i % 2) * 6.1, y = 1.75 + Math.floor(i / 2) * 2.1;
    panel(s, x, y, 5.83, 1.9, "Finding panel " + (i + 1));
    T(s, k[0], { x: x + 0.3, y: y + 0.15, w: 5.2, h: 0.75, fontSize: 36, bold: true, fontFace: "Cambria", color: i % 2 ? C.text1 : C.accent1, valign: "middle", objectName: "Finding value " + (i + 1) });
    T(s, k[1], { x: x + 0.3, y: y + 0.95, w: 5.25, h: 0.85, fontSize: 15, color: C.text1, objectName: "Finding text " + (i + 1) });
  });
  T(s, "Thank you. Happy to take questions.", { x: X0, y: 6.1, w: XW, h: 0.5, fontSize: 20, italic: true, fontFace: "Cambria", color: C.text1, valign: "middle", objectName: "Thanks" });

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT, "slides:", n);
})();
