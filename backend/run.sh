#!/bin/bash
export DATABASE_URL=${DATABASE_URL:-postgresql+psycopg2://scholar:scholar@localhost:5432/scholar}
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
