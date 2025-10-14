import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/button/Button";
import { skills } from "../../portfolio";
import "./Skills.css";

function isDark(bgColor) {
  const darkBackgrounds = ["#263238", "#1d0c41", "#000000", "#031E26", "#21052C"];
  return darkBackgrounds.includes(bgColor.toLowerCase());
}

export default function Skills(props) {
  const theme = props.theme;
  const allSkills = skills.data.flatMap((item) => item.skills);

  const headingColor = isDark(theme.body) ? "#fff" : "#55198b";

  return (
    <div className="main" style={{ backgroundColor: theme.body }}>
      <div className="skills-header-div">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div
            className="section-pill"
            style={{
              color: isDark(theme.body) ? "#1e40af" : "#1e40af",
              fontWeight: 700,
              backgroundColor: "#e7f1fd",
            }}
          >
            MY SKILLS
          </div>
          <h2
            className="skills-header"
            style={{
              color: headingColor,
              textAlign: "center",
              backgroundColor: theme.body,
              textShadow: isDark(theme.body) ? "0 2px 8px rgba(0,0,0,0.2)" : "none",
              fontSize: "24px", 
            }}
          >
            Some of my skill and technologies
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
      <div className="skills-footer">
        <Button
          text="More Skills"
          href="https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/"
          theme={theme}
        />
      </div>
    </div>
  );
}