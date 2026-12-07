# Falcon Website

## Deploying on Vercel

Import this repository with the repository root as the project root. The root
`vercel.json` builds the Vite frontend and routes `/api` requests to the Express
backend.

Add these server-side environment variables in the Vercel project settings for
the environments you deploy:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_KEY`
- `JWT_SECRET` (use a unique, randomly generated value)

Do not add the values to this repository. Local development reads them from
`backend/.env`.
