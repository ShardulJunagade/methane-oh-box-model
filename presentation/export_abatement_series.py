"""Exports the yearly GEKKO abatement paths (same solver as scripts/08) for the slide charts."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import warnings

from gekko import GEKKO

warnings.filterwarnings("ignore", category=DeprecationWarning)

from analysis import common as cm
from analysis import models as M
from analysis import scenarios as SC

print("08 optimal abatement (GEKKO)")
bf = cm.load_json("04_best_fit")
p = M.Params(k_oh=bf["k_oh"], e_nat=bf["e_nat"], a=bf["a"], gN=bf["gN"], gC=bf["gC"], q10=bf["q10"],
             arrhenius=bf["arrhenius"])
tau_p = cm.load_json("03_oh_feedback")["lifetimes"]["2025"]["tau_perturbation"]
R, MS, UMAX = 0.02, 4000.0, 0.7
years = np.arange(2025, 2101)
t = years - 2025.0

e_b, drv = SC.scenario("ssp245")
Eb, P = M.yearly_coeffs(p, years, e_b, drv)
Eb = Eb - p.e_nat   # yearly_coeffs adds the natural source; keep anthropogenic baseline only (q10 = 1)
_, jan1 = M.simulate(p, 1984, 2024, M.noaa_jan1(1984), *SC.scenario("ssp245"))
C2025 = float(jan1[-1])
disc = np.exp(-R * t)


def solve(problem, SCm=1600.0, target=None, u_fixed=None):
    """problem 'A' or 'B'; or 'sim' to simulate a given abatement path with the same discretisation."""
    m = GEKKO(remote=False)
    m.time = t
    E = m.Param(value=Eb)
    Pp = m.Param(value=P)
    dsc = m.Param(value=disc)
    if problem == "sim":
        u = m.Param(value=u_fixed)
    else:
        u = m.MV(value=0.0, lb=0, ub=UMAX)   # first point = 2025, no abatement yet
        u.STATUS = 1
    C = m.Var(value=C2025)
    m.Equation(C.dt() == (E * (1 - u) + p.e_nat) / cm.BETA
               - p.k_oh * Pp * C / (p.a * C / M.C_REF + 1 - p.a) - cm.K_OTHER * C)
    cost = m.Intermediate(0.5 * MS * u ** 2 * E * 1e-3)                 # $ billion per year
    if problem == "sim":
        m.options.IMODE = 4
        m.options.NODES = 3
        m.solve(disp=False)
        return np.array(u.value), np.array(C.value), np.array(cost.value)
    if problem == "A":
        D = SCm * cm.BETA * 1e6 * (R + 1 / tau_p) * 1e-9                # $ billion per ppb per year
        m.Minimize(dsc * (cost + D * C))
    else:
        mask = m.Param(value=(years >= 2050).astype(float))
        m.Equation(mask * (C - target) <= 0)
        m.Minimize(dsc * cost)
    m.options.IMODE = 6
    m.options.SOLVER = 3
    m.options.NODES = 3
    m.solve(disp=False)
    return np.array(u.value), np.array(C.value), np.array(cost.value)


def path_cost(u):
    return float((disc * 0.5 * MS * np.asarray(u) ** 2 * Eb * 1e-3).sum())


out = {"settings": {"discount_rate": R, "MAC_slope_usd_per_t": MS, "u_max": UMAX, "tau_pert_yr": tau_p,
                    "baseline": "SSP2-4.5"}}

# GMP path expressed as abatement fraction of the baseline
gmp = SC.gmp_path()
u_gmp = np.r_[0.0, np.clip(1 - gmp.values / Eb[1:], 0, UMAX)]
_, C_gmp, _ = solve("sim", u_fixed=u_gmp)   # same discretisation as the optimiser
s_gmp = pd.Series(C_gmp, index=years)
out["gmp"] = {"u_2030": float(u_gmp[5]), "u_2050": float(u_gmp[25]), "C_2050": float(s_gmp.loc[2050]),
              "pv_cost_usd_bn": path_cost(u_gmp)}

resA = {}
for SCm in (800.0, 1600.0, 3200.0):
    u, C, _ = solve("A", SCm)
    resA[SCm] = (u, C)
    out.setdefault("problem_A", {})[f"SC_{SCm:.0f}"] = {
        "u_2030": float(u[5]), "u_2050": float(u[25]), "u_2090": float(u[65]), "u_2100": float(u[-1]),
        "analytic_u_star": min(SCm / MS, UMAX), "C_2050": float(C[25]), "pv_cost_usd_bn": path_cost(u)}
    print(f"  A  SC-CH4 ${SCm:.0f}/t: u(2030)={u[5]:.2f}, u(2050)={u[25]:.2f}, u(2100)={u[-1]:.2f} "
          f"(analytic {min(SCm / MS, UMAX):.2f}), C2050={C[25]:.0f}")


target = out["gmp"]["C_2050"]
uB, CB, _ = solve("B", target=target)
_, base, _ = solve("sim", u_fixed=np.zeros(len(years)))
import json
ser = {"years": years.tolist(), "u_gmp": u_gmp.tolist(), "C_gmp": s_gmp.values.tolist(),
       "u_A1600": resA[1600.0][0].tolist(), "C_A1600": resA[1600.0][1].tolist(),
       "u_B": uB.tolist(), "C_B": CB.tolist(), "C_base": base.tolist()}
json.dump(ser, open(Path(__file__).resolve().parent / "abatement_series.json", "w"))
print("saved")
