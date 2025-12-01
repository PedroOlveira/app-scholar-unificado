from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from .. import models, schemas, crud

router = APIRouter(prefix="", tags=["professores"])


@router.get("/professores/{professor_id}/disciplinas", response_model=List[schemas.DisciplinaOut])
def listar_disciplinas_professor(professor_id: int, db: Session = Depends(get_db)):
    disciplinas = crud.get_disciplinas_professor(db, professor_id)
    return disciplinas


@router.get("/disciplinas/{disciplina_id}/alunos", response_model=List[schemas.AlunoComNota])
def listar_alunos_disciplina(disciplina_id: int, db: Session = Depends(get_db)):
    registros = crud.get_alunos_da_disciplina_com_notas(db, disciplina_id)
    retorno: List[schemas.AlunoComNota] = []
    for aluno, nota in registros:
        retorno.append(
          schemas.AlunoComNota(
            id=aluno.id,
            nome=aluno.nome,
            ra=aluno.ra,
            nota=nota.nota if nota else None,
          )
        )
    return retorno
