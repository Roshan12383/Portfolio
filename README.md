# Roshan Kumar — Developer Portfolio

Personal portfolio built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- Sticky glassmorphic navbar with active section tracking and **`Ctrl+K` / `⌘K` Command Palette**
- Interactive Hero code preview (`cortexAgent.ts` & `roshan.config.json`) + working PDF resume download ([`public/resume.pdf`](public/resume.pdf))
- Category-filtered Skills & Projects (**CortexAI**, **Prepsage**, **CareerNest**, **SkillForge**) with system architecture pipelines and case-study modal
- Engineering Journey timeline, Education & Certifications, Why Work With Me cards, and validated Contact form

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Pre-Deploy Checklist (`TODO`s)

1. **Project Links:** Update `liveUrl` and exact `githubUrl` in `src/data/projects.js`.
2. **Project Screenshots:** Replace the `BrowserMockup` placeholder inside `src/components/Projects.jsx` with optimized screenshots when ready.
3. **Contact Form Endpoint:** Set `FORMSPREE_ENDPOINT` in `src/components/Contact.jsx` (currently falls back to `mailto:`).
