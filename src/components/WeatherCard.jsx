import React from "react";

const WeatherCard = ({ data }) => {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow text-center">
      <h2 className="text-2xl font-bold mb-2">{data.name}, {data.sys.country}</h2>
      <p className="text-lg">{data.weather[0].description}</p>
      <p className="text-4xl font-bold mt-2">{Math.round(data.main.temp)}°</p>
      <p className="text-sm text-gray-600">Humidity: {data.main.humidity}%</p>
      <p className="text-sm text-gray-600">Feels like: {Math.round(data.main.feels_like)}°</p>
    </div>
  );
};

export default WeatherCard;
