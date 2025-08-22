import React from "react";
import "./Header.css";

function Header({ setActiveSection }) {
  return (
    <header>
      <button onClick={() => setActiveSection("swapi")}>SWAPI</button>
      <button onClick={() => setActiveSection("todo")}>TODO</button>
    </header>
  );
}

export default Header;
