$ErrorActionPreference = "Stop"

Write-Host "Starting Personal Portfolio System..." -ForegroundColor Green

$RootPath = Resolve-Path "$PSScriptRoot\.."
$FrontendPath = "$RootPath\frontend"

# 1. Start Backend
$BackendPath = "$RootPath\backend"
if (Test-Path "$BackendPath\venv") {
    Write-Host "Starting Backend (FastAPI) on port 8000..."
    # Start in a new window
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$BackendPath'; .\venv\Scripts\Activate.ps1; uvicorn app.main:app --reload --port 8000"
}
else {
    Write-Error "Backend venv not found at $BackendPath\venv. Please ensure you have set up the backend."
}

# 2. Start Frontend (via Docker)
if (Test-Path "$FrontendPath\package.json") {
    Write-Host "Starting Frontend (Next.js) via Docker on port 3000..."
    # Start in a new window
    # We use -v to map the frontend directory to /app
    $DockerCmd = "docker run --rm -it -p 3000:3000 -v ""$FrontendPath`:/app"" -w /app node:24 npm run dev"
    
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "$DockerCmd"
}
else {
    Write-Error "Frontend directory not found at $FrontendPath."
}

Write-Host "Services are starting in separate windows."
