# Weather demo

A simple FastAPI backend plus React frontend app that shows dummy weather data.

## Structure

- `backend/` FastAPI app with `/api/weather/current` and `/api/weather/forecast`
- `frontend/` Vite React app with BrowserRouter routes for Home, Forecast, and About

## Run locally

1. Start the backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

2. Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

3. Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

The frontend talks to the backend through Vite's `/api` proxy, so the weather pages load without any extra configuration.

## Run in Docker

Build the image from the repository root:

```bash
docker build -t weather-demo .
```

Run it on one port:

```bash
docker run --rm -p 8000:8000 weather-demo
```

Then open `http://localhost:8000`. The FastAPI app serves the built React app from `frontend/dist`, and React Router handles routes like `/forecast` and `/about`.

If you start it without `--rm`, stop and remove the container with:

```bash
docker stop <container-id-or-name>
docker rm <container-id-or-name>
```

To remove the image itself:

```bash
docker rmi weather-demo
```

For a fresh rebuild, you can force Docker to ignore cached layers:

```bash
docker build --no-cache -t weather-demo .
```
