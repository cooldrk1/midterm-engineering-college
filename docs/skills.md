# Project Skills — Engineering College

This project is a static multi-page college website built with HTML, CSS, Bootstrap and vanilla JavaScript. It includes admissions/registration and contact forms, navigation, filters and other interactive controls, so these three skills directly match its implementation.

## 1. frontend-design

Source: [anthropics/skills — frontend-design](https://skills.sh/anthropics/skills/frontend-design)

Author: Anthropic.

What it does: This skill guides the agent to plan a visual direction before writing code. It covers choosing a project-specific palette, typography and layout, avoiding generic templates, then reviewing the result for responsive behaviour, focus visibility, reduced motion and clear interface text.

When it triggers: When creating or redesigning pages, navigation, responsive layouts, visual styles, typography, and page-level UI.

Scripts: No. The upstream skill directory contains `SKILL.md` and `LICENSE.txt`; no `scripts/` directory was present when checked on 2026-11-30.

Why this project needs it: The site is a public-facing college website and needs a consistent, distinctive visual style across multiple pages and screen sizes.

## 2. forms

Source: [mgifford/accessibility-skills — forms](https://skills.sh/mgifford/accessibility-skills/forms)

Author: Mike Gifford (individual accessibility specialist and maintainer of the accessibility-skills repository).

What it does: This skill gives the agent practical rules for accessible forms: visible labels, clear instructions, accessible validation errors, keyboard operation, and recovery when users make mistakes. It encourages native HTML controls instead of unnecessary custom widgets.

When it triggers: Whenever the agent creates, edits or reviews a form, input, select, checkbox, radio button, textarea or validation flow.

Scripts: No. The upstream skill directory contains `SKILL.md` and `SYNC.md`; no `scripts/` directory was present when checked on 2026-11-30.

Why this project needs it: The admissions/registration and contact pages contain forms. The skill can help make these forms understandable and usable with assistive technologies.

## 3. keyboard

Source: [mgifford/accessibility-skills — keyboard](https://skills.sh/mgifford/accessibility-skills/keyboard)

Author: Mike Gifford (individual accessibility specialist and maintainer of the accessibility-skills repository).

What it does: This skill helps the agent check that interactive parts of a website work without a mouse. It covers logical Tab order, visible focus, keyboard activation, Escape behaviour, dialogs, menus, and avoiding keyboard traps.

When it triggers: When creating or reviewing navigation, links, buttons, menus, dialogs, filters, carousels, or any other interactive component.

Scripts: No. The upstream skill directory contains `SKILL.md` and `SYNC.md`; no `scripts/` directory was present when checked on 2026-11-30.

Why this project needs it: The site has navigation, filters, buttons and form controls. Visitors should be able to use these features with a keyboard alone.

## Installation and review notes

The skills are stored in `.agents/skills/` at the project level so they can be shared with the repository rather than installed globally. The upstream `SKILL.md` files were read before copying. No executable scripts were included in the three selected skill folders.

## Before / after evidence

The screenshots must be captured from the actual project in a browser: first without invoking the skill, then after asking the agent to use `frontend-design`. They are intentionally not fabricated.

![before](img/before.png)

![after](img/after.png)

Add the real screenshots as `docs/img/before.png` and `docs/img/after.png` after capturing them. The screenshot comparison and agent-run verification still need to be completed locally.
