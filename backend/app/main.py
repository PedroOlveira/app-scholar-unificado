from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import auth, boletins, notas, professores

# Cria as tabelas no banco (caso ainda não existam)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="App Scholar API")

# CORS liberado para facilitar desenvolvimento mobile
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(boletins.router, prefix="/api")
app.include_router(notas.router, prefix="/api")
app.include_router(professores.router, prefix="/api")
