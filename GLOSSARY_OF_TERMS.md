# Glossary of Three-Phase Transformer Terms

Authoritative definitions of electrical engineering, nameplate, and field terminology used throughout `transformers-three-phase`.

---

## A–D

- **Angular Displacement (Phase Shift):** The phase-angle difference between corresponding primary and secondary line-to-neutral (or equivalent line-to-line) voltage phasors. Standard ANSI $\Delta\text{-}Y$ and $Y\text{-}\Delta$ transformers exhibit a $30^\circ$ displacement (high-voltage leads low-voltage by $30^\circ$, i.e., `Dyn1` / `Yd1`).
- **Apparent Power ($S$, kVA):** Total vector power capacity of a transformer, $S = \sqrt{3} \cdot V_L \cdot I_L$. Transformers are rated in kVA (not kW) because thermal limits depend on voltage (core loss) and current (winding $I^2R$ loss) regardless of load power factor.
- **Autotransformer:** A transformer whose primary and secondary share a common continuous winding. Higher efficiency and smaller footprint for small ratio changes, but provides **no galvanic isolation** and does not create a separately derived system under NEC 250.30.
- **BIL (Basic Impulse Insulation Level):** Peak lightning impulse voltage (in kV, standard $1.2 \times 50\,\mu\text{s}$ wave) that transformer insulation can withstand without breakdown.
- **Core Loss (No-Load / Iron Loss, $P_c$):** Constant power dissipated in the laminated silicon-steel magnetic core whenever the primary is energized, composed of **hysteresis loss** and **eddy-current loss**.
- **Copper Loss (Load Loss, $P_{cu}$):** Variable $I^2R$ heating loss in the primary and secondary windings, proportional to the square of load current ($P_{cu} = P_{cu,\text{fl}} \cdot (\text{Load Fraction})^2$).
- **Delta ($\Delta$) Connection:** Three-phase winding configuration where coils are connected end-to-end in a closed triangle. $V_L = V_\phi$ and $I_L = \sqrt{3} \cdot I_\phi$. Provides a closed circulating path for third-harmonic (triplen) magnetizing currents.
- **DETC (De-Energized Tap Changer):** Mechanical tap switch adjusted only while the transformer is completely de-energized and locked out, typically offering taps such as `2 × +2.5%` and `4 × -2.5%` (FCAN/FCBN) on the primary winding.

---

## E–L

- **Efficiency ($\eta$):** Ratio of output real power to input real power:
  $$\eta = \frac{P_{\text{out}}}{P_{\text{out}} + P_c + P_{cu}}$$
  Maximum efficiency occurs at the load fraction where copper loss equals core loss ($P_{cu} = P_c$).
- **FCAN / FCBN:** *Full Capacity Above Normal / Full Capacity Below Normal* — indicates the transformer can deliver full rated kVA on tap settings above or below nominal primary voltage.
- **Full-Load Amperes (FLA / FLC):** Rated line current at nominal voltage and 100% nameplate kVA: $I_{FLA} = \frac{\text{kVA} \times 1000}{\sqrt{3} \cdot V_L}$.
- **High-Leg Delta (Wild Leg / Stinger Leg):** A 3-phase, 4-wire 240/120V Delta bank where one winding is center-tapped and grounded to derive 120V line-to-neutral on two legs (A and C), leaving the opposite corner (Phase B, marked **orange** per NEC 110.15) at $120 \times \sqrt{3} \approx 208\text{V}$ to ground/neutral. **Never connect 120V loads to the high leg.**
- **Inrush Current:** Transient magnetizing current surge (often $8\times\text{–}15\times$ FLA for several cycles) drawn when energizing a transformer near a voltage zero-crossing due to core saturation and residual flux.
- **K-Factor:** UL/IEEE thermal derating metric quantifying a transformer's ability to withstand additional eddy-current heating caused by non-linear harmonic loads (VFDs, rectifiers, IT power supplies). Standard linear load is `K-1`; common harmonic-mitigating ratings are `K-4`, `K-13`, and `K-20`.
- **Line Voltage ($V_L$) & Phase Voltage ($V_\phi$):** $V_L$ is measured between any two ungrounded phase conductors; $V_\phi$ is measured directly across a single winding coil.

---

## M–R

- **Nameplate Impedance ($\%Z$):** Percentage of rated primary voltage required to circulate rated full-load current through the primary winding when the secondary terminals are bolted short-circuited. Governs voltage regulation and limits bolted fault current ($I_{sc} \approx I_{FLA} / Z_{\text{pu}}$).
- **OLTC (On-Load Tap Changer):** Motorized tap-changing mechanism with transition resistors/reactors allowing voltage ratio adjustments under load without interrupting service.
- **Open-Delta ($V\text{-}V$) Bank:** A three-phase bank formed by only **two** single-phase transformers (often when one unit of a $\Delta\text{-}\Delta$ bank fails). Delivers $\frac{1}{\sqrt{3}} \approx 57.7\%$ of the original three-unit $\Delta\text{-}\Delta$ capacity, with each remaining unit limited to $86.6\%$ ($\cos 30^\circ$) of its individual kVA rating due to a $30^\circ$ internal phase shift between coil voltage and line current.
- **Paralleling Conditions:** Requirements to safely operate two three-phase transformers in parallel:
  1. Identical voltage ratios and tap positions.
  2. Compatible vector group / zero relative phase displacement.
  3. Identical phase sequence (`ABC`).
  4. Closely matched per-unit impedance ($\%Z$, typically within $\pm 7.5\%$) and $X/R$ ratios to prevent circulating currents and uneven load sharing.
- **Per-Unit (p.u.) System:** Normalized representation dividing electrical quantities by chosen base values ($S_{\text{base}}, V_{\text{base}}, Z_{\text{base}} = V_{\text{base}}^2 / S_{\text{base}}$), simplifying multi-voltage power system analysis.
- **Polarity (Additive vs. Subtractive):** Instantaneous relative voltage direction between primary (`H1`) and secondary (`X1`) terminals. Subtractive polarity places `H1` and `X1` directly opposite one another; additive places them diagonally opposite.

---

## S–Z

- **Separately Derived System (SDS):** Per NEC Article 100 & 250.30, an electrical source (such as a $\Delta\text{-}Y$ isolation transformer) that has no direct electrical connection—including a solidly connected grounded neutral—to supply conductors originating in another system. Requires its own System Bonding Jumper (SBJ) and Grounding Electrode Conductor (GEC).
- **System Bonding Jumper (SBJ):** Conductor or busbar connecting the grounded neutral terminal (`X0`) to the equipment grounding terminal/enclosure at a separately derived system (NEC 250.30(A)(1)).
- **Temperature Rise Class:** Rated average winding temperature rise above a $40^\circ\text{C}$ ambient (e.g., $80^\circ\text{C}$, $115^\circ\text{C}$, or $150^\circ\text{C}$ rise for $220^\circ\text{C}$ Class H/R dry-type insulation). Lower rise ratings provide higher overload margin and lower losses.
- **Tertiary Winding:** A third winding (typically closed Delta) added to a $Y\text{-}Y$ transformer to provide a low-impedance path for third-harmonic currents and stabilize the neutral point under unbalanced single-phase loads.
- **Triplen Harmonics:** Odd multiples of the third harmonic ($3\text{rd}, 9\text{th}, 15\text{th} = 180\text{ Hz}, 540\text{ Hz}, 900\text{ Hz}$ in 60 Hz systems). Because they are in-phase across all three phases (zero-sequence), they **add algebraically in a Wye neutral conductor** rather than canceling, and circulate harmlessly inside a closed Delta primary winding.
- **TTR (Transformer Turns Ratio) Test:** Commissioning and maintenance test measuring exact no-load voltage ratio across every tap position to verify winding integrity, polarity, and absence of shorted turns (typically within $\pm 0.5\%$ of nameplate ratio per IEEE C57.12.00).
- **Vector Group:** IEC 60076-1 alphanumeric code specifying high-voltage connection (uppercase: `D`, `Y`, `Z`), low-voltage connection (lowercase: `d`, `y`, `z`, plus `n` if neutral is brought out), and clock-hour phase shift (`0–11` in multiples of $30^\circ$). Example: `Dyn11` = Delta HV, Wye LV with neutral, LV leads HV by $30^\circ$.
- **Voltage Regulation ($\%VR$):** Percentage change in secondary terminal voltage from no-load to full-load at a specified power factor:
  $$\%VR = \frac{V_{\text{no-load}} - V_{\text{full-load}}}{V_{\text{full-load}}} \times 100\%$$
- **Wye ($Y$ / Star) Connection:** Three-phase winding configuration where one end of each coil joins at a common neutral point (`X0`). $V_L = \sqrt{3} \cdot V_\phi$ and $I_L = I_\phi$. Enables dual-voltage distribution (e.g., 208Y/120V or 480Y/277V) and solid neutral grounding.
- **Zero-Sequence Impedance ($Z_0$):** Impedance presented to symmetrical in-phase currents (such as line-to-ground faults and triplen harmonics). Strongly dependent on winding topology (Delta blocks external zero-sequence current) and core construction (three-limb vs. five-limb/shell core).
