import React, { useState, useEffect } from "react";
import "./Header.css";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { greeting } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader.js";

// Enhanced function to handle smooth scrolling with retry logic
const scrollToSection = (sectionId) => {
  console.log("Scrolling to section:", sectionId);
  const scrollWithRetry = (attempts = 0) => {
    const element = document.getElementById(sectionId);
    if (element) {
      console.log("Found element, scrolling:", element);
      element.scrollIntoView({ behavior: "smooth" });
    } else if (attempts < 3) {
      console.log(`Element not found, retrying... (attempt ${attempts + 1})`);
      setTimeout(() => scrollWithRetry(attempts + 1), 100); // Retry after 100ms
    } else {
      console.error("Element not found after retries with id:", sectionId);
    }
  };
  scrollWithRetry();
};

const HeaderLink = ({ to, children, theme }) => {
  const { body, text, highlight } = theme;

  return (
    <li>
      <NavLink
        to={to}
        activeClassName="active-link"
        exact
        style={{ color: text, padding: "10px 20px" }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = highlight)}
        onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
        onClick={(e) => {
          e.preventDefault();
          const sectionId = to.substring(1);
          console.log("Clicked link for section:", sectionId);
          scrollToSection(sectionId);
        }}
      >
        {children}
      </NavLink>
    </li>
  );
};

const Header = ({ theme: { body, text, highlight }, toggleTheme }) => {
  const [icon, setIcon] = useState("🌙");

  useEffect(() => {
    setIcon(body === "#263238" ? "🌙" : "☀️");
  }, [body]);

  console.log("Header rendered, toggleTheme:", typeof toggleTheme === "function", "theme:", body);
  const handleClick = (e) => {
    e.stopPropagation();
    console.log("Click event triggered on button:", e.target, "Current theme:", body);
    if (typeof toggleTheme === "function") {
      console.log("Executing toggleTheme");
      toggleTheme();
      setTimeout(() => {
        console.log("Post-execution theme in Header:", body);
      }, 0);
    } else {
      console.error("toggleTheme is not a function, received:", toggleTheme);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <SeoHeader />
      <header className="header" style={{ backgroundColor: body, position: "relative", minHeight: "70px" }}>
        <NavLink to="/#home" className="logo" style={{ color: text }} onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}>
          <span className="logo-name">{greeting.logo_name}</span>
        </NavLink>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label className="menu-icon" htmlFor="menu-btn">
          <span className="navicon"></span>
        </label>
        <ul className="menu">
          <HeaderLink to="/#home" theme={{ body, text, highlight }}>
            About me
          </HeaderLink>
          <HeaderLink to="/#skills" theme={{ body, text, highlight }}>
            Skills
          </HeaderLink>
          <HeaderLink to="/#projects" theme={{ body, text, highlight }}>
            Projects
          </HeaderLink>
          <HeaderLink to="/#experience" theme={{ body, text, highlight }}>
            Experience
          </HeaderLink>
          <HeaderLink to="/#educations" theme={{ body, text, highlight }}>
            Education
          </HeaderLink>
        </ul>
        <div className="theme-toggle-container">
          <button
            onClick={handleClick}
            style={{
              background: "none",
              border: `1px solid ${text}`,
              color: text,
              padding: "5px 10px",
              cursor: "pointer",
              margin: "0",
              fontSize: "20px",
            }}
          >
            {icon}
          </button>
        </div>
      </header>
    </motion.div>
  );
};

export default Header;