import React, { useState } from "react";
import "./app.css";
import Main from "./containers/Main";
import { ThemeProvider } from "styled-components";
import { materialDarkTheme, materialLightTheme } from "./theme";
import { GlobalStyles } from "./global";

function App() {
  const [theme, setTheme] = useState(materialDarkTheme); 
  const toggleTheme = () => {
    console.log("Toggling theme - Current state:", theme.body);
    const newTheme = theme === materialDarkTheme ? materialLightTheme : materialDarkTheme;
    setTheme(newTheme);
    setTimeout(() => {
      console.log("Toggled theme - Updated state:", theme.body); 
    }, 0);
  };

  console.log("App rendering with theme:", theme.body);

  return (
    <ThemeProvider theme={theme}>
      <>
        <GlobalStyles />
        <div>
          <Main theme={theme} toggleTheme={toggleTheme} />
        </div>
      </>
    </ThemeProvider>
  );
}

export default App;