import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import WeatherChart from "./components/WeatherChart";
import InsightBox from "./components/InsightBox";

import { fetchWeather } from "./services/weatherService";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    try {
      setError("");
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Weather Trend Planner</h1>

      <SearchBar onSearch={handleSearch} />

      {error && <p>{error}</p>}

      <WeatherDisplay data={weather} />

      <h2>Temperature Trend</h2>
      <WeatherChart />

      <InsightBox />
    </div>
  );
}

export default App;