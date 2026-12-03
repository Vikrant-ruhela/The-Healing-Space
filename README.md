# The-Healing-Space
The Healing Space
A responsive counselling psychology website with a React/Vite frontend and Node/Express API. The frontend and backend deploy independently. Inquiries and newsletter subscriptions are stored in a local JSON file on the backend.

Local development
Requires Node.js 20 or newer. Start the backend and frontend in separate terminals:

cd backend
npm ci
npm run dev
cd frontend
npm ci
npm run dev
Open http://localhost:5173. Vite forwards /api calls to the backend on port 3001. The backend creates backend/data/submissions.json when it starts. Copy the relevant .env.example to .env to customize local settings.
