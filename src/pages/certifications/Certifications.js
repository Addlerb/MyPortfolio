import React from "react";
import { motion } from "framer-motion";
import Button from "../../components/button/Button";
import CertificationCard from "../../components/certificationCard/CertificationCard";
import { certifications } from "../../portfolio";
import "./Certifications.css";

const Certifications = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="certifications-main" id="certs">
        <div className="certs-header-div">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
          >
            <p className="certs-button">Certifications</p>
            <h2 className="certs-header" style={{ color: theme.text, fontFamily: "Google Sans Regular", fontSize: "20px", textAlign: "center" }}>
              My <span style={{ color: theme.text }}>Certifications</span>
            </h2>
          </motion.div>
        </div>
        <div className="certs-body-div">
          {certifications.certifications.map((cert) => (
            <CertificationCard
              key={cert.id}
              certificate={cert}
              theme={theme}
            />
          ))}
        </div>
        <Button
          text="More Certifications"
          className="certs-button"
          href="https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/"
          theme={theme}
        />
      </div>
    </motion.div>
  );
};

export default Certifications;