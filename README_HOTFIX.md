# Railway Hotfix Pack (v1) — 2025-11-05

This patch fixes the most common Railway errors for your build:
1) **Backend** install fails on `reportlab`/`psycopg2` → we add required system libs.
2) **Frontend** starts without a build → we run `npm run build` during the image build.

## How to use
1. Unzip this pack in your repo **root**, replacing files in `deployment/`.
2. Commit & push.
3. In Railway, redeploy the **api** and **web** services.

## Files replaced
- `deployment/Dockerfile.backend`
- `deployment/Dockerfile.frontend`

## Notes
- Ensure your API service has `DATABASE_URL` set (Railway Postgres recommended).
- Ensure your Web service has `NEXT_PUBLIC_API` set to the public URL of your API service (if not using a template that wires it automatically).
- Backend docs will be at `/docs` when healthy.
