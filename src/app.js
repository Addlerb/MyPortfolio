import React, { useState } from "react";
import "./app.css";
import Main from "./containers/Main";
import { ThemeProvider } from "styled-components";
import { materialDarkTheme, materialLightTheme } from "./theme";
import { GlobalStyles } from "./global";

function App() {
  const [theme, setTheme] = useState(materialDarkTheme); // Start with dark mode
  const toggleTheme = () => {
    console.log("Toggling theme - Current state:", theme.body);
    const newTheme = theme === materialDarkTheme ? materialLightTheme : materialDarkTheme;
    setTheme(newTheme);
    // Use a callback to log the updated state after render
    setTimeout(() => {
      console.log("Toggled theme - Updated state:", theme.body); // This might still show old state due to closure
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