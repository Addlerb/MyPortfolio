import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  *,
  *::after,
  *::before {
    box-sizing: border-box;
  }

  body {
    align-items: center;
    background: ${({ theme }) => theme.body}; /* #F5F7FA from blueTheme */
    color: ${({ theme }) => theme.text}; /* #001C55 for primary text */
    display: flex;
    font-family: Montserrat, sans-serif; /* Matches index.css */
    transition: all 0.25s linear;
  }
`;