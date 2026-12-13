# Clarity — AI Resume Analyzer

Phase 1 foundation for an explainable, skills-first resume analysis project. The current dashboard uses sample values only; authentication, uploads, matching, and recommendations are planned for later phases.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS is recommended)
- npm 10+
- MongoDB Atlas account and connection string (needed to verify database connectivity)
- Cloudinary account credentials (needed when cloud uploads are implemented)

## Run locally

From the project root in PowerShell:

```powershell
npm install
npm run dev
```

The Vite dashboard runs at `http://127.0.0.1:5173`, and the API runs at `http://127.0.0.1:5000`. The Vite development server proxies `/api` requests to the API.

Check the API with:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:5000/api/health
```

## Environment setup

The root `.env` file is ignored by Git. It is created with empty values for local setup; do not commit credentials. Copy the appropriate values from your own MongoDB Atlas and Cloudinary accounts into it:

- `MONGODB_URI`: Atlas connection string; replace its database username, password, and database name with your own values.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: values from your Cloudinary dashboard.
- `JWT_SECRET`: a randomly generated secret for a later authentication phase.
- `PORT` and `CLIENT_ORIGIN`: local API settings.

The API health response reports whether MongoDB is connected and whether Cloudinary credentials are configured. The server can start without either service configured, but a successful MongoDB connection cannot be verified until a valid Atlas URI and network access rules are set.

## Starter structure

- `frontend/`: Vite, React dashboard, Tailwind CSS, chart, and development API proxy.
- `backend/`: Express app, health route, MongoDB connection, Cloudinary configuration, and basic HTTP security middleware.
- `.env.example`: names of local environment variables; contains no secrets.
- `.gitignore`: excludes local environment files, dependencies, and build output.
