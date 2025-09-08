import { useState, useEffect } from "react";

const API_KEY = "c91c1ed778cc358f64607dfd382a741b"; // 🔑 Replace with your OpenWeatherMap API key

export default function useWeather(city, unit) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;

    setLoading(true);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [city, unit]);

  return { weather, loading };
}
