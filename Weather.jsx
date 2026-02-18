import React, { useState } from "react";
import { checkWeather } from "../services/ApiAccess";
import { Oval } from "react-loader-spinner";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({
    loading: false,
    data: null,
    error: false,
  });
  // checkWeather(weather, city.trim(), setWeather);

  const search = (e) => {
    if (e.key === "Enter") {
      checkWeather(weather, city, setWeather);
    }
  };

  return (
    <div className="container">
      <div className="weather-card">
        <h1>🌤️ Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={search}
        />

        {weather.loading && (
          <div className="loader">
            <Oval height={60} width={60} color="#fff" />
          </div>
        )}

        {weather.error && <p className="error">City not found 😢</p>}

        {weather.data && (
          <div className="weather-info">
            <h2>
              {weather.data.name}, {weather.data.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h3>{Math.round(weather.data.main.temp)}°C</h3>

            <div className="details">
              <p>💧 Humidity: {weather.data.main.humidity}%</p>
              <p>💨 Wind: {weather.data.wind.speed} km/h</p>
              <p>🌡️ Feels Like: {weather.data.main.feels_like}°C</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
