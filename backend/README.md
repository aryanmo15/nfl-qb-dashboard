# Backend

Run a local API that computes toy EPA and pressure-adjusted completion rate.
This uses sample data and does not hit live NFL endpoints.

Setup
1. python -m venv .venv
2. source .venv/bin/activate  (Windows: .venv\Scripts\activate)
3. pip install -r requirements.txt
4. python app.py
API at http://localhost:8000

Endpoints
- GET /api/qb?third_down=true|false&blitz=true|false
- GET /api/qb/compare?names=Patrick Mahomes,Josh Allen&third_down=true&blitz=false
