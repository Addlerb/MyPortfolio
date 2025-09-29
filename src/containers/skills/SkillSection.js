import React from "react";
import "./Skills.css";
import { skills } from "../../portfolio";
import { motion } from "framer-motion";

const SkillSection = (props) => {
  const theme = props.theme;
  const allSkills = skills.data.flatMap((item) => item.skills); 
  return (
    <div className="skills-main-div">
      <div className="skills-text-div debug-border">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 2 }}
        >
          {allSkills.map((skillItem, skillIndex) => (
            <div key={skillIndex} className="skill-box debug-border">
              <img
                className="skill-img"
                src={skillItem.image}
                alt={skillItem.title}
                height={"25px"}
              />
              <div className="skill-text-container">
                <p
                  className="subTitle skills-text"
                  style={{ color: theme.text }}
                >
                  {skillItem.title}
                </p>
                <p
                  className="subTitle skills-text2"
                  style={{ color: theme.text }}
                >
                  {skillItem.skill}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SkillSection;