# Alembic (Placeholder)
alembic init alembic
# configure alembic.ini to use env var DATABASE_URL
alembic revision --autogenerate -m "init"
alembic upgrade head
