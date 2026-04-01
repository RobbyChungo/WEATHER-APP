import React from "react";

const WeatherCard = ({ weather }) => {
  const format = (c) => {
    if (c === "Clouds") return "Cloudy";
    if (c === "Rain") return "Rainy";
    if (c === "Clear") return "Sunny";
    return c;
  };

  return (
    <div className="card">
      <h2>{weather.city}</h2>
      <p>Current Temperature: {weather.temp}°C</p>
      <p>Condition: {format(weather.condition)}</p>
    </div>
  );
};

export default WeatherCard;