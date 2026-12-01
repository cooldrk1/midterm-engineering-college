# Project Skills — Engineering College

This project is a static multi-page college website built with HTML, CSS, Bootstrap and vanilla JavaScript. It includes registration and contact forms, navigation, filters and other interactive controls, so these three skills directly match its implementation.

| Skill | Status in this project |
| --- | --- |
| `forms` | **Applied.** Both forms were audited and fixed. |
| `keyboard` | **Applied.** All six pages were audited and fixed. |
| `frontend-design` | **Used for audit and planning only.** A redesign plan was produced; the redesign itself has not been implemented yet. |

## Two versions for comparison

The repository publishes both versions so the effect of the skills can be compared directly:

| Path | Version | Live URL (after merging to `main`) |
| --- | --- | --- |
| `comparison/index.html` | Landing page explaining the comparison | https://cooldrk1.github.io/midterm-engineering-college/comparison/ |
| `comparison/without-skills/` | **Version A**: the original site, byte-for-byte identical to the files at commit `3d6d823` | https://cooldrk1.github.io/midterm-engineering-college/comparison/without-skills/ |
| `comparison/with-skills/` | **Version B**: the site after applying `forms` and `keyboard` | https://cooldrk1.github.io/midterm-engineering-college/comparison/with-skills/ |
| repository root | **Version B**, the main website | https://cooldrk1.github.io/midterm-engineering-college/ |

The root and `comparison/with-skills/` contain identical files. Every link and asset path in the site is relative, so each copy works on its own under the GitHub Pages sub-path.

## Where the skills live

Each skill is a folder containing a `SKILL.md` file that starts with YAML frontmatter (`name`, `description`), followed by the instructions.

```
.claude/skills/              ← read by Claude Code
├── frontend-design/  SKILL.md, LICENSE.txt
├── forms/            SKILL.md, SYNC.md
└── keyboard/         SKILL.md, SYNC.md
.agents/skills/              ← identical, agent-neutral copy for other coding agents
└── (same three folders)
```

The two folders are byte-for-byte identical (checked with `diff -r`). In every `SKILL.md`, the frontmatter `name` matches its folder name and a `description` is present. None of the skills contains executable scripts.

## How the skills were discovered and used with Claude Code

1. **Discovery.** Claude Code automatically loads project skills from `.claude/skills/`. The `name` and `description` from each skill's frontmatter appear in the agent's list of available skills. The `description` tells the agent when to use a skill: for example, `forms` says to load it "whenever the project contains forms, inputs, selects…" and `keyboard` "for every project containing interactive UI elements". A skill can also be requested by name (for example `/forms`).
2. **Reading.** Claude Code was asked to list `.claude/skills/` and read each complete `SKILL.md` before changing anything. It then explained what each skill does, when it applies, and how it maps to this site.
3. **Audit.** The site was checked against the rules in the skills, using each skill's severity scale (Critical / Serious / Moderate / Minor) and its "Definition of Done" checklist.
4. **Implementation.** Only the `forms` and `keyboard` findings were fixed (details below). Originals were backed up before editing so every change could be diffed.
5. **Verification.** Every change was tested in headless Chrome (see [Testing](#testing)), followed by a separate read-only audit: JavaScript syntax check, duplicate-logic scan, HTML structure and ID-reference check, CSS completeness, and a diff against the backups.
6. **Design planning.** `frontend-design` was used to produce a redesign plan (palette, typography, layout, animation). Following the skill's process, the plan was checked against its list of generic design patterns and revised before anything was built. The redesign is waiting for approval.

## 1. frontend-design

Source: [anthropics/skills — frontend-design](https://skills.sh/anthropics/skills/frontend-design)

Author: Anthropic.

What it does: Guides the agent to plan a visual direction before writing code. It covers choosing a project-specific palette, typography and layout, and avoiding generic templates. It then reviews the result for responsive behaviour, focus visibility, reduced motion and clear interface text.

When it triggers: When creating or redesigning pages, navigation, responsive layouts, visual styles, typography, and page-level UI.

Scripts: No. The skill directory contains `SKILL.md` and `LICENSE.txt` only.

How it was used here:

- **Audit:** The site already meets the skill's quality floor: responsive layout, skip link, visible focus, and `prefers-reduced-motion` support. However, it relies on several patterns the skill identifies as generic:
  - ALL-CAPS eyebrow labels above every section
  - `01 / 02 / 03` numbering on content that is not a sequence
  - `LEARN • BUILD • INNOVATE`
  - one accent-coloured word in each headline
  - `→` appended to buttons
  - identical rounded cards
  - an `Inter` font that is declared but never loaded
- **Plan (not yet implemented):** A "drafting table under the Ala-Too" concept, with:
  - an engineering-drawing language (ink line work, dimension lines, a title-block footer)
  - the Bishkek mountain skyline drawn as the home-page hero, animated once on load
  - a cool paper / graphite / blueprint-ink palette with an ochre accent taken from the Kyrgyz flag
  - Unbounded and Golos Text typefaces, both with Cyrillic support
  - an accessible gallery built on the native `<dialog>` element

## 2. forms

Source: [mgifford/accessibility-skills — forms](https://skills.sh/mgifford/accessibility-skills/forms)

Author: Mike Gifford (individual accessibility specialist and maintainer of the accessibility-skills repository).

What it does: Gives the agent practical rules for accessible forms, aimed at WCAG 2.2 AA:
- visible labels
- clear instructions
- accessible validation errors
- error summaries
- keyboard operation
- recovery when users make mistakes

It encourages native HTML controls instead of unnecessary custom widgets.

When it triggers: Whenever the agent creates, edits or reviews a form, input, select, checkbox, radio button, textarea or validation flow.

Scripts: No. The directory contains `SKILL.md` and `SYNC.md` (sync metadata for the canonical source).

### What was already good

- Every control has a real `<label for>`.
- `autocomplete` is set on name, email, phone and password fields.
- Study mode uses `<fieldset>`/`<legend>`.
- Status messages use `role="status"`.
- Paste is never blocked.

### Problems found and fixed

| Severity (per skill) | Problem | Fix |
| --- | --- | --- |
| Critical | Error messages were not programmatically linked to their fields | Each error has an id (`fullName-error`, …), added to the field's `aria-describedby` only while the error is shown. Existing hints are preserved (for example `passwordHelp password-error`). `aria-invalid="true"` is set while invalid and removed when corrected. |
| Critical | No error summary on the 10-field registration form | Added an error summary that is shown and focused after a failed submit. Its heading gives the count ("There are 9 problems with this form"), and each link moves focus to its field. The summary updates as errors are fixed. The contact form got the same summary for consistency. |
| Serious | Radio group and terms checkbox errors were never visible (Bootstrap only shows `.invalid-feedback` next to an `.is-invalid` sibling) and were not linked to the controls | Error text is now shown whenever it is non-empty. The study-mode fieldset has `role="radiogroup"`, `aria-invalid` and `aria-describedby`, and each radio is described by the error. The terms checkbox gets `aria-invalid` and `aria-describedby="termsError"`. |
| Moderate | Required-field instructions were missing (registration) or placed after the submit button (contact) | A "Fields marked with an asterisk (*) are required" note now appears before the first field of each form. |
| Moderate | Vague messages such as "Please check this field." | Each field now has a specific, actionable message, for example "Enter an email address in the format name@example.com." |
| Bug (pre-existing) | The phone `pattern` `[+0-9()\-\s]` is an invalid regular expression in current Chrome (which compiles patterns with the `v` flag), so the format check was silently ignored | Changed to `[\d\s\(\)\+\-]{7,20}`, and added a visible hint describing the accepted format. |

### Other behaviour

- Validation runs on submit. After a failed submit, only the fields showing errors are re-checked as the user types, so fields the user hasn't reached are never validated early.
- Valid values are kept after an error.
- The contact form's honeypot still rejects automated submissions (see `keyboard` below for the accessibility fix).

## 3. keyboard

Source: [mgifford/accessibility-skills — keyboard](https://skills.sh/mgifford/accessibility-skills/keyboard)

Author: Mike Gifford (individual accessibility specialist and maintainer of the accessibility-skills repository).

What it does: Checks that every interactive part of a website works without a mouse:
- logical Tab order
- visible focus that isn't hidden behind sticky elements
- correct keys for each type of widget
- Escape behaviour
- dialogs
- skip links
- no keyboard traps

When it triggers: When creating or reviewing navigation, links, buttons, menus, dialogs, filters, carousels, or any other interactive component.

Scripts: No. The directory contains `SKILL.md` and `SYNC.md`.

### What was already good

- Skip link that appears on focus
- Native `<button>` filters with `aria-pressed`
- No positive `tabindex`
- Global `:focus-visible` outline
- Zoom not blocked

### Problems found and fixed

| Severity (per skill) | Problem | Fix |
| --- | --- | --- |
| Serious | The fixed navbar could hide focused elements and the skip-link target (WCAG 2.4.11) | `html { scroll-padding-top: calc(var(--nav-height) + 1.25rem) }`, with `--nav-height` at 76px (70px on mobile). Error-summary links scroll the field's label into view before focusing. |
| Serious | The expanded mobile menu overlays the page, so focus could move behind it | Escape closes the menu and returns focus to the toggle button. The menu also closes automatically when keyboard focus leaves the navbar. |
| Serious | The gold focus outline (`#e9b75b`) had poor contrast on white backgrounds | Two focus colours: navy `#10233f` on light areas, gold on dark areas (navbar, heroes, call-to-action band, footer, skip link). Added a `forced-colors` (Windows high-contrast) fallback. |
| Moderate | The skip-link target could not reliably receive focus | `<main id="main-content" tabindex="-1">` on all six pages. |
| Serious | The date input's built-in calendar button (its fourth Tab stop in Chrome) showed no focus outline | `input[type="date"]:focus-within` was added to the date focus rule, so the outline stays visible on every part of the field. |
| Moderate | The honeypot input was focusable inside an `aria-hidden` container | The container now uses `inert` instead of `aria-hidden`, which removes it from both the Tab order and the accessibility tree. The honeypot still works. |
| Responsive (pre-existing) | 12px horizontal scroll at 375px on the contact and registration pages, caused by the `g-5` gutter | Changed to `g-4 g-lg-5`; desktop spacing is unchanged. |

## Changed files

| File | Change |
| --- | --- |
| `index.html`, `about.html`, `admissions.html`, `student-life.html` | `tabindex="-1"` on `<main>` (the only change in each) |
| `contact.html` | Error summary, required-field note, error ids, honeypot uses `inert`, mobile gutter |
| `registration.html` | Error summary, required-field note, error ids, radio ids and `role="radiogroup"`, phone and date hints, fixed phone `pattern`, mobile gutter |
| `css/style.css` | Navbar scroll padding, two-colour focus (including the date input's `:focus-within`), forced-colours fallback, error-summary, required-note and radio-group error styles |
| `js/script.js` | Shared accessible-validation helper, error summaries, live re-checking, mobile menu Escape/focus-out handling. The filters are unchanged. |

## Testing

Changes were verified with an automated keyboard and form test run in headless Chrome (puppeteer-core). The test script is not part of the repository. It covered:

- **Every page at 1280px, 768px and 375px:**
  - no console errors and no horizontal scrolling
  - full Tab walk: the skip link comes first, every stop is visible, none is inside hidden content, each has a 3px outline, and none is hidden behind the navbar
- **Skip link:** moves focus to `<main>`.
- **Focus colours:** navy on light areas, gold on dark areas.
- **Registration form:**
  - failed submit → summary is focused and lists 9 problems in form order
  - ARIA links are correct
  - errors clear and the count updates as fields are fixed
  - specific messages for email, date and password mismatch
  - values are preserved
  - success clears all error state
- **Phone pattern:** valid and invalid examples behave correctly.
- **Contact form:**
  - summary appears with 4 errors
  - success message on valid submit
  - honeypot cannot receive focus but still blocks bots
- **Mobile menu:** opens with Enter, Escape closes it and restores focus, and it closes when focus leaves.
- **Filters:** work from the keyboard on About and Student Life.

Result: see [Final test results](#final-test-results).

## Final test results

| Test | Scope | Result |
| --- | --- | --- |
| Keyboard and form suite (headless Chrome) | Repository root (Version B) | 1385 passed, 0 failed |
| Keyboard and form suite (headless Chrome) | `comparison/with-skills/` | 1385 passed, 0 failed |
| GitHub Pages path check: site served under `/midterm-engineering-college/`, every relative link and asset crawled, every page loaded at 1280px and 375px | Root, comparison page, both versions (28 URLs, 22 pages) | All links and assets return 200; no JavaScript errors |
| Version A behaviour | `comparison/without-skills/` | Original behaviour intact (original status message, no error summary, filters work). The original 12px sideways scroll at 375px on Contact and Registration is preserved on purpose |
| Comparison page | `comparison/index.html` | Skip link first, visible focus on every stop, no sideways scroll at 375px |

## Known remaining issues

- **Redesign** (`frontend-design`) is planned but not implemented.
- **Screenshots:** the before/after screenshots were intentionally skipped.
