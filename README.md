# Production-Quality Scroll Animation

A premium, modern scroll-based hero animation built with Next.js, Tailwind CSS, and GSAP. 

## Features
- **Cinematic Hero Animation**: Staggered letter reveal and sequential statistics load using GSAP Timeline.
- **Scroll-Linked Animation**: Smooth `scrub` animation using `ScrollTrigger` for high performance scrolling without layout reflows.
- **Optimized Performance**: Hardware accelerated `will-change` properties and rigorous GSAP context cleanup on unmount.

## Local Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Deployment to GitHub Pages

### 1. Build Settings
For GitHub Pages, Next.js requires a static export. 
Update your `next.config.ts` (or create one):
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Enables static HTML export
  basePath: "/your-repo-name", // IMPORTANT: Set this to your GitHub Repository name
  images: {
    unoptimized: true, // Required for next/image on static export
  },
};

export default nextConfig;
```

### 2. Step-by-step GitHub Setup
1. Initialize a Git repository if you haven't yet:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Production scroll animation"
   ```
2. Create a new repository on GitHub.
3. Link your local repository to GitHub:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### 3. Deploy via GitHub Actions
Create a file at `.github/workflows/deploy.yml` in your project with the standard Next.js deployment workflow provided by GitHub, or simply:

1. Go to your repository **Settings** > **Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Click configure on the suggested **Next.js** template.
4. Commit the workflow file to deploy automatically!

*Ensure you have configured `basePath` correctly before pushing.*
