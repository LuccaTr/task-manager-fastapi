# task-manager-fastapi

A fullstack task manager: **REST API in Python (FastAPI + SQLite)** and a
**React + Tailwind CSS frontend**.

![Screenshot](docs/screenshot.png)

## Features

- Create, edit, complete and delete tasks
- Priority (low / medium / high) and due date, with overdue tasks highlighted
- Filter by status and search by title
- Backend validation (Pydantic) with error messages shown in the frontend
- Automatic API docs at `/docs` (Swagger)
- API tests with pytest and CI on GitHub Actions

## Stack

| Layer | Technologies |
|---|---|
| Backend | Python 3.11+, FastAPI, SQLModel (SQLAlchemy + Pydantic), SQLite |
| Frontend | React 18, Vite, Tailwind CSS |
| Quality | pytest, ruff, GitHub Actions |

## Running

**Backend** (http://localhost:8000, docs at http://localhost:8000/docs):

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

If the API runs on another address, create `frontend/.env` from `.env.example`.

You can also run just the API with Docker:

```bash
docker compose up --build
```

## Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `GET` | `/tasks?done=&priority=&q=` | List tasks (optional filters) |
| `POST` | `/tasks` | Create a task |
| `GET` | `/tasks/{id}` | Get a task |
| `PATCH` | `/tasks/{id}` | Update only the fields sent |
| `DELETE` | `/tasks/{id}` | Delete a task |

Example:

```bash
curl -X POST localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn FastAPI", "priority": "high", "due_date": "2026-12-20"}'
```

## Tests

```bash
cd backend
pytest
```

Each test uses its own in-memory SQLite database by overriding FastAPI's
`get_session` dependency (`app.dependency_overrides`).

## Layout

```
backend/
├── app/
│   ├── main.py       # API routes
│   ├── models.py     # SQLModel models and input/output schemas
│   └── database.py   # database engine and session
└── tests/
frontend/
└── src/
    ├── api.js        # HTTP calls to the API
    ├── App.jsx       # list state, filters and search
    └── components/   # TaskForm and TaskItem
```
