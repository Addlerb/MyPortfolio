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
          <div
            className="section-pill"
            style={{
              color: "#1e40af",
              fontWeight: 700,
              backgroundColor: "#e7f1fd",
            }}
          >
            EDUCATION
          </div>
          <h2
            className="educations-header"
            style={{ color: theme.text, textAlign: "center", fontSize: "24px" }}
          >
            My Degrees
          </h2>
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