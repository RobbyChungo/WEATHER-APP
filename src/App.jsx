

import React, { useState } from "react";
import "./App.css";
import { fetchWeather, processForecast } from "./services/weatherService.jsx";
import WeatherChart from "./components/WeatherChart.jsx";
import Insight from "./components/Insight.jsx";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const handleSearch = async () => {
    if (!city) return;

    const data = await fetchWeather(city);

    if (!data) {
      alert("City not found");
      return;
    }

    setWeather(data.current);
    setForecast(processForecast(data.forecast));
  };

  return (
    <div className="app">
      <div className="container">
        
        {/* SEARCH BAR */}
        <div className="search-bar">
          <label>Enter city:</label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="London"
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {/* WEATHER BOX */}
        {weather && (
          <>
            <div className="weather-card">
              <h2>{weather.city}</h2>
              <p>Current Temperature: {weather.temp}°C</p>
              <p>Condition: {weather.condition}</p>
            </div>

            {/* GRAPH */}
            <div className="section">
              <h3>Temperature Trend</h3>
              <WeatherChart data={forecast} />
            </div>

            {/* INSIGHT */}
            <div className="section">
              <h3>Insight</h3>
              <Insight data={forecast} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default App;