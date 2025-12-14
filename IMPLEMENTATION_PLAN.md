# Personal Portfolio Website - Implementation Plan

## 1. Technology Stack & Architecture

- **Frontend**: 
  - Framework: **Next.js 14+** (App Router)
  - Language: **TypeScript**
  - Styling: **TailwindCSS** (Recommended for modern portfolios, compliant with design rules) or CSS Modules.
  - Deployment: Vercel (optional future step).

- **Backend**: 
  - Language: **Python 3.x**
  - Framework: **FastAPI** (Recommended for speed and easy integration with Next.js) or Flask. *Plan assumes FastAPI.*
  - Environment: `venv` (standard Python virtual environment).

- **Database**: 
  - System: **PostgreSQL**
  - Driver: `psycopg2` or `asyncpg` within Python.
  - ORM: **SQLAlchemy** (modern async support) or plain SQL.

- **Orchestration**:
  - **Startup Script**: Shell script (PowerShell for Windows, Bash for generic) to launch both services.

## 2. Project Structure
```
my-portfolio-web/
├── backend/                # Python FastAPI Backend
│   ├── venv/               # Virtual Environment
│   ├── app/
│   │   ├── main.py         # Entry point
│   │   ├── api/            # API routes
│   │   ├── models/         # Database models
│   │   └── core/           # Config & Database connection
│   ├── requirements.txt
│   └── .env
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App Router pages
│   │   ├── components/
│   │   └── lib/            # API clients
│   ├── package.json
│   └── tsconfig.json
├── scripts/
│   ├── start_dev.ps1       # Windows startup script
│   └── start_dev.sh        # Unix/Bash startup script
└── README.md
```

## 3. Implementation Steps

### Phase 1: Backend Initialization (Python)
1. Set up the `backend` directory.
2. Create and activate `venv`.
3. Install dependencies: `fastapi`, `uvicorn`, `sqlalchemy`, `psycopg2-binary`, `python-dotenv`.
4. Create a basic "Hello World" API endpoint.
5. Create database connection logic to PostgreSQL.

### Phase 2: Frontend Initialization (Next.js)
1. Initialize Next.js app in `frontend` directory: `npx create-next-app@latest`.
   - Settings: TypeScript=Yes, ESLint=Yes, Tailwind=Yes, App Router=Yes.
2. Clean up default boilerplate.
3. specific design implementation (Hero section, Projects, About).

### Phase 3: Database & Integration
1. Define database models (e.g., `Project`, `Post`, `ContactMessage`).
2. Run database migrations (using Alembic or simple script initially).
3. Connect Frontend to Backend API (fetch data from Python to Next.js).

### Phase 4: Automation
1. Write `scripts/start_dev.ps1` to:
   - Check if venv exists (create if not).
   - Activate venv.
   - Start FastAPI server (backend).
   - Start Next.js dev server (frontend).

## 4. Immediate Next Steps
1. Create project directories.
2. Initialize Backend (Python + venv).
3. Initialize Frontend (Next.js).
