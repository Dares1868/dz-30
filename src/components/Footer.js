import React from "react";
import { useDispatch } from "react-redux";
import { clearTodos } from "../store/todoSlice";
import "./Footer.css";

function Footer() {
  const dispatch = useDispatch();

  return (
    <footer className="footer">
      <button onClick={() => dispatch(clearTodos())}>Очистити TODO</button>
      <p>© 2025 SWAPI & TODO App</p>
    </footer>
  );
}

export default Footer;
