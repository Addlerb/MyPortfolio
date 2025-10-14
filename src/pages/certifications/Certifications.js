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
        <div className="certifications-header-div">
          <div
            className="section-pill"
            style={{
              color: "#1e40af",
              fontWeight: 700,
              backgroundColor: "#e7f1fd",
            }}
          >
            CERTIFICATIONS
          </div>
          <h2
            className="certifications-header"
            style={{ color: theme.text, textAlign: "center", fontSize: "24px" }}
          >
            My Certifications
          </h2>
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
        <div className="certifications-footer">
          <Button
            text="More Certifications"
            href="https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/"
            theme={theme}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Certifications;