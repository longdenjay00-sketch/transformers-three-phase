# Contributing Guidelines

Thank you for helping improve `transformers-three-phase`. Because this repository is used by electricians, apprentices, and engineering students, **technical accuracy, electrical safety, and clean Git history** are non-negotiable.

---

## 1. Git & Commit Discipline

Every contribution must maintain a clean, auditable Git history:

1. **One file / one logical concern per commit:** Stage only the specific file(s) belonging to the current step (`git add <file>`). Never blindly run `git add -A`.
2. **Commit message format:** Use an imperative one-line subject ($\le 72$ chars), a blank line, and a concise one-line body explaining *what* changed and *why*:
   ```text
   Add Open-Delta capacity formula and worked example

   Document the 57.7% bank derating and 86.6% per-unit utilization with a 240V three-phase example.
   ```
3. **No history rewriting on shared branches:** Never `--amend` published commits and never `--force` push `main`.
4. **Zero secrets in Git:** Never commit `.env` files, API tokens, SSH keys, or credentials.

---

## 2. Technical Accuracy Standards

- **Verify every formula:** Check line vs. phase multipliers ($\sqrt{3}$) separately for Delta and Wye windings before opening a pull request.
- **Cite standards explicitly:** Reference exact NFPA 70 (NEC) articles/tables/notes, IEEE C57 sections, or IEC 60076-1 conventions, and update `SOURCES.md` when adding new references.
- **State units & rounding rules:** Always specify whether NEC Table 450.3(B) Note 1 ("next higher standard OCPD") applies—never round up where the Code prohibits it.
- **Use canonical tags:** Pick tags from `TAGS.md` rather than inventing ad-hoc duplicates.

---

## 3. Pull Request Checklist

Before submitting a PR, verify:

- [ ] Changes are split into clean, atomic commits (one file or tightly scoped unit per commit).
- [ ] All LaTeX formulas, Markdown tables, and Mermaid diagrams render cleanly.
- [ ] Worked numerical examples have been independently checked for dimensional consistency.
- [ ] Safety disclaimers are preserved whenever discussing energized work, high-leg deltas, or fault currents.
- [ ] `CHANGELOG.md` is updated under `[Unreleased]` for notable additions or corrections.
