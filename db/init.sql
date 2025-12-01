-- Criação do banco e das tabelas iniciais para o App Scholar
-- Este script é executado automaticamente pelo container do PostgreSQL
-- (ver docker-compose.yml)

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(120) NOT NULL,
    role VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS alunos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    ra VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS professores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    matricula VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS disciplinas (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    semestre VARCHAR(10) NOT NULL,
    professor_id INTEGER NOT NULL REFERENCES professores(id)
);

CREATE TABLE IF NOT EXISTS matriculas (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER NOT NULL REFERENCES alunos(id),
    disciplina_id INTEGER NOT NULL REFERENCES disciplinas(id)
);

CREATE TABLE IF NOT EXISTS notas (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER NOT NULL REFERENCES alunos(id),
    disciplina_id INTEGER NOT NULL REFERENCES disciplinas(id),
    professor_id INTEGER NOT NULL REFERENCES professores(id),
    nota NUMERIC(5,2) NOT NULL CHECK (nota >= 0 AND nota <= 10),
    criado_em TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    atualizado_em TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    CONSTRAINT uq_nota_aluno_disciplina UNIQUE (aluno_id, disciplina_id)
);

-- Dados de exemplo

INSERT INTO users (name, email, password, role)
VALUES
  ('Administrador', 'admin@fatec.sp.gov.br', '123456', 'admin'),
  ('Professor Teste', 'prof@fatec.sp.gov.br', '123456', 'professor'),
  ('Aluno Teste', 'aluno@fatec.sp.gov.br', '123456', 'student')
ON CONFLICT (email) DO NOTHING;

INSERT INTO alunos (nome, ra)
VALUES ('Aluno Teste', 'RA123')
ON CONFLICT (ra) DO NOTHING;

INSERT INTO professores (nome, matricula)
VALUES ('Professor Teste', 'PROF001')
ON CONFLICT (matricula) DO NOTHING;

-- Garante que temos IDs conhecidos
-- (em um ambiente real, isso seria diferente, mas aqui é para facilitar os testes)
-- Vamos assumir:
--  aluno_id = 1, professor_id = 1

INSERT INTO disciplinas (nome, codigo, semestre, professor_id)
VALUES
  ('Matemática', 'MAT101', '1o', 1),
  ('Lógica de Programação', 'LOG202', '1o', 1)
ON CONFLICT (codigo) DO NOTHING;

-- Matricular o aluno nas duas disciplinas
INSERT INTO matriculas (aluno_id, disciplina_id)
SELECT 1, d.id
FROM disciplinas d
WHERE d.codigo IN ('MAT101', 'LOG202')
  AND NOT EXISTS (
    SELECT 1 FROM matriculas m WHERE m.aluno_id = 1 AND m.disciplina_id = d.id
  );
