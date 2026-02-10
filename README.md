# Gentle Uplift Website

A professional, colorful, and calming web experience for people who feel emotionally heavy, sad, or unmotivated.

## Features

- **Home / Welcome** with soft animated sky, clouds, and twinkling accents.
- **Relaxation Center** with floating particles and a one-click Relax mode.
- **Motivation Boost** with dynamic inspirational quotes and quote generator button.
- **Guided Calm** with breathing animation rhythm and embedded ambient audio.
- **Contact/Feedback** form for supportive user thoughts.
- Fully **responsive** layout for mobile and desktop screens.
- Built with **React + TypeScript + CSS animations**.

## Local Development

### Prerequisites

- Node.js 18+

### Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

The static output is generated in the `dist/` folder.

## Deployment

### Option 1: Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Use these build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Deploy.

### Option 2: GitHub Pages

For Vite projects, you can deploy by building and publishing the `dist/` folder using GitHub Actions or a pages deploy tool.

Typical approach:

1. Push code to GitHub.
2. Add a GitHub Actions workflow that:
   - checks out code,
   - runs `npm ci`,
   - runs `npm run build`,
   - uploads `dist` as Pages artifact.
3. Enable Pages in repo settings to use GitHub Actions as source.

---

If you want, you can expand this project with a backend for feedback storage, quote APIs, or custom guided meditation tracks.
