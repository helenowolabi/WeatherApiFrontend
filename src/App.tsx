import React, { useState, useEffect } from "react";
import "./App.css";

// TypeScript interfaces for the weather data and error response
interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  wind_speed: number;
  condition: string;
}

interface WeatherError {
  error: string;
  message: string;
}

const WeatherApp: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [cityInput, setCityInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = async (city: string) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const url = `http://127.0.0.1:8000/api/test-weather?city=${encodeURIComponent(
        city
      )}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        // Handle API error response
        const errorData = data as WeatherError;
        throw new Error(
          errorData.message ||
            `Failed to fetch weather data: ${response.status} ${response.statusText}`
        );
      }

      // Handle successful response
      const weatherData = data as WeatherData;
      setWeatherData(weatherData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(cityInput);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeatherData(cityInput);
  };

  return (
    <div className="weather-container">
      <div className="weather-app">
        <h1 className="app-title">Weather App</h1>

        <form onSubmit={handleSubmit} className="weather-form">
          <input
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Enter city name"
            className="city-input"
          />
          <button
            type="submit"
            disabled={loading}
            className={
              loading ? "weather-button button-disabled" : "weather-button"
            }
          >
            {loading ? "Loading..." : "Get Weather"}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <svg
              className="error-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p>{error}</p>
          </div>
        )}

        {weatherData && !loading && (
          <div className="weather-card">
            <div className="location-section">
              <h2 className="city-name">{weatherData.city}</h2>
              <p className="current-date">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="weather-main">
              <div className="temperature">
                {Math.round(weatherData.temperature)}°C
              </div>
              <div className="condition">{weatherData.condition}</div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z"
                    />
                  </svg>
                </div>
                <div className="detail-info">
                  <div className="detail-label">Humidity</div>
                  <div className="detail-value">{weatherData.humidity}%</div>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="detail-info">
                  <div className="detail-label">Wind Speed</div>
                  <div className="detail-value">
                    {weatherData.wind_speed} km/h
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
