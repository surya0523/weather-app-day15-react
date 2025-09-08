import React, { useState, useEffect, useContext } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import UnitToggle from "./components/UnitToggle.jsx";
import useWeather from "./hooks/useWeather.js";
import { UnitContext } from "./context/UnitContext.jsx";

const App = () => {
  const [city, setCity] = useState("");
  const { unit } = useContext(UnitContext);
  const { weather, loading } = useWeather(city, unit);

  // ✅ Auto detect location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=${unit}&appid=YOUR_API_KEY`
      )
        .then(res => res.json())
        .then(data => setCity(data.name));
    });
  }, [unit]);

  return (
    <div className="min-h-screen bg-blue-50 p-4">
      <h1 className="text-3xl font-bold text-center mb-4">🌦️ Weather App</h1>
      <UnitToggle />
      <SearchBar setCity={setCity} />
      {loading ? (
        <p className="text-center mt-10 animate-pulse">🔄 Loading weather...</p>
      ) : (
        weather && <WeatherCard data={weather} />
      )}
    </div>
  );
};

export default App;
