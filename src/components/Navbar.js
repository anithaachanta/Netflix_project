import React from "react";

function Navbar({ query, setQuery }) {
  return (
    <header className="navbar">
      <h1 className="logo">NETFLIX</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Search movies"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </header>
  );
}

export default Navbar;