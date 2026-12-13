# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Final course project for EH-605 Modeling Earth System and Sustainability, IIT Gandhinagar (Prof. R. N. Singh), by Shardul Junagade (23110297).

The title used everywhere is *"Why Is Methane Rising Again? A Methane–OH Box Model of Recent Trends and the Global Methane Pledge"*.

The project fits a hierarchy of box models to the NOAA global methane record for 1984–2025 to explain three changes: the 2000–06 stall, the 2007 restart and the 2020–21 surge. It then runs the best model under future scenarios, including the Global Methane Pledge, and solves an optimal-abatement problem in GEKKO.

GitHub: https://github.com/ShardulJunagade/methane-oh-box-model. The user makes all git commits themselves; do not commit unless asked.

## Commands

The project is a uv project on Python 3.12. There are no tests and no linter.

```
uv run scripts/download_data.py           # fetch + check all data into data/raw/ (~27 MB, gitignored); --force re-downloads
uv run scripts/run_all.py --fresh         # wipe results/ and figures/, run steps 01-09 (~2 min)
uv run scripts/run_all.py 07 08           # run only these steps (they read earlier results/*.json)
uv run scripts/04_fit_compare.py          # or run any single step directly
```

The `run_all.py` docstring says "steps 01-11, 3-4 minutes". That is stale: there are 9 steps.

**Report.** Run from `report/`. On this machine TeX Live is at `/c/texlive/2026/bin/windows`, which may need to be added to PATH.

```
latexmk -pdf report.tex && latexmk -c report.tex
```

**Presentation.** Steps in order:
1. `uv run presentation/export_abatement_series.py` writes `abatement_series.json`, the yearly GEKKO paths used by the slide charts.
2. Run `node presentation/build_deck.js`. It needs the npm packages pptxgenjs, jszip and sharp, with NODE_PATH pointing at them.
3. The script also loads `apply_theme.js` from a hard-coded local skills path, so it only builds on this machine.

LibreOffice is not installed. Visual checks of the deck were done by exporting the slides through PowerPoint COM.

## Architecture

**Pipeline.** Each `scripts/NN_*.py` step:
- writes its numbers to `results/NN_*.json` and its figures to `figures/NN_*.png`;
- reads earlier steps only through `cm.load_json`;
- depends on these files in particular:
  - `04_best_fit.json`: the fitted V4 parameters, used by steps 07, 08 and 09 and by the presentation exporter;
  - `03_oh_feedback.json`: the perturbation lifetime, used by 07 and 08;
  - `06_forcing_warming.json`: the two-layer energy-balance parameters, used by 07 and 09.

If an upstream step changes, rerun everything downstream.

| Step | Content |
|---|---|
| 01 | explore data |
| 02 | one-box model, misfit surface, top-down mass balance, 1750 spin-up |
| 03 | CH₄–OH kinetics: Jacobian, eigenvalues, threshold E_crit, phase portrait |
| 04 | fit hierarchy V1–V4, AIC, holdout, attribution |
| 05 | two-hemisphere model, with methyl chloroform as the exchange-time tracer |
| 06 | forcing formulas, one- and two-layer energy-balance models |
| 07 | SSP scenarios, pledge with Monte Carlo, climate–wetland loop gain |
| 08 | GEKKO optimal abatement (IMODE 6) |
| 09 | India |

**`analysis/` (shared code)**
- `common.py`: all data loaders, physical constants (`BETA`, `A_FEEDBACK`, `E_ARRH`, …) and the plot style.
  - Reading the EDGAR xlsx takes about 40 s, so it is cached as CSV in `data/processed/`. The cache rebuilds automatically and is safe to delete.
- `models.py`: the core model and fitting.
  - The model is one equation with OH in quasi-steady state: `dC/dt = E/β − k·X(C,t)·C − k_o·C`, where X is a saturating, Michaelis–Menten-like function of C, driven by NOx and CO emissions and an Arrhenius temperature factor.
  - `simulate` integrates it with RK4 on monthly steps.
  - `VARIANTS` defines V1, V1′, V2, V3, V4 and V3′ as (free parameters, fixed settings).
  - `fit_variant` does least squares with a prior on the OH lifetime (`K_OH_PRIOR` = 11.2 ± 1.3 yr, `SIGMA_OBS` = 3 ppb).
  - The file also holds the forcing formulas and the one-layer `ebm`.
- `scenarios.py`: SSP driver paths (`scenario`, `temp_path`), the pledge path (`gmp_path`) and the two-layer energy-balance model (`two_layer`).

## Which file is which

| File | Role |
|---|---|
| `report/report.tex` / `.pdf` | **Submitted report.** Main text ends on page 10, with 6 references after it. |
| `report/complete_report.tex` / `.pdf` | Earlier ~15-page version with everything, including India, the two-hemisphere model, spin-up, loop gain and the forcing comparison. Not submitted. Kept as a source for restoring sections. |
| `presentation/methane_presentation.pptx` | **Submitted 10-minute deck**, 15 slides, clean white academic style. |
| `presentation/speaker_notes.md` | First-person speaker script in `## Slide N:` sections. `build_deck.js` reads it into the slide notes. `speaker_script.pdf` is a printable copy. |
| `presentation/understanding_the_project.md` | Study guide that explains every slide from scratch, plus a glossary and likely questions. |
| `RESULTS.md` | Every number from every step, including the parts not in the submitted report. |
| `PLAN.md` | The plan, decisions taken, and the "course coverage check": which concepts were taught, what was kept, what was removed and why. |
| `PROJECT.md` | Original project idea. Partly outdated; dropped items are struck out. |
| `outline/outline.tex` | Submitted project outline with 3 objectives. |
| `data/README.md` | Every dataset: source, licence, quirks. `data/MANIFEST.csv` and `CHECK_REPORT.txt` hold the download checks. |

## What the submitted report and deck contain

Both follow the same structure.

**Objectives.** These are the 3 from the outline:
1. Test the one-box model.
2. Analyse the methane–OH system and explain the growth rate.
3. Evaluate the pledge, including the economically optimal path.

**Headline numbers.** These must stay consistent with `results/*.json`:
- V1 one-box with fixed lifetime: RMS 21 ppb and no stall.
- Adding the feedback (V2) raises the error to 32 ppb.
- V4 has RMS 3.0 ppb and a holdout error of 6.7 ppb.
- Feedback factor 1.36, with a perturbation lifetime of 12.7 yr vs 9.3 yr.
- E_crit = 1425 Tg/yr, and there is no tipping point.
- NOx effect: −1.6 ppb/yr in the stall, +3.4 ppb/yr in the surge, compared with Stevenson et al. 2022.
- Pledge: −333 ppb (310–352) and −0.055 K by 2050.
- GEKKO: about 35 % optimal cut at $1600/t; a single 2050 target delays cuts.

**Deliberately left out of the submission** (still in code, `RESULTS.md` and `complete_report`):
- the two-hemisphere model;
- India;
- the 1750 spin-up;
- the climate–wetland loop gain;
- the forcing-formula comparison and the energy-balance calibration details.

**Removed from the project entirely** because the results were weak (see `PLAN.md`):
- the methyl-chloroform OH inversion;
- the δ¹³C isotope budget;
- fitted wetland Q10;
- a free-γ two-layer energy-balance fit.

Do not reintroduce these.

## Rules for editing the report or slides

- **Limits:** at most 10 pages excluding references, and 5–6 references. After any change, recompile and check that the main text still ends on page 10.
- **No lecture references.** Do not write "L04", "Lecture 11", "course formula" or a course-concept table. Name methods by their scientific names.
- **Human-sounding prose.** The user rejects AI-like framing, such as:
  - "My aim was not X, but Y";
  - "The rule I followed…";
  - slogan headings;
  - "Worse, …", "surprisingly", "which is reassuring";
  - "X, not Y" contrasts.
  Write plain statements of what was done and found.
- **References and links.**
  - The text uses author–year citations, with an unnumbered reference list.
  - Datasets are cited inside the data table (NOAA by DOI).
  - The parameter table's "literature" entries are hyperlinks to the source papers (Prather 2012, Holmes 2013, Geoffroy 2013, JPL Evaluation 19, Saunois 2025).
- **Slide design.** The user disliked dark, teal or green templates and decorative curve cover art. Keep the white style: navy `1F2A44`, orange `D9480F`, Georgia titles, Calibri body.
- **Editing LaTeX from bash.** Heredocs and `sed` mangle backslashes. Use the Edit tool, or write a Python helper to a file and run it.
