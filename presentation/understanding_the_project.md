# Understanding the methane project from scratch

This guide explains everything in the presentation, starting from zero. It follows the order of the slides, so you can read it once from top to bottom and then use it as a reference while you rehearse. Every number here comes from the submitted report (`report/report.pdf`).

Part 1 covers the science background and part 2 the models and what they showed. Part 3 is about the future and the pledge, part 4 the computer methods and data, and part 5 the limitations. Part 6 is a glossary, and part 7 lists questions you might be asked, with short answers. The very end has the ten things to remember if you are short on time.

---

## Part 1. The science you need first

### 1.1 What methane is

Methane is CH₄: one carbon atom with four hydrogen atoms. It is the main ingredient of natural gas. It is a greenhouse gas, which means it absorbs heat (infrared radiation) that the Earth gives off and so warms the planet.

Where it comes from:
- **Human (anthropogenic) sources:** cattle and other livestock (their digestion makes methane), rice paddies, landfills, leaks from oil, gas and coal production, and wastewater.
- **Natural sources:** mainly wetlands (swamps, marshes), plus termites, wildfires and some geological seeps.

In total about 575 teragrams (Tg) of methane are emitted per year. A teragram is 10¹² grams, which is one million tonnes. So 575 Tg is 575 million tonnes a year.

### 1.2 Units: ppb

Methane in the air is measured in **ppb, parts per billion**. 1936 ppb means that out of every billion molecules of air, 1936 are methane. It is a tiny amount, yet it still matters for climate.

The report converts between mass and concentration with **β = 2.75 Tg per ppb**. Adding 2.75 Tg of methane to the whole atmosphere raises the global concentration by 1 ppb. For CO₂ the equivalent number is 2.12 GtC per ppm. You need β because inventories count emissions in Tg while measurements give ppb.

### 1.3 Key numbers on slide 2

| Number | Meaning |
|---|---|
| 729 ppb | methane before industrialisation (around 1750) |
| 1936 ppb | methane in 2025, about 2.7 times higher |
| 0.57 W/m² | methane's radiative forcing today |
| ~10 years | how long methane stays in the air |

**Radiative forcing** (W/m², watts per square metre) measures how much extra energy a gas traps compared with pre-industrial times. Think of it as how hard the gas is pushing the planet to warm up. CO₂'s forcing is about 2.2 W/m², so methane's 0.57 is roughly a quarter of it. That is why methane is called the second most important greenhouse gas made by people.

### 1.4 OH, the atmosphere's cleaner

**OH is the hydroxyl radical**: one oxygen and one hydrogen, with an unpaired electron. That makes it extremely reactive, so it is often called the "detergent of the atmosphere". Sunlight breaks ozone apart, the products react with water vapour, and OH is formed.

OH reacts with methane:

> CH₄ + OH → CH₃ + H₂O → … eventually CO₂ and water

This one reaction removes about 90% of all methane. The other 10% or so is removed by three smaller sinks:
- breakdown in the stratosphere (the upper atmosphere);
- bacteria in soil that eat methane;
- reaction with chlorine atoms.

The report lumps these three together as **kₒ**, the "other sinks".

Important facts about OH:
- It lives about **one second** before it reacts with something. There is very little of it at any moment.
- Methane is not the only gas it reacts with. **Carbon monoxide (CO)** uses up even more OH than methane does. So more CO means less OH, which means methane is removed more slowly.
- **NOx** (nitrogen oxides, NO + NO₂, mostly from car engines, power plants and industry) does the opposite. NOx helps recycle a related molecule (HO₂) back into OH and helps make ozone, which also produces OH. So more NOx means more OH, which means methane is removed faster.

These two facts are the heart of the project's explanation, so remember them:

> **NOx up → OH up → methane goes down.  CO up → OH down → methane goes up.**

### 1.5 Lifetime

The **lifetime (τ, "tau")** is the average time a methane molecule stays in the air before it is destroyed. If the removal rate is S (in ppb per year) and the amount in the air is C (in ppb), then τ = C / S.

For methane, τ ≈ 9 years. Compare CO₂: part of the CO₂ we emit stays for centuries to thousands of years. That difference is why methane cuts are attractive for policy. If you cut methane emissions, the concentration responds within about a decade.

### 1.6 The Global Methane Pledge

The Global Methane Pledge was launched in 2021 at the COP26 climate conference, and more than 150 countries have joined. They agree to cut human methane emissions **30% below 2020 levels by 2030**. Its own claim is that this avoids at least 0.2 °C of warming by 2050. (India has not signed it, but that is not part of your talk.)

### 1.7 The puzzle (slide 3)

NOAA (the US National Oceanic and Atmospheric Administration) has measured methane at sites around the world since 1983. The **growth rate** is how much methane goes up each year, in ppb per year. It shows three surprises:

1. **The stall, 2000–2006.** Growth almost stopped (about 0.4 ppb/yr).
2. **The restart, 2007.** Growth began again.
3. **The surge, 2020–21.** Growth reached 15–18 ppb/yr, the highest ever recorded. This happened during COVID, when industry and traffic were reduced, which is the opposite of what you would expect.

**Why this is a puzzle:** emission **inventories** (EDGAR, CEDS) show no pause during 2000–06. An inventory is a bottom-up estimate: you count cows, gas wells and landfills and multiply by emission factors. EDGAR actually grows faster during the stall (3.9 Tg/yr each year) than afterwards (2.8). So either the inventories are missing something, or the sink (OH) changed. The project tests the second possibility with models.

---

## Part 2. The models

### 2.1 What a box model is

A **box model** treats the whole atmosphere as one well-mixed container, like a bathtub:
- emissions are the tap pouring water in;
- the sink (OH) is the drain;
- the water level is the methane concentration C.

The basic rule is **mass balance**:

> change in amount = what comes in − what goes out

Written as an equation, this is a differential equation, dC/dt ("the rate of change of C with time").

A box model ignores where methane is (north or south, near the ground or high up). It only tracks the global average. That is a big simplification, but it is enough to answer the global questions this project asks.

### 2.2 The one-box model (V1, slide 6)

> dC/dt = (Eₐ + Eₙ)/β − C/τ

- **Eₐ** = anthropogenic (human) emissions, taken from EDGAR, in Tg/yr
- **Eₙ** = natural emissions, a constant to be fitted
- dividing by β turns Tg into ppb
- **C/τ** = the drain. The more methane there is, the more is removed per year. This is "first-order" removal, the same maths as radioactive decay.

**Steady state** is when the tap and drain balance (dC/dt = 0). Then C = Eτ/β. For E = 575 Tg/yr and τ = 9.1 yr, C ≈ 575 × 9.1 / 2.75 ≈ 1900 ppb, which is close to today's value. That is a nice sanity check.

**What happened when we fitted it:**
- With a realistic fixed lifetime of 9.15 years, the error is **21 ppb** and the model shows **no stall**. It just keeps rising along with EDGAR.
- With the lifetime left free, the error drops to 12.6 ppb. But the best lifetime is **6.4 years** and the natural source is pushed to 500 Tg/yr. Both values are unrealistic.

**The "valley" plot (cost surface, right side of slide 6):** this map shows the error for every pair of (lifetime, natural emissions). The low-error area is a long, narrow valley. A shorter lifetime (more removal) can be balanced by bigger natural emissions (more input), and the fit looks about the same. The data cannot tell these apart. This is called a **parameter trade-off**, and the problem is called **non-identifiability**. The fix was to add a **prior**: the lifetime against OH is known from other studies to be 11.2 ± 1.3 years (Prather et al., 2012), and the fit is told to stay near that value.

**Running the model backwards (top-down estimate):**

> E = β (dC/dt + C/τ)

Here you take the observed concentrations, compute how fast they change, and solve for the emissions that must have caused them, with no inventory at all. This gives **574 Tg/yr** for 2010–19. The Global Carbon Project, a large international team that builds the official methane budget, gets **575**. That close match is a good result to mention.

### 2.3 Adding the methane–OH chemistry (V2, slide 7)

**Mass-action kinetics.** In chemistry, the law of mass action says a reaction's rate is proportional to the product of the reactant amounts. So the CH₄ + OH reaction goes at a rate ∝ [CH₄][OH]. Double either one and the reaction runs twice as fast.

Two coupled equations:
- **Methane:** dC/dt = E/β − k·X·C − kₒ·C
  - k·X·C = removal by OH (X is OH relative to its 2010 level, so X = 1 means 2010 conditions)
  - kₒ·C = removal by the other sinks
- **OH:** dX/dt = (1/τ_X) [P − X(a·C/C_r + 1 − a)]
  - P = OH production
  - the bracket = OH destruction, a share **a = 0.31** by methane and the rest (1 − a) by other gases, mainly CO
  - C_r = 1799 ppb, the 2010 methane level used as reference

**Why this creates a feedback.** Methane uses up OH, so more methane means less OH. Less OH means slower removal, a longer lifetime and even more methane. This is a **positive feedback**, a loop that amplifies a change. The report compares it to the ice–albedo feedback (less ice → darker surface → more warming → less ice).

**The quasi-steady-state trick.** OH lives about 1 second, but methane changes over years. OH is so fast that it is always at its balance point for whatever methane is at that moment. So you can set dX/dt = 0, solve for X and substitute it into the methane equation. Two equations become one:

> S(C) = k·C / (a·C/C_r + 1 − a) + kₒ·C

This is the total sink. The first term has the same shape as **Michaelis–Menten** (Monod) kinetics from biology, rate = V·S/(K + S). At small C it grows almost linearly, but at large C it flattens out (**saturates**). The reason is that the more methane there is, the more OH it has used up, so each extra molecule is removed less efficiently.

**Two kinds of lifetime.** This is a subtle point, so take your time with it:
- **Global (mean) lifetime** τ = C/S(C) = **9.3 years**. This is the average time a molecule survives.
- **Perturbation lifetime** τₚ = 1/S′(C) = **12.7 years**. This is how fast an *extra* pulse of methane disappears. S′ is the slope (derivative) of the sink curve. Because the sink saturates, the slope is smaller than the average, so the extra methane is removed more slowly.
- **Feedback factor** f = τₚ/τ = 12.7/9.3 = **1.36**. The literature range is 1.3–1.4, so this checks out.

What this means in practice: if you add 100 Tg of methane today, it decays with a time scale of 12.7 years, not 9. Cutting emissions also takes longer to pay off than the simple lifetime suggests.

**Stability and eigenvalues.** To check whether an equilibrium is stable, you look at small nudges around it (linear stability analysis). For a two-variable system you compute the **Jacobian matrix** (all partial derivatives of the right-hand sides) and its **eigenvalues**. If all eigenvalues are negative, nudges die out and the point is stable. Here:
- one eigenvalue is −3.2 × 10⁷ per year, which is a time scale of about 1 second (OH);
- the other is −0.079 per year, which is a time scale of 12.7 years (methane).

Both are negative, so the point is stable. The huge gap between them (seconds versus years) is called **stiffness**.

**Phase portrait (right of slide 7).** This plot has methane on one axis and OH on the other. The arrows show which way the system moves from any starting point.
- **Nullcline:** the curve where one variable stops changing. On the OH nullcline, dX/dt = 0.
- Trajectories fall almost straight onto the OH nullcline (the fast OH step), then creep slowly along it to the single stable point (the slow methane step). This is called **fast–slow dynamics**. In the figure, OH was artificially slowed down so you can actually see the fast step.

### 2.4 Is there a tipping point? (slide 8)

A **tipping point** is a threshold where a system suddenly jumps to a very different state, or where no equilibrium exists any more. A positive feedback is the usual ingredient, so it is a fair question to ask.

- If OH were the **only** sink, saturation would cap the removal rate. Above **E_crit = β·k·C_r / a ≈ 1425 Tg/yr**, emissions would always beat removal and methane would grow without limit, with no equilibrium. (The cap drops to 1140 Tg/yr if OH production fell by 20%.)
- 1425 is about **2.5 times** today's 575 Tg/yr, so we are far from it.
- More importantly, the **other sinks** (stratosphere, soil, chlorine) do not saturate. They keep growing with C, so total removal can always catch up. The curve of equilibrium methane against emissions gets steep but never blows up.
- Since S(C) always increases, there is **exactly one stable equilibrium** for any emission rate. There is no **bistability** (two possible stable states) and no **hysteresis** (where going back does not retrace the path). Compare the snowball-Earth energy-balance model, which does have two stable states.
- Holding today's emissions forever would take methane to about **1955 ppb**, only slightly above today.

### 2.5 The model ladder (V1 to V4, slides 5 and 9)

The method was to start simple and add one process at a time, keeping it only if it helped.

| Version | What's added | Error (RMS) | Error on unseen years |
|---|---|---|---|
| V1 | one box, fixed lifetime | 21.0 ppb | 34.7 ppb |
| V2 | + methane–OH feedback | 32.2 ppb | 62.6 ppb |
| V3 | + OH depends on NOx and CO emissions | 3.1 ppb | 14.2 ppb |
| **V4** | + temperature (Arrhenius) | **3.0 ppb** | **6.7 ppb** |

**V2 got worse.** Emissions were rising during the stall, and the feedback amplifies whatever emissions do. So the model rose even faster when it should have flattened. This is an honest negative result, and it tells you the stall came from something outside the methane cycle.

**V3: OH production depends on NOx and CO**

> P = (E_NOx / E_NOx,ref)^g_N × (E_CO / E_CO,ref)^(−g_C)

- g_N = 0.33 means 10% more NOx gives about 3% more OH production.
- The minus sign on g_C means more CO gives less OH.
- These exponents were fitted to the data. The report says g_N is probably larger than a full chemistry model would give, so it may be absorbing other trends that happened at the same time as NOx changes.

**V4: temperature, through the Arrhenius law**

Chemical reactions go faster when it is warmer. The Arrhenius law is k ∝ exp(−Eₐ/RT), where Eₐ/R = 1775 K is the activation temperature for CH₄ + OH. For a small warming ΔT around T = 272 K (the typical temperature where the reaction happens), this becomes k ∝ exp(1775·ΔT/T²). As the world warms, OH removes methane a little faster.

### 2.6 How "best model" was decided

- **Fitting.** Find the parameters that make the model curve closest to the NOAA data. The quantity minimised is the sum of squared errors, each divided by σ = 3 ppb, plus the prior penalty for k. This is **least squares**.
- **RMS error (root mean square).** Square each year's error, average them, then take the square root. It is a typical error size in ppb.
- **AIC (Akaike information criterion)** = n·ln(RSS/n) + 2p. It rewards a good fit (small RSS, the residual sum of squares) and punishes extra parameters p. Lower is better. It stops you from "winning" just by adding knobs. V4 has the lowest AIC (100.1).
- **Holdout test.** Fit only on 1984–2012, then predict 2013–2025 without peeking. This checks whether the model actually predicts or just memorises. V4 does best (6.7 ppb).
- **Standard errors** (the ± values) come from the Jacobian of the residuals at the best fit. They show how tightly the data pin down each parameter.

### 2.7 Attribution: what caused each event (slide 10)

The method is "what if" runs. Take the best model, freeze one driver (human emissions, NOx, CO or temperature) at its value from just before the event, re-run it, and see how much the growth rate changes. That difference is the driver's contribution.

- **Stall (2000–06).** Rising inventory emissions alone would add about 2.9 ppb/yr. But NOx was rising, so OH was about 3% higher than in the late 1990s, and that removed **1.6 ppb/yr**. The model gives 1.8 ppb/yr against the observed 0.4, so it still runs a bit high. Natural or uncounted emissions probably also dipped (the top-down mass balance showed a drop of about 20 Tg/yr).
- **Restart (2007).** NOx emissions peaked around 2006, so OH stopped rising while emissions kept growing.
- **Surge (2020–21).** COVID lockdowns cut NOx (less traffic and industry), so OH fell and methane rose: **+3.4 ppb/yr**. CO also fell, which raised OH: −2.0 ppb/yr. The model reaches 11.8 ppb/yr against the observed 14.1. The gap fits about 25 Tg/yr of extra emissions, probably wetlands (2020–22 had La Niña years, which are wet in the tropics).

**Comparison with a real study.** Stevenson et al. (2022) used full 3-D chemistry models and found +4.8 ppb/yr from the NOx cut and −1.4 ppb/yr from the CO cut, enough to explain over half of the 2020 increase. This project gets the same signs and similar sizes (+3.4 and −2.0) from a simple box model, which is a strong check.

---

## Part 3. The future and the pledge (slides 11–13)

### 3.1 SSP scenarios

**SSPs (Shared Socioeconomic Pathways)** are the standard future storylines used by the IPCC (the UN's climate science panel). The name has two parts:
- the first number is the storyline: 1 = sustainable, 2 = middle of the road, 5 = fossil-fuelled growth;
- the second number is the forcing reached by 2100, in W/m².

The three used here:
- **SSP1-1.9:** very strong climate action.
- **SSP2-4.5:** middle of the road, used as the **baseline** for comparison.
- **SSP5-8.5:** high emissions.

The model was driven with each scenario's methane, NOx and CO emissions. As a check, its SSP2-4.5 run gives 2005 ppb in 2050, close to **MAGICC7** (2020 ppb). MAGICC7 is the simple climate emulator the IPCC itself uses.

### 3.2 From methane to temperature: the energy-balance model

First, methane's forcing is computed with the IPCC AR6 formula, which converts ppb to W/m². Then a **two-layer energy-balance model (EBM)**, a box model for heat:

> C_u dT/dt = F − λT − γ(T − T_d)  (upper layer: atmosphere plus upper ocean)
> C_d dT_d/dt = γ(T − T_d)      (deep ocean)

- F = forcing pushing warming
- λT = extra heat radiated to space as the planet warms (λ = 1.25 W/m²/K, the climate feedback parameter)
- γ(T − T_d) = heat leaking into the deep ocean
- C_u and C_d = heat capacities (how much energy it takes to warm each layer)

C_u and λ were fitted to the observed temperature record (HadCRUT5) using the total forcing since 1750. γ and C_d came from the literature.

### 3.3 Pledge results

- The pledge lowers methane in 2050 by **333 ppb** compared with SSP2-4.5 (Monte Carlo range 310–352).
- It avoids **0.055 K** of warming by 2050 (range 0.047–0.065). A change of 1 K equals a change of 1 °C, so this is about 0.05 °C.
- The pledge itself claims **0.2 °C**. The difference is mainly that the pledge counts **indirect effects**: methane helps make ozone (another greenhouse gas) and stratospheric water vapour. This model includes only methane's **direct** forcing.
- The benefit comes quickly, because of the short lifetime, but the curve flattens after 2040. It only lasts as long as the cuts are kept up.
- **Monte Carlo** = running the model 200 times, each time drawing the uncertain parameters at random from their ranges, to get an uncertainty band.

The other futures, for context:
- If emissions were frozen at 2025 levels, methane would be 2061 ppb in 2050.
- If all human emissions stopped, methane would fall to 910 ppb by 2050 and about 835 ppb by 2100.

### 3.4 Optimal abatement with GEKKO (slides 12 and 13)

**Abatement** means cutting emissions. The question is whether 30% is the right amount.

**Optimal control** is choosing a control u(t) over time to minimise a total cost, subject to the model equations. Here, u = the fraction of baseline human emissions removed each year, between 0 and 70%. It is the same kind of problem as the **optimal fishery harvest**: how much to catch each year to get the most value over time.

The ingredients:
- **Abatement cost** = ½·m·u²·E_b per year, with m = $4000 per tonne. Squaring u means the first cuts are cheap and each further cut gets more expensive (rising marginal cost).
- **Climate damage** = D × C, where D is set so that one extra tonne emitted today costs the **social cost of methane (SC)**: the money value of all future damage from one tonne of methane. Values tried: $800, $1600 and $3200 per tonne. The US EPA's central 2023 estimate is about $1600.
- **Discounting** at r = 2% per year. Money in the future counts for less than money today, so future costs are multiplied by e^(−rt).

**Problem A (cost–benefit).** Minimise abatement cost plus damage.
- The optimum is roughly constant over time, at the point where marginal cost equals marginal damage. A hand estimate is u* ≈ SC/m.
- At $1600 per tonne, the optimum is about **35%**, close to the pledge's 30%.
- At $800 and $3200 the cuts are 19% and 68% (hand estimates 20% and 70%).
- Near 2100 the abatement drops to zero, because cuts made at the very end have no time to pay off. This is the same "end effect" seen in fishery problems.

**Problem B (target).** Find the cheapest way to reach the pledge's 2050 methane level.
- The optimiser waits: only 7% abatement in 2030, then a spike of 54% just before 2050.
- The reason is that early cuts would mostly decay by 2050, and later money is discounted.
- The pledge path costs 1.5 times more ($1271 billion against $855 billion) but keeps methane lower throughout the 2030s and 40s.
- The lesson is that a target for a single year rewards last-minute action. A cumulative target, or the cost–benefit approach, gives steadier cuts.

**GEKKO** is a Python library for optimisation and dynamic systems. "IMODE 6" is its dynamic-optimisation mode, and **IPOPT** is the solver it uses underneath (an interior-point method for large nonlinear problems).

---

## Part 4. The computer methods, briefly

| Method | What it does | Why it was needed |
|---|---|---|
| **Runge–Kutta (RK4)** | Steps a differential equation forward in time, using four slope estimates per step, which makes it accurate. Monthly steps were used. | To solve the box models. It was checked against the exact (analytic) solution and the error was 0.08 ppb. |
| **Analytic solution** | For exponentially growing emissions, the one-box equation can be solved exactly on paper. | Used only to verify the numerical solver. |
| **Radau (implicit solver)** | A solver built for **stiff** systems, where processes run on wildly different time scales (OH in seconds, methane in years). | A normal solver would need second-sized steps for 40 years. Radau handles it efficiently. |
| **SciPy `least_squares`** | Finds the parameters that minimise squared errors. | All model fitting. |
| **Centred differences** | Growth rate ≈ (C next year − C last year)/2. | To get dC/dt from annual data. |
| **Monte Carlo** | Many random runs to measure uncertainty. | Pledge uncertainty range. |
| **GEKKO + IPOPT** | Dynamic optimisation. | Optimal abatement. |

Everything was written in Python, and the whole analysis reruns with one command (`uv run scripts/run_all.py`).

### Data sources (slide 5)

| Dataset | What it is |
|---|---|
| **NOAA GML** | Measured global mean methane, 1983–2025. This is the target every model tries to match. |
| **EDGAR** (EU Joint Research Centre) | Inventory of human methane emissions by country and sector. |
| **CEDS** | Another emissions inventory, used as a second opinion and for NOx and CO emissions. |
| **Global Carbon Project** (Saunois et al., 2025) | The global methane budget, an independent check of total emissions. |
| **Indicators of Global Climate Change** | Total radiative forcing since 1750, used for the EBM. |
| **HadCRUT5** | Observed global temperature since 1850, used to calibrate the EBM. |
| **RCMIP** | The SSP scenario emissions and concentrations. |

Note that the two inventories disagree: for 2024, EDGAR gives 333 Tg/yr of human methane and CEDS gives 368. Swapping one for the other changed the model error by less than 0.3 ppb.

---

## Part 5. Limitations (slide 14), explained

1. **One global box, annual means.** There are no seasons, and nothing about where OH is high or low (OH is much higher in the sunny, humid tropics).
2. **The NOx sensitivity is probably too large.** It likely absorbs other trends that moved together with NOx, so treat the NOx attribution as indicative, not exact.
3. **Natural emissions are held constant.** Real wetlands respond to rain and El Niño/La Niña. That is why the model under-predicts the 2020–22 surge.
4. **Warming includes only direct forcing.** Ozone and water-vapour effects are left out, which is why 0.055 K is smaller than the pledge's 0.2 °C. The abatement cost curve is also illustrative, so the shapes of the optimal paths matter more than the dollar values.

**Next step:** a three-box CH₄–CO–OH model, where CO is calculated as a variable instead of being an input.

---

## Part 6. Glossary

| Term | Plain meaning |
|---|---|
| Anthropogenic | caused by humans |
| Arrhenius law | reactions speed up exponentially with temperature |
| AIC | score for comparing models that punishes extra parameters; lower is better |
| Bistability | two different stable states for the same conditions |
| Box model | treats a whole system as one or a few well-mixed containers |
| E_crit | emission rate above which no equilibrium would exist (OH-only case) |
| Eigenvalue | number telling how fast a nudge grows or decays; negative means it decays |
| Equilibrium / steady state | sources equal sinks, so the concentration stops changing |
| Feedback factor | perturbation lifetime ÷ mean lifetime (1.36 here) |
| Forcing (radiative) | extra energy trapped, in W/m² |
| Holdout test | fit on early years, predict later years you didn't use |
| Hysteresis | the system doesn't come back the same way when you reverse the cause |
| Inventory | bottom-up count of emissions from activity data |
| Jacobian | matrix of partial derivatives; its eigenvalues give stability |
| Mass action | reaction rate ∝ product of reactant amounts |
| Michaelis–Menten | rate that rises then saturates: V·S/(K+S) |
| Monte Carlo | many random model runs to estimate uncertainty |
| Nullcline | curve where one variable's rate of change is zero |
| NOx / CO | nitrogen oxides (make OH) / carbon monoxide (uses up OH) |
| OH | hydroxyl radical, the main methane remover |
| Perturbation lifetime | how fast an extra pulse decays (12.7 yr) |
| Phase portrait | plot of how a 2-variable system moves from any starting point |
| ppb | parts per billion |
| Prior | outside knowledge added to a fit to keep a parameter realistic |
| RMS error | typical size of the model's error |
| Sink | a process that removes a gas |
| Social cost of methane | money value of damage from emitting one more tonne |
| SSP | standard IPCC future scenarios |
| Stiff system | processes on very different time scales |
| Tg | teragram = 10¹² g = 1 million tonnes |
| Tipping point | threshold beyond which the system jumps or runs away |
| Top-down estimate | emissions worked out from measured concentrations |

---

## Part 7. Questions you might be asked

**Why use a box model and not a full climate or chemistry model?**
The question is global (why did the global growth rate change?), so a global box is enough to test which processes matter. It is also fast, transparent and can be analysed on paper. And it agrees with full chemistry models on the COVID result.

**Why did V2 make the fit worse? Doesn't that mean the feedback is wrong?**
The feedback is real and its strength (1.36) matches the literature. It just cannot produce a stall by itself, because it amplifies whatever emissions do, and emissions were rising. The stall needs OH to change for reasons outside the methane cycle.

**Isn't V4 better just because it has more parameters?**
That is why AIC and the holdout test were used. V4 has the lowest AIC, which already penalises parameters, and it predicts the unseen 2013–25 years best (6.7 ppb).

**What is the difference between 9.3 and 12.7 years?**
9.3 years is the average lifetime of a methane molecule. 12.7 years is how fast an extra amount disappears. It is longer because extra methane uses up OH, which slows its own removal.

**Is there a methane tipping point?**
Not at realistic emissions. Even with OH alone, you would need about 2.5 times today's emissions, and the other sinks remove the limit entirely. There is always one stable equilibrium.

**Why did methane rise during COVID when emissions fell?**
Lockdowns cut NOx from traffic and industry. Less NOx means less OH, so methane was removed more slowly. In the model this adds 3.4 ppb/yr, about half the surge. Lower CO partly cancelled it (−2.0). The rest is probably extra wetland emissions in wet La Niña years.

**Why is your warming number (0.055 K) so much smaller than the pledge's 0.2 °C?**
The model includes only methane's direct forcing. The pledge's figure also counts indirect effects through ozone and stratospheric water vapour, and it may assume broader cuts.

**Is the pledge worth it, then?**
Yes, it acts fast, and the cost–benefit optimum at a $1600 social cost is about 35%, close to 30%. But the benefit only lasts while the cuts last, and a single-year target encourages delay.

**On the abatement slides, why does the pledge line slope down after 2030?**
The chart shows each cut as a share of the SSP2-4.5 baseline. The pledge keeps emissions at 70% of the 2020 level, but the baseline itself falls after about 2040. The gap between the two, and so the pledge's cut as a share of the baseline, gets smaller over time even though the pledge is unchanged.

**What is GEKKO doing?**
It solves an optimal-control problem. It picks how much to cut each year so that total discounted cost (abatement plus climate damage) is lowest, with the methane model built in as a constraint.

**Where does the 574 vs 575 Tg/yr comparison come from?**
Running the one-box model backwards from observed concentrations gives total emissions of 574 Tg/yr for 2010–19. The Global Carbon Project's independent budget gives 575.

**Why do you need a prior on the lifetime?**
Because a shorter lifetime and larger natural emissions fit the data equally well (the long valley in the error plot). The data alone cannot separate them, so the literature value 11.2 ± 1.3 years (lifetime against OH) anchors it.

**What would you do next?**
Build a three-box CH₄–CO–OH model so that CO is computed instead of being an input, and let wetland emissions vary with climate.

---

## If you only remember ten things

1. Methane is the second biggest human greenhouse gas: 729 → 1936 ppb, 0.57 W/m².
2. OH removes about 90% of it. NOx makes OH, while CO and methane use it up.
3. The puzzle: a stall in 2000–06, a restart in 2007 and a record surge in 2020–21, while inventories kept rising steadily.
4. The one-box model fails: 21 ppb error and no stall. It only fits with an unrealistic 6.4-year lifetime.
5. Run backwards, it gives 574 Tg/yr of emissions, against the GCP's 575.
6. The methane–OH feedback gives a 12.7-year perturbation lifetime against a 9.3-year mean (factor 1.36).
7. There is no tipping point: 1425 Tg/yr would be needed even with OH alone, and the other sinks remove that limit.
8. With OH driven by NOx, CO and temperature, V4 fits to 3 ppb (6.7 ppb on unseen years).
9. The COVID NOx drop explains about half the surge (+3.4 ppb/yr), consistent with Stevenson et al. 2022.
10. The pledge gives −333 ppb and −0.055 K by 2050 (direct forcing only), and the economic optimum of about 35% is close to the pledge's 30%.
