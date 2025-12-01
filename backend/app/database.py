import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# URL do banco de dados.
# Para Docker: postgresql+psycopg2://scholar:scholar@db:5432/scholar
# Para uso local: postgresql+psycopg2://scholar:scholar@localhost:5432/scholar
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg2://scholar:scholar@localhost:5432/scholar",
)

engine = create_engine(DATABASE_URL, future=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
