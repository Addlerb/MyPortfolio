import React, { useState, useEffect } from "react";
import "./Header.css";
import { motion } from "framer-motion";
import { greeting } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader.js";

const scrollToSection = (sectionId) => {
  console.log("Attempting to scroll to section:", sectionId);
  const element = document.getElementById(sectionId);
  if (element) {
    console.log(
      "Found element:",
      element,
      "with id:",
      element.id,
      "scrolling now"
    );
    element.scrollIntoView({ behavior: "smooth" });
  } else {
    console.error(
      "Element not found with id:",
      sectionId,
      "Available IDs:",
      Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
    );
  }
};

const HeaderLink = ({
  to,
  children,
  theme = { body: "#000000", text: "#000000", highlight: "#000000" },
}) => {
  const { body, text, highlight } = theme;

  return (
    <li>
      <a
        href={`#${to}`}
        style={{ color: text, padding: "10px 20px", textDecoration: "none" }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = highlight)}
        onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
        onClick={(e) => {
          e.preventDefault();
          console.log("Clicked link for section:", to);
          scrollToSection(to);
        }}
      >
        {children}
      </a>
    </li>
  );
};

const Header = ({ theme, toggleTheme }) => {
  const {
    body = "#000000",
    text = "#000000",
    highlight = "#000000",
  } = theme || {};

  const [icon, setIcon] = useState("🌙");

  useEffect(() => {
    setIcon(body === "#263238" ? "🌙" : "☀️");
  }, [body]);

  console.log(
    "Header rendered, toggleTheme:",
    typeof toggleTheme === "function",
    "theme:",
    theme
  );
  const handleClick = (e) => {
    e.stopPropagation();
    console.log(
      "Click event triggered on button:",
      e.target,
      "Current theme:",
      body
    );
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
      <header
        className="header"
        style={{
          backgroundColor: body,
          position: "relative",
          minHeight: "70px",
        }}
      >
        <a
          href="#home"
          className={`logo ${body === "#263238" ? "dark-mode" : "light-mode"}`}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <span className="logo-name">{greeting.logo_name}</span>
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label className="menu-icon" htmlFor="menu-btn">
          <span className="navicon"></span>
        </label>
        <ul className="menu">
          <HeaderLink to="skills" theme={{ body, text, highlight }}>
            SKILLS
          </HeaderLink>
          <HeaderLink to="projects" theme={{ body, text, highlight }}>
            PROJECTS
          </HeaderLink>
          <HeaderLink to="experience" theme={{ body, text, highlight }}>
            EXPERIENCE
          </HeaderLink>
          <HeaderLink to="certs" theme={{ body, text, highlight }}>
            CERTIFICATIONS
          </HeaderLink>
          <HeaderLink to="educations" theme={{ body, text, highlight }}>
            EDUCATION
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
