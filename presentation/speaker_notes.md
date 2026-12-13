# Speaker script: Why Is Methane Rising Again?

Target length: about 9-10 minutes. Each section is read by build_deck.js into that slide's speaker notes.

## Slide 1: Why Is Methane Rising Again?

Good morning. I am Shardul Junagade, and my project asks why atmospheric methane is rising again.

I will describe the features of the methane record that motivated the project, present a box model developed in stages to explain them, and use that model to evaluate the Global Methane Pledge.

## Slide 2: Methane matters because it is strong and short-lived

Methane is the second most important greenhouse gas emitted by human activity. It has increased from about 729 ppb before industrialisation to about 1936 ppb in 2025, and its radiative forcing is roughly a quarter of that of carbon dioxide.

Unlike carbon dioxide, methane does not remain in the atmosphere for centuries. It is removed mainly by the hydroxyl radical, OH, which gives it a lifetime of about ten years. A cut in emissions should therefore show up within a few years, which is the basis of the Global Methane Pledge: a 30 percent cut from 2020 levels by 2030.

## Slide 3: The growth rate stalled, restarted and then surged

The upper panel shows the NOAA global mean methane record since 1983, and the lower panel its annual growth rate.

Three changes stand out. Between 2000 and 2006 growth fell almost to zero. In 2007 it increased again. In 2020 and 2021, during the pandemic, it reached the highest values in the record.

Emission inventories show no such pause; EDGAR in fact grows faster during the stall than after it. So either the inventories are missing some sources, or the methane sink, which is OH, has changed over time.

## Slide 4: Three objectives

The project had three objectives.

The first was to test whether a one-box model with a constant lifetime can reproduce the record, and if not, why not.

The second was to build a coupled methane–OH model, study its equilibria, stability, feedback strength and any tipping point, and use it to explain the stall, the restart and the surge.

The third was to estimate how much methane and warming the pledge avoids by 2050, and to compare a 30 percent cut with an economically optimal one.

## Slide 5: I built the model up one process at a time

I started with the simplest model and added one process at a time.

V1 is a single well-mixed box. V2 adds the methane–OH chemistry. V3 allows OH production to depend on NOx and CO emissions. V4 adds the temperature dependence of the reaction rate through the Arrhenius law.

A process was retained only if it improved both the fit and the prediction of years not used in fitting, with models fitted to 1984 to 2012 and tested on 2013 to 2025.

## Slide 6: A one-box model misses the record by 21 ppb

The one-box model is a simple mass balance of emissions and removal.

With a realistic lifetime of about nine years, the model differs from the observations by 21 ppb and does not reproduce the stall. With the lifetime fitted freely, the error decreases, but only with a lifetime of 6.4 years, which is unrealistically short. The error map on the right shows that a shorter lifetime can be traded for larger natural emissions, so the later fits use a literature prior on the lifetime.

Used in reverse, the same equation gives total emissions of 574 teragrams per year for 2010 to 2019, in close agreement with the Global Carbon Project estimate of 575.

## Slide 7: Methane uses up OH, so a pulse lasts 12.7 years

Methane is removed by OH, and the same reaction also consumes OH. Higher methane therefore lowers OH and lengthens the methane lifetime, which is a positive feedback.

Since OH lives about one second, it can be treated as being in steady state, and the methane sink then takes a saturating, Michaelis–Menten form.

The model then gives two lifetimes. The mean lifetime is 9.3 years, while an additional pulse of methane decays over 12.7 years. Their ratio, the feedback factor, is 1.36, within the range reported in the literature. The phase portrait shows that OH adjusts almost instantly, while methane moves slowly to a single stable equilibrium.

## Slide 8: No tipping point at any realistic emission rate

Because of this positive feedback, I checked for a tipping point.

If OH were the only sink, saturation would place an upper limit on removal, and above about 1425 teragrams per year there would be no equilibrium. That is about two and a half times present emissions. Moreover, the other sinks, the stratosphere, soils and chlorine, do not saturate, so equilibrium methane rises steeply with emissions but stays finite.

There is therefore always a single stable equilibrium. At today's emissions, methane would settle at about 1955 ppb.

## Slide 9: Letting OH respond cuts the error to 3 ppb

This chart compares the four versions. Dark bars show the fitting error and orange bars the error on held-out years.

Adding the feedback alone, in V2, increased the error from 21 to 32 ppb, because emissions were rising during the stall and the feedback amplifies that rise.

The fit improved only when OH was allowed to respond to processes outside the methane cycle. With NOx and CO included, the error falls to about 3 ppb. With temperature added, V4 has the lowest AIC and the best held-out prediction, 6.7 ppb, so V4 is used from here on.

## Slide 10: NOx explains part of the stall and about half the surge

To attribute each event, I held one driver at its value from before the event and measured the resulting change in the growth rate.

During the stall, rising NOx emissions raised OH by about 3 percent, which removed 1.6 ppb per year. The restart coincides with the peak in NOx emissions around 2006. During the surge, the lockdown reduction in NOx lowered OH and added 3.4 ppb per year, which is about half of the observed increase.

Stevenson and co-authors, using full chemistry models in 2022, obtained plus 4.8 ppb per year for NOx and minus 1.4 for CO. My results have the same signs and similar magnitudes.

## Slide 11: The pledge cuts 2050 methane by 330 ppb

For the third objective, I ran V4 under the SSP scenarios and the pledge pathway, with a two-layer energy balance model for warming. For SSP2-4.5 it gives about 2005 ppb in 2050, close to the 2020 ppb from the IPCC emulator.

Relative to this baseline, the pledge lowers methane by about 330 ppb and avoids about 0.055 degrees of warming by 2050. The pledge claims 0.2 degrees, mainly because it also counts indirect effects through ozone.

The benefit appears quickly but levels off after 2040, since it lasts only as long as the cuts are maintained.

## Slide 12: Balancing cost and damage gives a cut of about 35%

Finally, is a 30 percent cut the right size? Cutting methane costs money, and not cutting it causes climate damage. Optimal abatement means choosing the cut in each year so that the sum of these two costs is as small as possible. I solved this as an optimal control problem in GEKKO, with the methane model built in, in the same way as the optimal fishery harvest problem.

The damage is valued with the social cost of methane, the money value of the harm from one extra tonne. At 1600 dollars per tonne, close to the US EPA estimate, the best cut is about 35 percent in almost every year, shown by the orange line. The pledge, the navy line, asks for 30 percent, so it is close to this optimum.

## Slide 13: A target for 2050 alone encourages late cuts

The second problem asks for the cheapest way to bring methane down to the pledge's 2050 level. Here the optimiser cuts only 7 percent in 2030 and then rises to 54 percent just before 2050. Because methane lasts about a decade, early cuts would mostly have worn off by 2050, and later spending is discounted. The pledge path costs about one and a half times more, but it keeps methane lower through the 2030s and 2040s. A target for a single year therefore favours late action.

## Slide 14: Limitations and next steps

The model has some limitations. It is a single global box with annual means, so it has no seasonal cycle and no spatial pattern in OH. The NOx attribution should be treated as indicative. Natural emissions are held constant, which is the likely reason the model underestimates the full 2020 surge. The warming estimate also includes only methane's direct forcing.

A natural next step would be a three-box model of methane, CO and OH.

## Slide 15: Key findings

To summarise, a one-box model with a realistic lifetime cannot explain the record. The methane–OH feedback extends the decay time of a pulse to 12.7 years but gives no tipping point. When OH responds to NOx, CO and temperature, the model reproduces the stall, restart and surge to within 3 ppb, and the lockdown reduction in NOx accounts for about half of the 2020 surge. The pledge acts quickly, but its direct effect is modest, about 0.05 degrees by 2050, and a 30 percent cut is close to the economic optimum.

Thank you. I would be happy to take any questions.
