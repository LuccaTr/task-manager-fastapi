# task-manager-fastapi

Aplicação fullstack de gerenciamento de tarefas: **API REST em Python (FastAPI + SQLite)**
e **frontend em React + Tailwind CSS**.

![Screenshot](docs/screenshot.png)

## Funcionalidades

- Criar, editar, concluir e excluir tarefas
- Prioridade (baixa / média / alta) e data de entrega, com destaque para tarefas atrasadas
- Filtros por status e busca por título
- Validação dos dados no backend (Pydantic) com mensagens de erro exibidas no frontend
- Documentação automática da API em `/docs` (Swagger)
- Testes da API com pytest e CI no GitHub Actions

## Stack

| Camada | Tecnologias |
|---|---|
| Backend | Python 3.11+, FastAPI, SQLModel (SQLAlchemy + Pydantic), SQLite |
| Frontend | React 18, Vite, Tailwind CSS |
| Qualidade | pytest, ruff, GitHub Actions |

## Como rodar

**Backend** (http://localhost:8000, documentação em http://localhost:8000/docs):

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

**Frontend** (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

Se a API estiver em outro endereço, crie `frontend/.env` a partir de `.env.example`.

Também é possível subir só a API com Docker:

```bash
docker compose up --build
```

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/tasks?done=&priority=&q=` | Lista tarefas (com filtros opcionais) |
| `POST` | `/tasks` | Cria uma tarefa |
| `GET` | `/tasks/{id}` | Busca uma tarefa |
| `PATCH` | `/tasks/{id}` | Atualiza só os campos enviados |
| `DELETE` | `/tasks/{id}` | Remove uma tarefa |

Exemplo:

```bash
curl -X POST localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Estudar FastAPI", "priority": "high", "due_date": "2026-12-20"}'
```

## Testes

```bash
cd backend
pytest
```

Cada teste usa um banco SQLite em memória separado, substituindo a dependência
`get_session` do FastAPI (`app.dependency_overrides`).

## Estrutura

```
backend/
├── app/
│   ├── main.py       # rotas da API
│   ├── models.py     # modelos SQLModel e schemas de entrada/saída
│   └── database.py   # engine e sessão do banco
└── tests/
frontend/
└── src/
    ├── api.js        # chamadas HTTP para a API
    ├── App.jsx       # estado da lista, filtros e busca
    └── components/   # TaskForm e TaskItem
```
