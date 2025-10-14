import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/button/Button";
import "./Experience.css";

import FIRSLogo from "../../assets/images/FIRS logo.jpeg";
import NCCLogo from "../../assets/images/NCC Logo.jpeg";
import MercifulLogo from "../../assets/images/Merciful Computer.png";

const Experience = ({ theme }) => {
  const experiences = [
    {
      id: "0",
      company: "Federal Inland Revenue Service (FIRS)",
      location: "FCT, Abuja",
      position: "NYSC IT Support / Web Development Intern",
      duration: "2025 – Present",
      responsibilities: [
        "Developed and maintained internal web applications using React and PHP, enhancing user interfaces.",
        "Collaborated with senior developers to integrate front-end components with backend services.",
        "Participated in code reviews to improve code quality and application performance.",
        "Provided technical support and system diagnostics for internal users.",
        "Contributed to documentation and planning for IT improvements."
      ],
      logo: FIRSLogo,
      alt: "FIRS logo"
    },
    {
      id: "1",
      company: "Nigerian Communications Commission (NCC)",
      location: "FCT, Abuja",
      position: "User Support, IT Intern",
      duration: "2023",
      responsibilities: [
        "Delivered first-line help desk support to users via hotline.",
        "Performed remote troubleshooting and setup of office equipment.",
        "Maintained IT assets and installed hardware and software."
      ],
      logo: NCCLogo,
      alt: "NCC logo"
    },
    {
      id: "2",
      company: "Merciful Computer Centre",
      location: "Oyo, Oyo State",
      position: "User Support, IT Intern",
      duration: "2011 – 2020",
      responsibilities: [
        "Created and edited official documents and correspondences.",
        "Provided computer training and user support for hardware/software issues.",
        "Managed office IT equipment maintenance and administrative tasks."
      ],
      logo: MercifulLogo,
      alt: "Merciful Computer Centre logo"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="experience-main" id="experience">
        <div className="experience-header-div">
          <div
            className="section-pill"
            style={{
              color: "#1e40af",
              fontWeight: 700,
              backgroundColor: "#e7f1fd",
            }}
          >
            WORK EXPERIENCE
          </div>
          <h2
            className="experience-header"
            style={{ color: theme.text, textAlign: "center", fontSize: "24px" }}
          >
            My Professional Experience
          </h2>
        </div>
        <div className="experience-cards-div-main">
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-card">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 2 }}
              >
                <div className="experience-logo">
                  <img src={exp.logo} alt={exp.alt} />
                </div>
                <div className="experience-details">
                  <p className="experience-company" style={{ color: theme.text }}>
                    {exp.company}
                  </p>
                  <p className="experience-position" style={{ color: theme.text }}>
                    {exp.position}
                  </p>
                  <p className="experience-duration" style={{ color: theme.secondaryText }}>
                    {exp.duration} | {exp.location}
                  </p>
                  <ul className="experience-responsibilities">
                    {exp.responsibilities.map((item, index) => (
                      <li key={index} style={{ color: theme.text }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="experience-footer">
          <Button
            text="More Experience"
            href="https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/"
            theme={theme}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;