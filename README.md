# Crubotics – AI Agriculture Partnership Build (T&T Gov Edition)

**Build date:** 2025-11-04T21:00:37

This package is ready for deployment on **Railway** or **Oracle Free Tier** and aligns with the Trinidad & Tobago AI Agriculture Initiative.

## Quick Start (Local)
```bash
cp deployment/.env.example .env
docker compose -f deployment/docker-compose.yml up --build
# Web: http://localhost:3000  | API: http://localhost:8000/docs
```

## Quick Start (Railway)
- Create a new Railway project
- Add the repo, set services to use `deployment/Dockerfile.backend` and `deployment/Dockerfile.frontend`
- Set env `NEXT_PUBLIC_API` of `web` to the API public URL once deployed

## Modules
- **Youth Projects**: onboarding + tracking
- **Payments**: stipend/incentive orchestration (WiPay/CRU/USDT hooks)
- **Export Compliance**: batches, permits, certifications
- **Fleet Ops**: telemetry + command stubs (MQTT-ready)
- **Integrations**: ministry webhook

## Notes
- Your original bundles are preserved under `third_party/original_bundles/`.
- Replace in-memory stores with DB (SQLite placeholder used).
- Extend payments/integrations to real providers as needed.


## Enterprise Upgrades (v1)
- ✅ Postgres with Dockerized DB
- ✅ SQLAlchemy models
- ✅ JWT auth with roles & Login/Register pages
- ✅ Env vars for secrets
- 🔜 Alembic migrations (instructions included)
