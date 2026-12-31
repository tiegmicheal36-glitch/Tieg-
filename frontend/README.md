# Mount Zion City frontend

React, TypeScript, Vite, React Router, Lucide React and Capacitor Android client.

## Setup

```sh
npm ci
cp .env.example .env
# Set VITE_API_URL to the public Railway API base URL ending in /api.
npm run dev
```

Run `npm run build` for a production build. `GITHUB_PAGES=true npm run build` emits assets with the `/Tieg-/` repository base path. GitHub Actions supplies the production API URL through the repository Actions variable `VITE_API_URL`.

React Router uses hash URLs so refreshing a nested route works on GitHub Pages. Capacitor uses the same `dist/` build; see the root README for Android setup.

See [API_REQUIREMENTS.md](API_REQUIREMENTS.md) for existing routes and backend work still required.
