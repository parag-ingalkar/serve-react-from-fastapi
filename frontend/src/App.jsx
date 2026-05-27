import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { useEffect, useState } from 'react';

function useWeather(endpoint) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('Unable to load weather data right now.');
        }
      } finally {
        setLoading(false);
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [endpoint]);

  return { data, error, loading };
}

function Layout({ children }) {
  return (
    <div className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">FastAPI + React</p>
          <h1>Weather Pulse</h1>
        </div>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/forecast" className={({ isActive }) => (isActive ? 'active' : '')}>
            Forecast
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
        </nav>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}

function Home() {
  const { data, error, loading } = useWeather('/api/weather/current');

  return (
    <section className="hero card">
      <div>
        <p className="eyebrow">Current conditions</p>
        <h2>Weather snapshot for today</h2>
        <p className="lede">
          This demo uses dummy data from a FastAPI backend and a React frontend with browser routing.
        </p>
      </div>

      {loading && <p className="status">Loading weather...</p>}
      {error && <p className="status error">{error}</p>}
      {data && (
        <div className="weather-grid">
          <div className="metric accent">
            <span>Temperature</span>
            <strong>{data.temperature}°F</strong>
          </div>
          <div className="metric">
            <span>Condition</span>
            <strong>{data.condition}</strong>
          </div>
          <div className="metric">
            <span>Humidity</span>
            <strong>{data.humidity}%</strong>
          </div>
          <div className="metric">
            <span>Wind</span>
            <strong>{data.wind_kph} kph</strong>
          </div>
        </div>
      )}

      <div className="footer-row">
        <p>{data ? `Showing ${data.city}` : 'Weather data powered by the backend API.'}</p>
        <Link to="/forecast" className="button-link">
          See forecast
        </Link>
      </div>
    </section>
  );
}

function Forecast() {
  const { data, error, loading } = useWeather('/api/weather/forecast');

  return (
    <section className="card">
      <p className="eyebrow">3-day outlook</p>
      <h2>Forecast</h2>
      <p className="lede">A quick look at the next few days using the same backend.</p>

      {loading && <p className="status">Loading forecast...</p>}
      {error && <p className="status error">{error}</p>}
      {data && (
        <div className="forecast-list">
          {data.days.map((day) => (
            <article key={day.day} className="forecast-item">
              <div>
                <h3>{day.day}</h3>
                <p>{day.condition}</p>
              </div>
              <div className="temps">
                <strong>{day.high}°</strong>
                <span>{day.low}°</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function About() {
  return (
    <section className="card">
      <p className="eyebrow">About this demo</p>
      <h2>Simple stack, clear separation</h2>
      <p className="lede">
        FastAPI serves the weather endpoints, while React Router keeps the frontend on a few simple pages.
      </p>
      <ul className="notes">
        <li>Backend API lives under /api/weather/*</li>
        <li>Frontend uses BrowserRouter for navigation</li>
        <li>Weather values are hard-coded dummy data</li>
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Layout>
  );
}
