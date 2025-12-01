from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from .. import schemas, crud, models

router = APIRouter(prefix="/notas", tags=["notas"])


@router.post("", response_model=schemas.NotaOut)
def registrar_ou_atualizar_nota(payload: schemas.NotaCreate, db: Session = Depends(get_db)):
    # Em um cenário real, aqui deveria validar se o professor tem vínculo com a disciplina.
    nota = crud.upsert_nota(db, payload)
    return nota
