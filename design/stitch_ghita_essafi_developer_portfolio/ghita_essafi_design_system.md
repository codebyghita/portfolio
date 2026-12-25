---
name: "Ghita Essafi — Girly Tech"
description: "Dark, minimalist, feminine-technical portfolio design system for Full Stack Web Developer and AI builder Ghita Essafi."
---

## Overview

**Girly Tech** pairs a deep obsidian dark canvas with crisp engineering typography and deliberate, restrained pink and cherry-red accents. The aesthetic is modern, clean, feminine, and technical at the same time—generous dark space, hairline borders, code-comment section labels, and soft pink hover glows without heavy shadows or visual clutter.

- **Audience:** Engineering leads, founders, and recruiters evaluating Ghita Essafi's full-stack web applications and AI-powered tools.
- **Style:** Minimalist dark-mode engineering portfolio with soft pink details (`#F472B6`, `#FBCFE8`) and high-contrast cherry-red primary actions (`#E11D48`).
- **Rule of restraint:** At most one small sparkle or heart icon near the hero. No decorative clutter, no heavy drop shadows, no unrequested badges.

## Colors

The palette is strictly dark-mode, anchored on a `#0B0B0F` obsidian background and `#15151C` card surfaces with `#2A2A35` 1px hairline borders.

- **Cherry Red (`#E11D48`):** Reserved exclusively for primary action buttons (`Download CV`, `CV`, `Send`, and visitor chat bubbles).
- **Pink Accent (`#F472B6`):** Used for interactive outlines, code-comment section labels, hover borders, and soft 25% opacity hover/portrait glows.
- **Soft Pink (`#FBCFE8`):** Used for subtle tags, mono details, and soft highlights.
- **Neutrals:** `#FFFFFF` primary text, `#A1A1AA` secondary text, `#15151C` card surfaces, `#0B0B0F` page background.

```yaml
colors:
  background: "#0B0B0F"
  on-background: "#FFFFFF"
  surface: "#15151C"
  on-surface: "#FFFFFF"
  surface-elevated: "#1B1B24"
  on-surface-variant: "#A1A1AA"
  outline: "#2A2A35"
  cherry-red: "#E11D48"
  on-cherry-red: "#FFFFFF"
  pink-accent: "#F472B6"
  on-pink-accent: "#0B0B0F"
  soft-pink: "#FBCFE8"
  on-soft-pink: "#0B0B0F"
  status-open: "#34D399"
```

## Typography

**Geist** handles all headings and body copy for clean geometric legibility, while **Geist Mono** handles section comment titles, navigation brand mark, tech chips, and status labels.

```yaml
typography:
  display-lg:
    fontFamily: "Geist"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: "Geist"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.015em
  title-lg:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-mono:
    fontFamily: "Geist Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
```

## Layout & Spacing

Content sits inside a **1120px** max-width container with **160px** horizontal padding on desktop (1440px frame) and **24px** horizontal padding on mobile (390px frame). Sections are separated by **96px** of vertical breathing room on desktop (and **64px** on mobile). All spacing uses multiples of 8px.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 96px
  page-desktop: 160px
  page-mobile: 24px
```

## Elevation & Depth

Flat tonal layering with 1px `#2A2A35` borders (`outline`) separating `#15151C` cards from the `#0B0B0F` background. No heavy drop shadows. Interactive cards and the hero portrait frame use a thin `#F472B6` pink border and a soft `#F472B6` at 25% opacity glow (`0 0 28px rgba(244, 114, 182, 0.25)`) on hover or focus.

## Shapes

Generous, modern rounded corners: **16px** (`lg`) for cards, inputs, and chat windows; **24px** (`xl`) for the featured hero portrait frame; **12px** (`md`) for buttons and chat bubbles; and **9999px** (`full`) for mono chips and status pills.

```yaml
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated—color, border, and soft pink glow transitions settle in 180ms with `ease-out`. Nothing loops or bounces.

```yaml
motion:
  hover-glow:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Direct, calm, technical, and confident.
- **Section Titles:** Every section opens with a lowercase code-comment eyebrow in pink Geist Mono (`// projects`, `// ask_me`, `// skills`, `// contact`), paired with a concise Geist heading.
- **Restraint:** Use only verified project copy; never invent metrics, testimonials, phone numbers, or addresses, and never use the word "junior".

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chat Bubble** → `@components/chat-bubble.html` — `chat-bubble-default`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Navigation Bar** → `@components/navigation-bar.html` — `navigation-bar-default`
- **Section Title** → `@components/section-title.html` — `section-title-default`
