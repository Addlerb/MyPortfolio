import React from "react";
import { HashRouter } from "react-router-dom";
import Home from "../pages/home/HomeComponent";

export default function Main(props) {
  const { theme, toggleTheme } = props;
  console.log("Main received theme:", theme.body, "toggleTheme:", typeof toggleTheme === "function");

  return (
    <HashRouter basename="/">
      <Home theme={theme} toggleTheme={toggleTheme} />
    </HashRouter>
  );
}