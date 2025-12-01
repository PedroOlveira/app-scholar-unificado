from pydantic import BaseModel, condecimal
from typing import Optional, List
from datetime import datetime


class UserBase(BaseModel):
    id: int
    name: str
    email: str
    role: str

    class Config:
        orm_mode = True


class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserBase


class NotaBase(BaseModel):
    aluno_id: int
    disciplina_id: int
    professor_id: int
    nota: condecimal(max_digits=5, decimal_places=2)


class NotaCreate(NotaBase):
    pass


class NotaOut(NotaBase):
    id: int
    criado_em: datetime
    atualizado_em: datetime

    class Config:
        orm_mode = True


class DisciplinaOut(BaseModel):
    id: int
    nome: str
    codigo: str
    semestre: str

    class Config:
        orm_mode = True


class AlunoComNota(BaseModel):
    id: int
    nome: str
    ra: str
    nota: Optional[condecimal(max_digits=5, decimal_places=2)] = None

    class Config:
        orm_mode = True


class BoletimItem(BaseModel):
    disciplina: str
    nota: Optional[condecimal(max_digits=5, decimal_places=2)] = None
    media: Optional[condecimal(max_digits=5, decimal_places=2)] = None
    status: str
