export async function fetchCurrentWeather() {
  const response = await fetch('/api/weather/current');
  if (!response.ok) {
    throw new Error('Failed to fetch current weather');
  }
  return response.json();
}

export async function fetchForecast() {
  const response = await fetch('/api/weather/forecast');
  if (!response.ok) {
    throw new Error('Failed to fetch forecast');
  }
  return response.json();
}
