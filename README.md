# My Personal Portfolio

A full-stack personal portfolio website built with Next.js and FastAPI.

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **Backend**: Python (FastAPI)
- **Database**: PostgreSQL

## Prerequisites
- **Python 3.8+**
- **Node.js 18+**
- **PostgreSQL** installed and running locally.

## Setup Instructions

### 1. Database Setup
Ensure PostgreSQL is running and create a database named `portfolio_db`.
Update `backend/.env` with your database credentials if they differ from the default:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/portfolio_db
```
*(Note: Default uses `postgres`/`password`. Change as needed.)*

### 2. Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 3. Frontend Setup
```powershell
cd frontend
npm install
```

## Running the Project
The easiest way to start the development environment is using the provided script:

```powershell
.\scripts\start_dev.ps1
```

This will launch both the FastAPI backend (port 8000) and Next.js frontend (port 3000) in separate windows.
