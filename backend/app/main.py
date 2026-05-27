from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles


BASE_DIR = Path(__file__).resolve().parents[2]
FRONTEND_DIR = BASE_DIR / "frontend" / "dist"
ASSETS_DIR = FRONTEND_DIR / "assets"

app = FastAPI(title="Weather API")

app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CURRENT_WEATHER = {
    "city": "San Francisco",
    "temperature": 68,
    "condition": "Partly Cloudy",
    "humidity": 54,
    "wind_kph": 14,
    "feels_like": 70,
}

FORECAST = [
    {"day": "Today", "high": 70, "low": 58, "condition": "Breezy and bright"},
    {"day": "Tomorrow", "high": 72, "low": 57, "condition": "Sunny"},
    {"day": "Friday", "high": 69, "low": 56, "condition": "Clouds in the afternoon"},
]


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/weather/current")
def current_weather():
    return CURRENT_WEATHER


@app.get("/api/weather/forecast")
def weather_forecast():
    return {"city": CURRENT_WEATHER["city"], "days": FORECAST}


@app.get("/")
def serve_react():
    return FileResponse(FRONTEND_DIR / "index.html")


# SPA fallback: React Router handles these paths in the browser
@app.get("/{full_path:path}")
def serve_spa(full_path: str):
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="Not Found")
    return FileResponse(FRONTEND_DIR / "index.html")
