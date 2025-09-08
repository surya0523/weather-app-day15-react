import React, { useContext } from "react";
import { UnitContext } from "../context/UnitContext.jsx";

const UnitToggle = () => {
  const { unit, setUnit } = useContext(UnitContext);

  return (
    <div className="flex justify-center mb-4">
      <button
        onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
        className="px-4 py-1 rounded border bg-gray-100 hover:bg-gray-200"
      >
        {unit === "metric" ? "Switch to °F" : "Switch to °C"}
      </button>
    </div>
  );
};

export default UnitToggle;
