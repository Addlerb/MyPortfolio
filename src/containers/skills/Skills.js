import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/button/Button";
import { skills } from "../../portfolio";
import "./Skills.css";

export default function Skills(props) {
  const theme = props.theme;
  const allSkills = skills.data.flatMap((item) => item.skills);

  return (
    <div className="main" style={{ backgroundColor: theme.body }}> {/* Removed id="skills" */}
      <div className="skills-header-div">
        <p className="skill-button" style={{ color: theme.text }}>
          my skills
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
        >
          <h2
            className="skills-header"
            style={{ color: theme.text, textAlign: "center", backgroundColor: theme.body }}
          >
            Some of my <span style={{ color: theme.text }}>skills</span> and technologies
          </h2>
        </motion.div>
      </div>
      <div className="skills-body-div" style={{ backgroundColor: theme.body }}>
        {allSkills.map((skill) => (
          <div
            key={skill.title}
            className="skill-box"
            style={{ borderColor: theme.text, backgroundColor: theme.body }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
            >
              <img src={skill.image} alt={skill.title} className="skill-img" />
              <div className="skill-text-container">
                <p className="skills-text" style={{ color: theme.text }}>
                  {skill.title}
                </p>
                <p className="skills-text2" style={{ color: theme.secondaryText }}>
                  {skill.skill}
                </p>
                {skill.year && (
                  <p className="skills-text2" style={{ color: theme.secondaryText }}>
                    {skill.year}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
      <Button
        text="More Skills"
        className="skill-button"
        href="https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/"
        theme={theme}
      />
    </div>
  );
}