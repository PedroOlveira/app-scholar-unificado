# 📘 App Scholar Unificado — Versão Final (Sem Docker / SQLite)

## 🎓 Sobre o Projeto

O **App Scholar Unificado** é um sistema acadêmico composto por:

- **Aplicativo mobile** desenvolvido em **React Native (Expo)**
- **Backend** desenvolvido em **FastAPI**
- **Banco de dados local SQLite**
- **APIs REST** para autenticação, boletins e lançamento de notas

O objetivo do sistema é permitir que alunos consultem seus boletins e que professores lancem notas diretamente pelo aplicativo.

Este projeto unifica todas as listas de exercícios desenvolvidas ao longo do semestre e implementa o novo módulo exigido na avaliação: **o módulo de lançamento de notas**.

---

# 🧱 Arquitetura da Solução

```
Frontend (Expo) → FastAPI (Backend) → SQLite (scholar.db)
```

---

# ⚙️ Tecnologias Utilizadas

### **Frontend (Mobile)**
- React Native (Expo)
- Axios
- React Navigation

### **Backend**
- FastAPI
- Uvicorn
- SQLAlchemy ORM
- Pydantic

### **Banco**
- SQLite (arquivo `scholar.db` criado automaticamente)

---

# 🚀 Como Rodar o Backend (FastAPI + SQLite)

## 1️⃣ Acessar o diretório do backend
```powershell
cd backend
```

## 2️⃣ Criar e ativar ambiente virtual
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

## 3️⃣ Instalar dependências
```powershell
pip install -r requirements.txt
```

## 4️⃣ Criar e popular o banco SQLite
```powershell
$env:DATABASE_URL = "sqlite:///./scholar.db"
python -m app.seed_sqlite
```

Saída esperada:
```
Banco SQLite criado e populado com sucesso.
```

## 5️⃣ Iniciar o servidor FastAPI
```powershell
$env:DATABASE_URL = "sqlite:///./scholar.db"
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

A API ficará disponível em:

👉 **http://localhost:8000/api**

Documentação automática:

👉 **http://localhost:8000/docs**

---

# 📱 Como Rodar o Aplicativo Mobile (Expo)

No diretório raiz do projeto:

```powershell
npm install
npx expo start
```

O app está configurado para consumir o backend em:

```
http://localhost:8000/api
```

Se usar dispositivo físico, altere `localhost` para o IP local da máquina.

---

# 🔐 Perfis de Login (Simulados)

A autenticação é feita **localmente no app**, sem backend.

- E-mails contendo **"admin"** → administrador  
- E-mails contendo **"prof"** → professor  
- Qualquer outro e-mail → aluno  

Senha: qualquer valor.

---

# 📝 Módulo de Lançamento de Notas (NOVO MÓDULO)

O módulo permite que professores registrem notas dos alunos via aplicativo.

### **Fluxo Completo**
1. Professor faz login  
2. Menu exibe a opção **"Lançar Notas"**  
3. Tela lista disciplinas do professor  
4. Selecionando uma disciplina:
   - Lista alunos matriculados  
   - Permite editar/lancar notas  
5. Envio das notas ao backend (`POST /api/notas`)  
6. O boletim do aluno é atualizado automaticamente no app

### **Endpoints Implementados**

```
GET  /api/professores/{id}/disciplinas
GET  /api/disciplinas/{id}/alunos
POST /api/notas
GET  /api/boletins/{aluno_id}
```

---

# 🗄️ Estrutura do Banco SQLite

Tabelas criadas automaticamente via SQLAlchemy:

- `users`
- `alunos`
- `professores`
- `disciplinas`
- `matriculas`
- `notas`

O script **`seed_sqlite.py`** popula:

- 1 aluno  
- 1 professor  
- 2 disciplinas  
- Matrículas  
- Usuários para teste  

---

# 📂 Estrutura de Pastas

```
app-scholar-unificado/
 ├── src/
 │   ├── screens/
 │   │   ├── Login.tsx
 │   │   ├── Bulletin.tsx
 │   │   ├── TeacherDisciplines.tsx
 │   │   └── LaunchGrades.tsx
 │   ├── services/api.ts
 │   └── contexts/AuthContext.tsx
 ├── backend/
 │   ├── app/
 │   │   ├── main.py
 │   │   ├── models.py
 │   │   ├── crud.py
 │   │   ├── schemas.py
 │   │   ├── seed_sqlite.py
 │   │   └── routers/
 │   ├── requirements.txt
 │   └── scholar.db (gerado após seed)
 └── README.md
```

---

# ✔️ Conclusão

Este projeto consolidado entrega:

- Autenticação local
- Boletim acadêmico completo
- Cadastro e estrutura acadêmica
- **Módulo de lançamento de notas**
- Backend funcional sem Docker
- Banco de dados SQLite simples e confiável
- Integração total entre app e API

Perfeito para:
- Apresentação na prova  
- Publicação no GitHub  
- Continuação do desenvolvimento  

---
