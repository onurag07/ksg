---
name: "KSG India — Civic Academy Design System"
description: "An authoritative, modern editorial design system for KSG India (Khan Study Group) combining Oxford Cobalt, Warm Amber, and architectural grid discipline."
---

## Overview

KSG India's redesigned digital presence balances academic authority with modern clarity. Designed for UPSC Civil Services aspirants across India, the system replaces cluttered coaching-portal conventions with an architectural grid, generous breathing room, and sharp editorial hierarchy.

- **Brand Personality:** Disciplined, authoritative, mentor-led, and future-ready.
- **Target Audience:** UPSC CSE aspirants (undergraduates, working professionals, and repeaters) comparing Foundation, Online (KOL), and Personalized Mentorship (PMP) tracks.
- **Design Style:** Architectural Editorial — crisp hairline grid dividers, tonal surface layering, high-contrast serif headlines, and clean tabular data.

## Colors

The palette pairs **Oxford Cobalt** (`#00236F` / `#1E3A8A`) for institutional authority with **Warm Amber** (`#904D00` / `#D97707`) for high-priority calls to action and live batch highlights, anchored on a **Cool Mist** (`#F7F9FC`) canvas.

- **Primary:** Institutional trust, navigation focus, and primary action buttons.
- **Secondary (Amber Accent):** Counseling CTAs, live batch indicators, and key milestones.
- **Surface Hierarchy:** Cool Mist (`#F7F9FC`) base with crisp White (`#FFFFFF`) elevated cards and subtle slate-tinted containers (`#F2F4F7`, `#ECEEF1`).

```yaml
colors:
  accent: "#D97707"
  success: "#15803D"
  warning: "#B45309"
  light:
    primary: "#00236F"
    on-primary: "#FFFFFF"
    primary-container: "#1E3A8A"
    on-primary-container: "#FFFFFF"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE3"
    on-secondary-container: "#4D2600"
    tertiary: "#4B1C00"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F9FC"
    on-background: "#191C1E"
    surface: "#F7F9FC"
    surface-dim: "#D8DADD"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F7"
    surface-container: "#ECEEF1"
    surface-container-high: "#E6E8EB"
    surface-container-highest: "#E0E3E6"
    on-surface: "#191C1E"
    surface-variant: "#E1E1EF"
    on-surface-variant: "#444651"
    outline: "#757682"
    outline-variant: "#C5C5D3"
    inverse-surface: "#2D3133"
    inverse-on-surface: "#EFF1F4"
    inverse-primary: "#B6C4FF"
  dark:
    primary: "#B6C4FF"
    on-primary: "#05297A"
    primary-container: "#1E3A8A"
    on-primary-container: "#DCE1FF"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#904D00"
    on-secondary-container: "#FFEDE3"
    tertiary: "#FFB691"
    on-tertiary: "#552000"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101416"
    on-background: "#E0E3E6"
    surface: "#101416"
    surface-dim: "#101416"
    surface-bright: "#363A3C"
    surface-container-lowest: "#0B0F11"
    surface-container-low: "#191C1E"
    surface-container: "#1D2022"
    surface-container-high: "#272A2D"
    surface-container-highest: "#323538"
    on-surface: "#E0E3E6"
    surface-variant: "#444651"
    on-surface-variant: "#C5C5D3"
    outline: "#8F909D"
    outline-variant: "#444651"
    inverse-surface: "#E0E3E6"
    inverse-on-surface: "#2D3133"
    inverse-primary: "#4059AA"
```

## Typography

A three-role editorial pairing: **Newsreader** for authoritative display and section headlines, **Plus Jakarta Sans** for crisp UI controls and long-form reading, and **JetBrains Mono** for batch codes, dates, phone numbers, and fee figures. Every level above `32px` includes a dedicated `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Newsreader"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The system uses a **12-column Architectural Grid** capped at `1280px` on desktop with `24px` gutters and `4px` base spacing increments. On mobile (`390px`), grids collapse to a single column with `16px` page margins and `32px` section spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Elevation relies on **Low-Contrast Hairline Outlines** (`outline-variant`) and **Tonal Surface Layering** (`surface` → `surface-container-lowest` / `surface-container-low`) rather than heavy drop shadows. Interactive cards may lift subtly on hover via border-color transition to `primary` or `outline`.

## Shapes

Architectural precision: sharp `4px` corners on buttons, inputs, and cards (`DEFAULT: 4px`), with `2px` (`sm`) for badges and `9999px` (`full`) reserved strictly for status dots and avatar frames.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and restrained. Interactive controls respond in `120ms` (`state-change`) while accordions and drawers transition in `220ms` (`surface-enter`). No decorative looping animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, scholarly, encouraging, and transparent. Avoid hyperbolic coaching clichés.
- **Capitalisation:** Title Case for primary navigation and section titles; Sentence case for descriptions, form labels, and course summaries.
- **Action Labels:** Use clear verb-first CTAs (`Book Free Counseling`, `Explore Foundation Course`, `Pay Fees Online`, `Download Syllabus`).
- **Numbers & Dates:** Use `tabular-nums` for all phone numbers (`9654376543`), batch durations (`24 Months`), and fee amounts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
