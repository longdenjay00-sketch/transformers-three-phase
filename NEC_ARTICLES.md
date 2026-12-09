# NEC Field Reference for Three-Phase Transformers

A structured study and field reference mapping **NFPA 70 (National Electrical Code)** articles governing three-phase transformer protection, conductor sizing, grounding, and installation.

> **Code Verification Notice:** Always verify section numbering and exact footnotes against the NEC edition legally adopted by your local Authority Having Jurisdiction (AHJ) (e.g., NEC 2020 or NEC 2023).

---

## 1. Article 450 — Transformers and Transformer Vaults

### 450.3 Overcurrent Protection (OCP)

#### Table 450.3(B) — Transformers 1000 Volts, Nominal, or Less

| Protection Method | Primary Protection Maximum | Secondary Protection Maximum |
| :--- | :--- | :--- |
| **Primary Only** ($I_{\text{pri}} \ge 9\text{ A}$) | **125%** of primary FLA (Note 1: next higher standard OCPD per 240.6(A) permitted if 125% does not correspond to a standard rating) | Not required for transformer protection *(conductors still require protection under 240.21(C))* |
| **Primary Only** ($2\text{ A} \le I_{\text{pri}} < 9\text{ A}$) | **167%** of primary FLA *(no rounding up)* | Not required |
| **Primary Only** ($I_{\text{pri}} < 2\text{ A}$) | **300%** of primary FLA *(no rounding up)* | Not required |
| **Primary & Secondary** ($I_{\text{sec}} \ge 9\text{ A}$) | **250%** of primary FLA *(no rounding up)* | **125%** of secondary FLA (Note 1: next higher standard OCPD permitted) |
| **Primary & Secondary** ($I_{\text{sec}} < 9\text{ A}$) | **250%** of primary FLA *(no rounding up)* | **167%** of secondary FLA *(no rounding up)* |

> **Critical Field Distinction:** **NEC 450.3 protects the transformer windings**, *not* the secondary conductors. A primary-only 125% OCPD **does not** protect secondary conductors of a $\Delta\text{-}Y$ or 3-phase, 4-wire transformer (see **240.4(F)** and **240.21(C)**).

#### Table 450.3(A) — Transformers Over 1000 Volts, Nominal

- Protection percentages depend on **transformer impedance ($\%Z$)** (e.g., $\le 6\%$ vs. $> 6\%$ to $\le 10\%$), **location** (any location vs. supervised industrial location), and **device type** (circuit breaker vs. fuse).
- Example (Any Location, $\%Z \le 6\%$): Primary CB max **600%** / Fuse max **300%** when paired with secondary protection (CB max **300%** / Fuse max **250%** for $> 1000\text{V}$ secondary, or **125%** for $\le 1000\text{V}$ secondary).

### Key Installation Sections in Article 450

| Section | Topic | Key Requirement |
| :--- | :--- | :--- |
| **450.9** | Ventilation | Maintain unobstructed airflow; honor nameplate clearance distances to walls/enclosures so cooling openings are never blocked. |
| **450.10** | Grounding | Provide an equipment grounding terminal bar bonded to the transformer enclosure and core when metal enclosures are used. |
| **450.11** | Marking | Permanent nameplate showing kVA, frequency, primary/secondary voltages, $\%Z$ ($\ge 25\text{ kVA}$), connection diagram, and ventilation clearances. |
| **450.13** | Accessibility | Readily accessible to qualified personnel; exceptions allow open installations on walls/columns/structures or dry-type $\le 50\text{ kVA}$ in hollow spaces of fire-resistant buildings. |
| **450.14** | Disconnecting Means | Required either **within sight** of the transformer or in a remote location that is **lockable** (per 110.25) with its location permanently marked on the transformer. |
| **450.21** | Dry-Type Indoors | $> 112.5\text{ kVA}$ requires a fire-resistant room unless rated $\ge 155^\circ\text{C}$ (Class 155) insulation and separated from combustibles by required clearances/barriers. |

---

## 2. Article 240 — Overcurrent Protection of Conductors

### 240.4(F) Transformer Secondary Conductors

- Primary overcurrent devices **only** protect secondary conductors for **2-wire (single-voltage) single-phase** or **3-wire $\Delta\text{-}\Delta$ (single-voltage) three-phase** transformers.
- For **$\Delta\text{-}Y$ (4-wire)** or **High-Leg Delta** transformers, secondary conductors **must** be protected on the secondary side under **240.21(C)**.

### 240.21(C) Transformer Secondary Conductor Tap Rules

| Rule | Max Length | Key Conditions |
| :--- | :--- | :--- |
| **240.21(C)(2)** | **10 ft (3.0 m)** | Ampacity $\ge$ computed load **and** $\ge$ rating of the terminating device/OCPD; enclosed in raceway; does not leave the switchboard/panelboard/enclosure except to the terminating OCPD. |
| **240.21(C)(6)** | **25 ft (7.5 m)** | Ampacity $\ge \frac{1}{3}$ of the primary OCPD rating multiplied by primary-to-secondary voltage ratio; terminates in a **single** circuit breaker or set of fuses that limits load to conductor ampacity; protected from physical damage in a raceway. |
| **240.21(C)(4)** | **Unlimited (Outside)** | Conductors run entirely outside the building/structure, protected from physical damage, and terminate in a single OCPD/disconnect immediately inside or outside at the point of entry. |

---

## 3. Article 250 — Grounding & Bonding (Separately Derived Systems)

### 250.30 Grounding Separately Derived AC Systems

Applies to any isolation transformer (e.g., 480V $\Delta$ → 208Y/120V $Y$) where the secondary neutral (`X0`) has no direct electrical connection to the primary neutral:

1. **System Bonding Jumper (SBJ) — 250.30(A)(1):** Install an unspliced SBJ between the neutral (`X0`) and the equipment grounding bus at **one single point** (either inside the transformer or at the first disconnecting means—**never both**, to avoid parallel neutral return paths). Sized per **Table 250.102(C)(1)** based on the derived phase conductor area.
2. **Supply-Side Bonding Jumper (SSBJ) — 250.30(A)(2):** Required between the transformer enclosure and the first disconnecting means if the SBJ is installed at the disconnect or if nonmetallic raceway is used. Sized per **Table 250.102(C)(1)**.
3. **Grounding Electrode Conductor (GEC) — 250.30(A)(5)–(6):** Connect the grounded conductor (`X0`) at the same point as the SBJ to the nearest available grounding electrode (structural building steel, metal water pipe, or concrete-encased electrode per 250.30(A)(4)). Sized per **Table 250.66**.

---

## 4. Supporting Articles (110, 310, 408)

- **110.9 & 110.10 (Interrupting Rating & Fault Current):** Downstream OCPD AIC ratings must exceed the transformer's available short-circuit current ($I_{sc} \approx I_{FLA} / Z_{\text{pu}}$).
- **110.14(C) (Termination Temperature Ratings):** Size transformer conductors using the $60^\circ\text{C}$ column ($\le 100\text{ A}$) or $75^\circ\text{C}$ column ($> 100\text{ A}$) of **Table 310.16** unless terminals are explicitly listed otherwise.
- **110.15 & 408.3(E) (High-Leg Marking):** On a 4-wire, Delta-connected 240/120V system, the phase with 208V to ground must be durably marked **orange** and placed on the **B-phase** (center bus) in panelboards/switchboards.
- **110.26 (Working Space):** Maintain required depth (Condition 1/2/3: 3 ft to 4 ft for $\le 600\text{V}$), width (min 30 in. or equipment width), and headroom (6.5 ft) for transformers likely to require examination, adjustment, or tap changes while energized or during maintenance.

---

## Quick Worked Example (75 kVA, 480V Δ → 208Y/120V)

1. **Primary FLA:** $I_1 = \dfrac{75{,}000}{\sqrt{3} \times 480} = 90.2\text{ A}$
2. **Secondary FLA:** $I_2 = \dfrac{75{,}000}{\sqrt{3} \times 208} = 208.2\text{ A}$
3. **Primary-Only Max OCPD (Table 450.3(B)):** $90.2 \times 1.25 = 112.8\text{ A} \rightarrow$ next standard size = **125 A** (Note 1).
4. **Primary & Secondary Protection:** Secondary max = $208.2 \times 1.25 = 260.2\text{ A} \rightarrow$ **300 A** (or typical **225 A / 250 A** main panelboard); Primary max = $90.2 \times 2.50 = 225.5\text{ A} \rightarrow$ **225 A** (no rounding up!).
5. **Secondary Conductors (240.21(C)):** Must be protected at or below their ampacity (e.g., 250 kcmil Cu at $75^\circ\text{C}$ = 255 A protected by a 225 A or 250 A secondary main breaker within tap length limits).
6. **Grounding (250.30):** Install SBJ at `X0` (sized per Table 250.102(C)(1) for 250 kcmil Cu → `#2 AWG Cu`) and GEC to building steel / grounding electrode system (Table 250.66 → `#2 AWG Cu`).
