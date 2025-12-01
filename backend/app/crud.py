from sqlalchemy.orm import Session
from typing import List, Optional

from . import models
from .schemas import NotaCreate, BoletimItem


def authenticate_user(db: Session, email: str, password: str) -> Optional[models.User]:
    return (
        db.query(models.User)
        .filter(models.User.email == email, models.User.password == password)
        .one_or_none()
    )


def upsert_nota(db: Session, payload: NotaCreate) -> models.Nota:
    nota = (
        db.query(models.Nota)
        .filter(
            models.Nota.aluno_id == payload.aluno_id,
            models.Nota.disciplina_id == payload.disciplina_id,
        )
        .one_or_none()
    )

    if nota is None:
        nota = models.Nota(
            aluno_id=payload.aluno_id,
            disciplina_id=payload.disciplina_id,
            professor_id=payload.professor_id,
            nota=payload.nota,
        )
        db.add(nota)
        db.commit()
        db.refresh(nota)
    else:
        nota.nota = payload.nota
        nota.professor_id = payload.professor_id
        db.commit()
        db.refresh(nota)

    return nota


def get_disciplinas_professor(db: Session, professor_id: int) -> List[models.Disciplina]:
    return (
        db.query(models.Disciplina)
        .filter(models.Disciplina.professor_id == professor_id)
        .order_by(models.Disciplina.nome)
        .all()
    )


def get_alunos_da_disciplina_com_notas(db: Session, disciplina_id: int):
    q = (
        db.query(models.Aluno, models.Nota)
        .join(models.Matricula, models.Matricula.aluno_id == models.Aluno.id)
        .outerjoin(
            models.Nota,
            (models.Nota.aluno_id == models.Aluno.id)
            & (models.Nota.disciplina_id == disciplina_id),
        )
        .filter(models.Matricula.disciplina_id == disciplina_id)
        .order_by(models.Aluno.nome)
    )
    return q.all()


def get_boletim_aluno(db: Session, aluno_id: int) -> List[BoletimItem]:
    q = (
        db.query(models.Disciplina, models.Nota)
        .join(models.Matricula, models.Matricula.disciplina_id == models.Disciplina.id)
        .outerjoin(
            models.Nota,
            (models.Nota.aluno_id == aluno_id)
            & (models.Nota.disciplina_id == models.Disciplina.id),
        )
        .filter(models.Matricula.aluno_id == aluno_id)
        .order_by(models.Disciplina.nome)
    )

    boletim: List[BoletimItem] = []
    for disciplina, nota in q:
        valor = nota.nota if nota else None
        media = valor  # aqui simplificamos: a nota já é a média
        if valor is None:
            status = "Sem lançamento"
        elif float(valor) >= 6.0:
            status = "Aprovado"
        else:
            status = "Reprovado"

        boletim.append(
            BoletimItem(
                disciplina=disciplina.nome,
                nota=valor,
                media=media,
                status=status,
            )
        )
    return boletim
