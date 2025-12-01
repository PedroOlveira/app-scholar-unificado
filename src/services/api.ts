import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000/api", // ajuste para o endereço do backend FastAPI
  timeout: 10000,
});

// --------- APIs auxiliares ---------

// Disciplinas do professor
export async function getProfessorDisciplines(professorId: number) {
  const { data } = await api.get(`/professores/${professorId}/disciplinas`);
  return data as {
    id: number;
    nome: string;
    codigo: string;
    semestre: string;
  }[];
}

// Alunos de uma disciplina com notas (se houver)
export async function getDisciplinaAlunos(disciplinaId: number) {
  const { data } = await api.get(`/disciplinas/${disciplinaId}/alunos`);
  return data as {
    id: number;
    nome: string;
    ra: string;
    nota?: number | null;
  }[];
}

// Lançamento / atualização de nota
export async function lancarNota(
  alunoId: number,
  disciplinaId: number,
  professorId: number,
  nota: number
) {
  const payload = {
    aluno_id: alunoId,
    disciplina_id: disciplinaId,
    professor_id: professorId,
    nota,
  };
  const { data } = await api.post("/notas", payload);
  return data;
}

// Consulta de boletim do aluno
export async function getBoletim(alunoId: number) {
  const { data } = await api.get(`/boletins/${alunoId}`);
  return data as {
    disciplina: string;
    nota: number | null;
    media: number | null;
    status: string;
  }[];
}
