# Visual Reference Audit — "Editorial Cyber Observatory"

**Date:** 23 June 2026
**Author:** Claude Code (Opus 4.8)
**Scope:** Inspection of `design-reference/fly-reference.css` and the public Fly.io
visual language, used only to extract reusable *principles*. No code, copy, layout,
branding, assets, or font files were imported or copied.

---

## 1. What was inspected

| Source | How | Outcome |
|---|---|---|
| `design-reference/fly-reference.css` | Read structure + token names (file is ~22,600 lines) | Principles only |
| Fly.io public site (general visual language, recalled + reasoned) | Editorial layout principles | Inspiration only |

The reference stylesheet was **not** imported into the app and is excluded from the
build. The CreatorTrust Shield design system is original CSS in
[apps/web/app/globals.css](../apps/web/app/globals.css).

---

## 2. CSS decomposition (what to ignore vs. what is useful)

The stylesheet is a compiled bundle. It was separated into:

| Section | Treatment |
|---|---|
| Tailwind reset / utility output | **Ignored** — generated |
| Vendor: Flatpickr (date picker) | **Ignored** — vendor |
| Vendor: Leaflet (maps) | **Ignored** — vendor |
| Generated icon font / glyph definitions | **Ignored** — generated |
| Documentation-only styles | **Ignored** |
| Custom design tokens (`--btn-*`, `--card-*`, `--active-x/y`, `--fade-*`, `--gradient-angle`) | **Studied as principles** |
| Reusable component patterns (buttons, cards, badges, tooltips, fades) | **Studied as principles** |

### Meaningful tokens observed (principle level only)

- `--btn-inner-shadow`, `--btn-shadow`, `--btn-ring-color` → rounded buttons with an
  inner highlight + soft outer shadow + focus ring.
- `--active-x`, `--active-y` → a **pointer-following spotlight** pattern driven by CSS
  custom properties (no React re-render).
- `--fade-direction`, `--fade-size` → **scroll fade** edges via masks.
- `--gradient-angle`, `--bg-from`, `--bg-to` → angled gradient surfaces.
- `--card-border-color`, `--border-color` → thin semantic borders on cards.
- Monospace technical values (the reference uses Fragment Mono).

---

## 3. Principles extracted (and where applied)

### From the stylesheet
| Principle | Applied in CreatorTrust Shield |
|---|---|
| Rounded buttons with inner highlight + soft shadow | `.btn`, `.btn-primary`, `.btn-critical`, `.btn-ghost` |
| Pointer-following spotlight via CSS variables | `.spotlight` + `<Spotlight>` (sets `--spot-x/--spot-y`) |
| Scroll fade edges (masks) | `.scroll-fade` mask utility |
| Thin luminous borders / semantic card borders | `.glass`, `.glass-lit`, `.sev-card` |
| Angled gradient surfaces | hero gradient, mesh background, stage gradients |
| Technical monospace values | `.font-mono` on hashes & fingerprints |
| Focus states with a ring | global `:focus-visible` outline |

### From Fly.io's editorial language
| Principle | Applied |
|---|---|
| Concise editorial headlines + strong type hierarchy | Overview hero, `StageShell` headings |
| Generous whitespace, narrow supporting copy | `max-w-2xl/3xl` body widths |
| Clear calls to action | One primary action per stage |
| Alternating text + product visuals | Overview: radar + fingerprint record, story rows |
| Technical storytelling | Process logs, fingerprint identifiers, score bars |
| Friendly rounded elements | pill buttons, rounded glass cards |
| Strong mobile stacking | grids collapse to single column; compact stepper |

---

## 4. Fonts

The reference may use **Fricolage Grotesque**, **Mackinac**, and **Fragment Mono**.
None of these font files were copied. CreatorTrust Shield uses freely available
system/UI stacks:

- Headings & body: `ui-sans-serif, system-ui, "Segoe UI", Roboto, …`
- Technical values: `ui-monospace, "SFMono-Regular", "Cascadia Code", …`

---

## 5. Deliberately NOT copied

- The `fly-reference.css` file itself (not imported; excluded from build).
- Fly.io copywriting, headlines, or marketing text.
- Fly.io page structure, section order, or layouts.
- Fly.io branding, logo, illustrations, images, or icon assets.
- Fly.io font files (Fricolage Grotesque / Mackinac / Fragment Mono).
- Any vendor CSS (Flatpickr, Leaflet) or generated utility output.

---

## 6. Visual direction: "Editorial Cyber Observatory"

The resulting direction combines:

- **Editorial clarity** — confident headlines, narrow copy, strong hierarchy.
- **Cyber-neon monitoring** — cyan/purple neon accents on near-black surfaces.
- **Friendly rounded controls** — pill buttons, rounded glass cards.
- **Glass surfaces** — translucent, blurred cards with thin luminous borders.
- **Technical fingerprint artefacts** — monospace hashes, identifiers, score bars.
- **Cinematic threat reveals** — radar threat travel, controlled glitch on the
  critical classification.
- **Strong semantic severity states** — green / amber / violet / red-pink per
  classification and risk.

See [VISUAL effect locations in the final report] and
[apps/web/app/globals.css](../apps/web/app/globals.css) for the implementation.
