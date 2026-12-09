---
title: "Three-Phase Transformers — Interactive Reference & Calculator"
repo: "longdenjay00-sketch/transformers-three-phase"
domain: "Electrical Engineering / Power Distribution"
subdomains:
  - "Three-Phase Power Systems"
  - "Transformer Winding Topologies"
  - "NEC Field Compliance"
  - "Fault & Impedance Analysis"
standards:
  - "NFPA 70 (National Electrical Code)"
  - "IEEE C57.12.00"
  - "IEEE C57.12.01"
  - "IEEE C57.12.90"
  - "IEC 60076-1"
audience:
  - "Electrical Apprentices & Journeymen"
  - "Electrical Engineering Students"
  - "Field Commissioning Technicians"
difficulty_tiers:
  - "Tier 1: Fundamentals (Line/Phase, kVA, Turns Ratio)"
  - "Tier 2: Configurations (Delta/Wye, Open-Delta, High-Leg)"
  - "Tier 3: Protection & Code (NEC 450, 240.21(C), 250.30)"
  - "Tier 4: Diagnostics (Vector Groups, %Z, Harmonics, K-Factor)"
version: "0.1.0"
status: "active-development"
---

# Repository Metadata

This file defines machine-readable and human-readable metadata for indexing the `transformers-three-phase` learning repository across Markdown knowledge bases, Obsidian vaults, and static documentation pipelines.

## Identity & Scope

| Field | Value |
| :--- | :--- |
| **Canonical Name** | `transformers-three-phase` |
| **Primary Purpose** | Interactive three-phase transformer reference, code guide, and calculator specification |
| **Primary Units** | SI & US Electrical Trade Units (V, A, kVA, $\Omega$, $\%Z$, Hz, AWG/kcmil) |
| **Nominal System Frequencies** | 60 Hz (primary, North American NEC focus) with 50 Hz notes for IEC vector groups |
| **Common System Voltages** | 480V $\Delta$ → 208Y/120V, 480V $\Delta$ → 480Y/277V, 4160V → 480Y/277V, 13.8kV → 480Y/277V, 240V $\Delta$ (High-Leg 120/208/240V) |

## Curriculum Matrix

| Track | Core Artifacts | Verification Criterion |
| :--- | :--- | :--- |
| **Foundations** | `README.md`, `GLOSSARY_OF_TERMS.md` | Accurate conversion between $V_L, V_\phi, I_L, I_\phi$ and kVA |
| **Code Compliance** | `NEC_ARTICLES.md`, `SOURCES.md` | Correct OCP sizing under NEC Table 450.3(B) and 250.30 bonding |
| **Visual Mental Models** | `DESIGN.md`, `TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md` | Unambiguous phasor and winding polarity representations |
| **Software Specification** | `ARCHITECTURE.md`, `MILESTONES.md` | Deterministic calculation engine with boundary-checked unit tests |

## Maintenance & Versioning Policy

- Follows **Semantic Versioning** (`MAJOR.MINOR.PATCH`) recorded in `CHANGELOG.md`.
- Every file modification must preserve technical accuracy against cited standards in `SOURCES.md`.
- Git history maintains atomic, single-concern commits with clear subject and body lines.
