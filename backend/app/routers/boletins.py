from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from .. import schemas, crud

router = APIRouter(prefix="/boletins", tags=["boletins"])


@router.get("/{aluno_id}", response_model=List[schemas.BoletimItem])
def get_boletim(aluno_id: int, db: Session = Depends(get_db)):
    return crud.get_boletim_aluno(db, aluno_id)
