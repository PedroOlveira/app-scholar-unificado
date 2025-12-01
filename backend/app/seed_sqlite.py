# app/seed_sqlite.py
from .database import SessionLocal, Base, engine
from . import models

def main():
    # Cria as tabelas no arquivo scholar.db
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # Verifica se já existe algo
        if db.query(models.Aluno).first():
            print("Banco já está populado.")
            return

        # Usuários (não são usados pelo app mobile, mas deixam a API completa)
        admin = models.User(
            name="Administrador",
            email="admin@fatec.sp.gov.br",
            password="123456",
            role="admin",
        )
        prof_user = models.User(
            name="Professor Teste",
            email="prof@fatec.sp.gov.br",
            password="123456",
            role="professor",
        )
        aluno_user = models.User(
            name="Aluno Teste",
            email="aluno@fatec.sp.gov.br",
            password="123456",
            role="student",
        )

        db.add_all([admin, prof_user, aluno_user])
        db.flush()

        # Professor e aluno “acadêmicos”
        professor = models.Professor(nome="Professor Teste", matricula="PROF001")
        aluno = models.Aluno(nome="Aluno Teste", ra="RA123")

        db.add_all([professor, aluno])
        db.flush()

        # Disciplinas
        mat = models.Disciplina(
            nome="Matemática",
            codigo="MAT101",
            semestre="1o",
            professor_id=professor.id,
        )
        log = models.Disciplina(
            nome="Lógica de Programação",
            codigo="LOG202",
            semestre="1o",
            professor_id=professor.id,
        )

        db.add_all([mat, log])
        db.flush()

        # Matrículas
        m1 = models.Matricula(aluno_id=aluno.id, disciplina_id=mat.id)
        m2 = models.Matricula(aluno_id=aluno.id, disciplina_id=log.id)
        db.add_all([m1, m2])

        db.commit()
        print("Banco SQLite criado e populado com sucesso.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
