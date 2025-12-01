from sqlalchemy import Column, Integer, String, ForeignKey, Numeric, DateTime, UniqueConstraint, func
from sqlalchemy.orm import relationship

from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(120), unique=True, index=True, nullable=False)
    password = Column(String(120), nullable=False)
    role = Column(String(20), nullable=False)  # 'admin', 'professor', 'student'


class Aluno(Base):
    __tablename__ = "alunos"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(120), nullable=False)
    ra = Column(String(20), unique=True, nullable=False)

    matriculas = relationship("Matricula", back_populates="aluno")
    notas = relationship("Nota", back_populates="aluno")


class Professor(Base):
    __tablename__ = "professores"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(120), nullable=False)
    matricula = Column(String(20), unique=True, nullable=False)

    disciplinas = relationship("Disciplina", back_populates="professor")
    notas = relationship("Nota", back_populates="professor")


class Disciplina(Base):
    __tablename__ = "disciplinas"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(120), nullable=False)
    codigo = Column(String(20), unique=True, nullable=False)
    semestre = Column(String(10), nullable=False)

    professor_id = Column(Integer, ForeignKey("professores.id"), nullable=False)
    professor = relationship("Professor", back_populates="disciplinas")

    matriculas = relationship("Matricula", back_populates="disciplina")
    notas = relationship("Nota", back_populates="disciplina")


class Matricula(Base):
    __tablename__ = "matriculas"

    id = Column(Integer, primary_key=True, index=True)
    aluno_id = Column(Integer, ForeignKey("alunos.id"), nullable=False)
    disciplina_id = Column(Integer, ForeignKey("disciplinas.id"), nullable=False)

    aluno = relationship("Aluno", back_populates="matriculas")
    disciplina = relationship("Disciplina", back_populates="matriculas")


class Nota(Base):
    __tablename__ = "notas"

    id = Column(Integer, primary_key=True, index=True)
    aluno_id = Column(Integer, ForeignKey("alunos.id"), nullable=False)
    disciplina_id = Column(Integer, ForeignKey("disciplinas.id"), nullable=False)
    professor_id = Column(Integer, ForeignKey("professores.id"), nullable=False)

    nota = Column(Numeric(5, 2), nullable=False)
    criado_em = Column(DateTime, server_default=func.now(), nullable=False)
    atualizado_em = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    __table_args__ = (
        UniqueConstraint("aluno_id", "disciplina_id", name="uq_nota_aluno_disciplina"),
    )

    aluno = relationship("Aluno", back_populates="notas")
    disciplina = relationship("Disciplina", back_populates="notas")
    professor = relationship("Professor", back_populates="notas")
