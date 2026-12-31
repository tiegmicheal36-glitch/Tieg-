# Mount Zion City — Frontend

Responsive React + TypeScript web app hosted on GitHub Pages.

## Setup
1. From `frontend/`, copy `.env.example` to `.env`.
2. Set `VITE_API_URL` to your backend API URL ending in `/api`.
3. Run `npm install`, then `npm run dev`.
4. Run `npm run build` to create a production build in `frontend/dist`.

## GitHub Pages
Pages is configured to serve the `main` branch root. The workflow in `.github/workflows/publish-pages.yml` builds the app from `frontend/` and publishes its generated files to the root. Its public URL is:

https://tiegmicheal36-glitch.github.io/Tieg-/

To connect it to the backend, add a repository Actions variable named `VITE_API_URL` with the backend API URL ending in `/api`. In the backend's CORS configuration, allow the frontend origin `https://tiegmicheal36-glitch.github.io`.

## Notes
The frontend does not contain admin credentials. Roles and permissions are enforced by the backend. Replace the sample UI text and add approved lesson media through the admin tools. For minors, configure guardian consent and age-appropriate communication policies before public launch.
