// src/containers/education/EducationComponent.js
import React from "react";
import Educations from "../../containers/education/Educations";
import "./EducationComponent.css";
import { motion } from "framer-motion";

const Education = ({ theme }) => {
  return (
    <div className="education-main">
      <div className="basic-education">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
        >
          <div className="heading-div"></div>
        </motion.div>
        <Educations theme={theme} />
      </div>
    </div>
  );
};

export default Education;
