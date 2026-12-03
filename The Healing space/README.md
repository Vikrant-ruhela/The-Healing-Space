# The Healing Space

A responsive counselling psychology website with a React/Vite frontend and Node/Express API. The frontend and backend deploy independently. Inquiries and newsletter subscriptions are stored in a local JSON file on the backend.

## Local development

Requires Node.js 20 or newer. Start the backend and frontend in separate terminals:

```sh
cd backend
npm ci
npm run dev
```

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite forwards `/api` calls to the backend on port `3001`. The backend creates `backend/data/submissions.json` when it starts. Copy the relevant `.env.example` to `.env` to customize local settings.

## Deploy the API to Render

The repository includes a [`render.yaml`](render.yaml) Blueprint for the Express API. In Render, create a Blueprint from this repository and provide `FRONTEND_ORIGIN` when prompted. Set it to the exact Cloudflare Pages origin, for example `https://your-project.pages.dev`, with no path or trailing slash.

The Blueprint uses `backend/` as the service root, runs `npm ci --omit=dev`, starts `npm start`, and checks `/api/health`. It mounts a persistent disk at `/var/data` and writes submissions to `/var/data/submissions.json`. Persistent disks require a paid Render web service; do not switch this service to the free plan if you need to keep form submissions. The disk-backed JSON store is for a single backend instance.

After deployment, copy the API's public origin, such as `https://the-healing-space-api.onrender.com`. Confirm that `https://<api-host>/api/health` reports `"storage":"local-json"`.

## Deploy the frontend to Cloudflare Pages

Create a Pages project connected to this repository and use these build settings:

| Setting | Value |
| --- | --- |
| Root directory | `frontend` |
| Build command | `npm ci && npm run build` |
| Build output directory | `dist` |
| Node.js version | `22` |

Add the build environment variable `VITE_API_BASE_URL` with the Render API origin, for example `https://the-healing-space-api.onrender.com`. Set it for production and for any preview deployments that should call the API. It is embedded in the frontend during the build, so redeploy Pages after changing it.

The Pages site origin must match the Render `FRONTEND_ORIGIN` exactly. If you use a custom frontend domain, update `FRONTEND_ORIGIN` to that domain. To allow more than one frontend origin, set the Render `FRONTEND_ORIGINS` variable to a comma-separated list of exact origins. The API rejects browser requests from origins outside this allowlist.

Recommended order: create the Pages project to establish its `pages.dev` origin, deploy the Render Blueprint with that origin, then set `VITE_API_BASE_URL` in Pages and trigger a final frontend deployment. For Pages build settings and variables, see [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/). For Render's persistent disk and Blueprint settings, see [Render disks](https://render.com/docs/disks) and the [Blueprint reference](https://render.com/docs/blueprint-spec).

## API routes

- `GET /api/health` reports API status and storage type.
- `GET /api/availability` returns session formats and preferred time windows.
- `POST /api/inquiries` validates and stores a consultation inquiry.
- `POST /api/newsletter` validates and stores an email subscription with duplicate detection.

The inquiry form confirms receipt only; it does not book an appointment or send an email. The form asks visitors not to include highly sensitive details. Confirm the practice address, email, hours, credentials, and crisis details shown on the site before publishing.
