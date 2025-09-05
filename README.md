# DengueTect – Full‑Stack Web App

DengueTect helps users assess dengue risk through bite image analysis, a guided symptom checklist, and an education hub.

## Tech Stack
- Frontend: React 18 (Vite), Bootstrap 5
- Backend: Flask 3, SQLAlchemy, Flask-Migrate
- Database: SQLite by default (switchable to MySQL via `DATABASE_URL`)
- AI: TensorFlow/Keras pipeline with preprocessing + heuristic fallback

## Project Structure
```
DENGUE/
  backend/
    app.py                 # Flask entry
    models.py              # SQLAlchemy models
    routes/                # API blueprints (auth, users, bites, symptoms, education)
    ml/model.py            # Bite risk classifier
    init_db.py             # Create tables
    requirements.txt
  frontend/
    index.html
    vite.config.js
    package.json
    src/
      main.jsx
      App.jsx
      components/         # Layout and styles
      pages/              # Home, ReportBite, Results, Symptoms, Education, Profile
    public/               # logo.svg, bg-contours.svg
```

## Prerequisites
- Node.js 18+ and npm
- Python 3.10+ (Windows: recommended 64‑bit Python)

## Quick Start

### 1) Backend (Flask)
From the repository root (`DENGUE/`):

Windows PowerShell
```
python -m venv .venv
. .venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```
Create and seed the database:
```
python backend/init_db.py
```
Run the server (default: `http://127.0.0.1:5000`):
```
python backend/app.py
```

Optional environment file `backend/.env`:
```
FLASK_ENV=development
SECRET_KEY=change-me
DATABASE_URL=sqlite:///denguetect.db
ALLOWED_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
MODEL_PATH=  # leave empty unless you have a Keras model file
```

### 2) Frontend (React + Vite)
In another terminal:
```
cd frontend
npm install
npm run dev
```
Dev server runs on `http://127.0.0.1:5173`. It calls the backend via `VITE_API_BASE` (default `http://127.0.0.1:5000`). To override, create `frontend/.env`:
```
VITE_API_BASE=http://127.0.0.1:5000
```

### 3) Build for Production
```
cd frontend
npm run build
```
Serve the built assets (`frontend/dist`) with any static server and host the Flask backend behind a WSGI server.

## Core Features
- Report a Bite: capture/upload, retake, use photo; ML classifier returns Low/Moderate/High risk and confidence; history saved to DB
- Symptoms: guided checklist with a progress bar and server‑side risk scoring; logs stored to DB
- Education Hub: curated articles, videos, infographics from official sources
- Users/Profiles: simple auth (register/login), optional age/location/health conditions, privacy/permissions notes

## API Endpoints (Summary)
- `POST /api/auth/register` – {username, email, password}
- `POST /api/auth/login` – {email, password}
- `GET /api/users/<id>` | `PUT /api/users/<id>`
- `POST /api/bites/analyze` – multipart form: `image`, `user_id`
- `GET /api/bites/history/<user_id>`
- `POST /api/symptoms/submit` – {user_id, symptoms: [keys]}
- `GET /api/symptoms/history/<user_id>`
- `GET /api/education/content`

## Database Schema
- Users: id, username, email, password_hash, age, location, health_conditions
- BiteHistory: id, user_id, image_path, risk_result, created_at
- SymptomLogs: id, user_id, symptoms_selected, risk_level, created_at

## Troubleshooting
- Green screen only in frontend: that’s the global background. Open browser console for errors, hard‑refresh (Ctrl+F5), reinstall deps (`rm -rf node_modules && npm i` on Unix or delete folder on Windows), ensure Node 18+.
- CORS errors: set `ALLOWED_ORIGINS` in `backend/.env` to include the frontend origin.
- Camera blocked: browser requires HTTPS or localhost; use file upload alternative.
- TensorFlow optional: if no model file is provided, the heuristic fallback is used automatically.

## License
For academic/demo purposes; review and adapt before production use.
