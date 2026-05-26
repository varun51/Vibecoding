# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This folder contains a static landing page for **Varun Garaga AI Engineering Consulting** — built as a vibe coding use case. No build step or server required; open `index.html` directly in a browser.

## Files

| File | Purpose |
|---|---|
| `index.html` | Single-page landing page (all sections) |
| `styles.css` | Custom CSS — dark navy + electric blue, mobile-responsive |
| `script.js` | Async Formspree form submission + inline success message |
| `main.ipynb` | Scratch notebook for vibe coding experiments |

## Activating the Email Signup (Formspree)

1. Create a free account at formspree.io
2. Create a new form → copy your form ID (e.g. `xpzgabcd`)
3. In `index.html`, replace both occurrences of `YOUR_FORM_ID`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Submissions will be emailed to `varun.garaga@cbre.com`

## Page Sections

1. **Nav** — sticky, links to `#cta`
2. **Hero** — headline + value prop + primary email signup form
3. **Services** (`#services`) — 3 cards: AI Product Development, ML Engineering, Strategy & Advisory
4. **Why Varun** (`#why`) — stat callouts (update numbers to reflect actual experience)
5. **How It Works** (`#process`) — Discover → Design → Deliver
6. **CTA** (`#cta`) — second signup form (same Formspree endpoint)
7. **Footer** — email + LinkedIn links

## Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--navy` | `#0f172a` | Page background |
| `--navy-light` | `#1e293b` | Section alternates, cards |
| `--blue` | `#3b82f6` | Accent, buttons, highlights |
| `--gray` | `#94a3b8` | Body / secondary text |

## Customisation Notes

- **Stats** in `#why` (8+, 20+, 5+) are placeholders — update to reflect real numbers
- **LinkedIn URL** in the footer is a placeholder — replace with the actual profile URL
- To add Google Analytics or any tracking, insert the script tag before `</head>` in `index.html`
- `script.js` falls back to a plain `alert()` with the email address if Formspree returns an error
