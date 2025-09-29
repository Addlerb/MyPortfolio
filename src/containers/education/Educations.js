import React, { Component } from "react";
import "./Educations.css";
import DegreeCard from "../degreeCard/degreecard.js";
import { degrees } from "../../portfolio";
import { motion } from "framer-motion";

class Educations extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="main" id="educations">
        <div className="educations-header-div">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
          >
            <p className="deg-button">Education</p>
            <h2 className="educations-header" style={{ color: theme.text, fontFamily: "Google Sans Regular", fontSize: "20px", textAlign: "center" }}>
              My Degrees
            </h2>
          </motion.div>
        </div>
        <div className="educations-body-div">
          {degrees.degrees.map((degree, index) => (
            <DegreeCard key={index} degree={degree} theme={theme} />
          ))}
        </div>
      </div>
    );
  }
}

export default Educations;