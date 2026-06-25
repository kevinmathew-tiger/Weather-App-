# Weather Intelligence App (Level 2 Cloudflare Deployment)

Stack AI Foundation Assignment - Weather Intelligence App featuring real-time city weather searches, 7-day meteorological forecast trends, smart recommendations, and interactive Recharts data visualization.

---

## 📖 Table of Contents
1. [Overview & Assignment Intent](#-overview--assignment-intent)
2. [Local Build & Development Procedures](#-local-build--development-procedures)
3. [Connecting Google AI Studio directly to GitHub](#-connecting-google-ai-studio-directly-to-github)
4. [Deploying to Cloudflare Pages from GitHub](#-deploying-to-cloudflare-pages-from-github)
5. [Validation and Verification Protocols (L2 Rubric checklist)](#-validation-and-verification-protocols-l2-rubric-checklist)
6. [Troubleshooting Guide](#-troubleshooting-guide)
7. [Infosec Compliance Guardrail](#-infosec-compliance-guardrail)

---

## 🌤️ Overview & Assignment Intent
The purpose of this assignment is to convert an AI-assisted weather prototype into a production-ready, deployable software artifact. The Weather Intelligence App leverages:
- **Open-Meteo Geocoding API** (`https://geocoding-api.open-meteo.com/v1/search`) to translate query strings into high-precision latitudes and longitudes.
- **Open-Meteo Forecast API** (`https://api.open-meteo.com/v1/forecast`) to load active weather indices, 24-hour trends, and 7-day forecast cards.
- **Vite & React** for rapid, modern rendering.
- **Recharts** to present fluid hourly trend curves for temperatures, rain probability, and relative humidity.
- **Intelligent Recommendations Engine** to calculate customized apparel, travel caution, and health recommendations from real-time meteorological indicators.

---

## 💻 Local Build & Development Procedures

To run or build the application locally, use the standard Node.js development commands:

### 1. Prerequisites
Ensure you have Node.js (v18+) and npm installed:
```bash
node -v
npm -v
```

### 2. Dependency Installation
Initialize your dependencies (which installs React, Lucide-React, Recharts, and Tailwind configuration):
```bash
npm install
```

### 3. Development Server
Boot the local Vite web server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) or the port indicated in your console (usually `3000` inside this container) to view and test the interactive interface.

### 4. Production Compiling
To build and bundle the applet into an optimized static deployment folder (for Cloudflare Pages):
```bash
npm run build
```
The compiled files will compile inside the `/dist` output folder.

---

## 🐙 Connecting Google AI Studio directly to GitHub

To store and distribute your codebase cleanly:
1. Inside **Google AI Studio App Build**, locate the direct **GitHub Connection** button on the settings panel or deployment drawer.
2. Select or create your approved GitHub repository (e.g., `weather-assignment`).
3. Authorize connection permissions. AI Studio will automatically push the generated source code branch.
4. Open your GitHub repository in your browser and verify the presence of:
   - `package.json`
   - `src/` (with `App.tsx`, `types.ts`, components, and utility functions)
   - `public/_redirects` (to prevent SPA subroute routing 404s)
   - `vite.config.ts`
   - `README.md` (this file!)

---

## ⚡ Deploying to Cloudflare Pages from GitHub

To make your application visible to the public:
1. Log in to your approved **Cloudflare Dashboard**.
2. Click on **Workers & Pages** in the left sidebar, and click **Create** -> **Pages (Connect git)**.
3. Select your connected GitHub account and select your Weather Intelligence repository.
4. Choose the target production branch (e.g., `main` or `master`).
5. Configure the build settings as follows:
   - **Framework Preset**: *Vite* or *None*
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
6. Click **Save and Deploy**. 
7. Monitor the deployment logs. Once complete, Cloudflare will generate a unique `<project-name>.pages.dev` URL.

---

## 🔍 Validation and Verification Protocols (L2 Rubric checklist)

To ensure your submission receives full credit, test and document these validation steps:

| Check Item | Target Test Action | Expected Outcome |
| :--- | :--- | :--- |
| **Chennai Query** | Enter "Chennai" into the search query | Displays current temperatures, Chennai country flag/code, 7-day cards, recommendations, and charts. |
| **London Query** | Enter "London" and click Search | Location dynamically switches to London with updated meteorological indicators. |
| **Invalid City Query** | Enter an invalid term (e.g., "invalid_city_xyz") | Gracefully halts. Displays the custom "Meteorological Error Encountered" alert panel with retry options. |
| **SPA Route Refresh** | Reload your browser page at any sub-path | The application reloads flawlessly. The `_redirects` file mapped in `/public` routes all requests correctly back to `index.html`. |
| **Responsive Resize** | Shrink or grow your browser width | Layout collapses smoothly. Forecast grids align seamlessly from 1-column on mobile to 7-columns on desktop. |

---

## 🔧 Troubleshooting Guide

### 1. Cloudflare deployment fails with "command not found" or package errors
- **Fix**: Verify your build command in Cloudflare project settings is strictly `npm run build` and that `package.json` is located in your repository root. Ensure the node version is compatible (v18+).

### 2. Page returns 404 after refresh on Cloudflare
- **Fix**: Verify that `_redirects` with `/* /index.html 200` has been written to the `public/` folder, which bundles into `dist/_redirects` on compilation.

### 3. Open-Meteo API fails to load data
- **Fix**: Check your browser's Developer Console (F12) to ensure you are not blocked by local CORS proxy policies or corporate firewalls. Ensure your internet connection is active.

---

## 🛡️ Infosec Compliance Guardrail
> **CRITICAL**: Use Cloudflare only for this assignment and not for any other activity. Using Cloudflare for any other activity constitutes Information Security (Infosec) non-compliance.
> Do not expose private API keys, Gemini keys, or database credentials within client-side code, git history, or deployment screenshots. Open-Meteo is a public, keyless API and requires no secret keys.
