import React from "react";
import "./Header.css";
import { motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom"; 
import { greeting } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader.js";

const HeaderLink = ({ to, children, theme }) => {
  return (
    <li>
      <NavLink
        to={to}
        activeStyle={{ fontWeight: "bold", color: theme.highlight }} 
        style={{ color: theme.text }}
        onMouseEnter={(event) => onMouseEnter(event, theme.highlight)}
        onMouseOut={(event) => onMouseOut(event)}
      >
        {children}
      </NavLink>
    </li>
  );
};

const Header = ({ theme: { body, text, highlight } }) => {
  const link = "/home";
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <SeoHeader />
      <div>
        <header className="header">
          <NavLink
            to={link}
            className="logo"
            style={{ color: text }}
          >
            <span className="logo-name">{greeting.logo_name}</span>
          </NavLink>
          <input
            className="menu-btn"
            type="checkbox"
            id="menu-btn"
          />
          <label
            className="menu-icon"
            htmlFor="menu-btn"
          >
            <span className="navicon"></span>
          </label>
          <ul
            className="menu"
            style={{ backgroundColor: body }}
          >
            <HeaderLink
              to="/#about"
              theme={{ body, text, highlight }}
            >
              About me
            </HeaderLink>
            <HeaderLink
              to="/#skills"
              theme={{ body, text, highlight }}
            >
              Skills
            </HeaderLink>
            <HeaderLink
              to="/#projects"
              theme={{ body, text, highlight }}
            >
              Projects
            </HeaderLink>
            <HeaderLink
              to="/#experience"
              theme={{ body, text, highlight }}
            >
              Experience
            </HeaderLink>
            <HeaderLink
              to="/#educations"
              theme={{ body, text, highlight }}
            >
              Education
            </HeaderLink>
          </ul>
        </header>
      </div>
    </motion.div>
  );
};

const onMouseEnter = (event, color) => {
  const el = event.target;
  el.style.backgroundColor = color;
};

const onMouseOut = (event) => {
  const el = event.target;
  el.style.backgroundColor = "transparent";
};

export default Header;