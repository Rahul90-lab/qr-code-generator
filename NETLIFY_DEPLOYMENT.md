# Netlify Deployment Configuration

## Quick Start

1. **Connect to GitHub/GitLab/Bitbucket**
   - Push this repository to your Git hosting platform
   - Go to https://app.netlify.com/signup
   - Click "New site from Git"
   - Select your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next/static`
   - Environment: Node version 18+ (recommended 20+)

3. **Deploy**
   - Netlify will automatically deploy on every push

## Manual Deployment (Optional)

If you want to deploy using Netlify CLI:

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Environment Variables

No environment variables are required for this project. It's fully client-side.

## Features

- ✅ Static export ready
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ No backend required
- ✅ Fast performance
- ✅ Zero cold starts
- ✅ Automatic deployments from Git

## Build & Performance

- Build time: ~15 seconds
- Bundle size: Optimized with Turbopack
- Framework: Next.js 16 with React 19
- Styling: Tailwind CSS
- All assets pre-generated at build time

## Support

For issues or questions, visit: https://github.com/Rahul90-lab
