# Mount Zion City

Mobile-first React + TypeScript application for Mount Zion City — The Lamb and His 144,000.

## Frontend development

```sh
cd frontend
npm ci
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` to the Railway public API base URL ending in `/api`. Local development defaults to `http://localhost:4000/api`; a production build without the variable shows an explicit configuration error instead of attempting to connect to localhost.

Build with `npm run build`. React Router uses hash-based URLs for GitHub Pages refresh support.

## GitHub Pages

The frontend is hosted at <https://tiegmicheal36-glitch.github.io/Tieg-/>. The repository workflow builds `frontend/` and publishes the generated site to the Pages root. Set a repository Actions **variable** named `VITE_API_URL` to the Railway public API URL, then allow the Pages origin in the backend CORS configuration:

```text
https://tiegmicheal36-glitch.github.io
```

Do not put database credentials, signing secrets or other private server configuration in frontend variables.

## Android / Capacitor

Capacitor is configured for the same Vite production build. To add and sync the Android project:

```sh
cd frontend
npm ci
npm run build
npm run android:add
npm run android:sync
```

Use Node.js 24 for Capacitor 9 commands. The generated native Android project is intentionally not checked in yet; Android SDK tooling is required to build an APK or AAB.

## Backend capabilities

The frontend retains the existing authentication and data routes. Missing API contracts for exams, notifications, persistent media, profile editing and administrative operations are documented in [`frontend/API_REQUIREMENTS.md`](frontend/API_REQUIREMENTS.md); the interface does not fabricate records, results or wallet balances.

Roles and permissions must be enforced by the backend as well as by the interface. Configure guardian consent, age-appropriate communication and privacy controls before enabling minors’ accounts.
