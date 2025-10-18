# NFL QB Analytics Dashboard

Production style student project that analyzes NFL quarterback performance from play by play data. 
The backend computes toy EPA per play and pressure adjusted completion rate. 
The frontend shows a leaderboard and a compare view with filters for third down and pressure.

## Features
- Leaderboard for key passing metrics
- Compare any set of quarterbacks
- Toggle third down only or exclude it
- Toggle pressured plays only or no pressure
- Ready for portfolio with clear structure and license

## Tech Stack
- Backend: Python, Flask, Pandas, NumPy
- Frontend: React, Vite
- Styling: inline styles kept intentionally simple
- Data: generated sample play by play. Can be swapped for real data

## Quickstart

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py
# API runs at http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

## API Endpoints
- GET /api/qb with optional third_down=true or false and blitz=true or false
- GET /api/qb/compare with names=Name1,Name2 and the same optional filters

## Data Notes
The EPA model in backendapp.py is a simple educational approximation. 
For real analysis replace backend/sample_pbp.csv with play by play data and update the model.

## Roadmap Ideas
- Real EPA model using field position and score
- Split by formation and personnel
- Add charts and spark lines
- Persist seasons and weeks
- Docker and CI

## Screenshots
Add screenshots in a screenshots folder and link them here after you run the app locally.
Example placeholders
- screenshotsleaderboard.png
- screenshotscompare.png

## License
This project is currently unlicensed. All rights reserved.
