import React, { useState } from "react";

const SearchBar = ({ setCity }) => {
  const [input, setInput] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (input.trim()) setCity(input.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mb-4 space-x-2">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        className="border px-3 py-2 rounded w-64"
        placeholder="Enter city name"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
