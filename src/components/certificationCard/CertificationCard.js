import React from "react";
import { motion } from "framer-motion";
import "./CertificationCard.css";

const CertificationCard = ({ certificate, theme }) => {
  return (
    <div className="certification-card">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
      >
        <div className="cert-header">
          <img
            className="logo_img"
            src={certificate.logo_path}
            alt={certificate.alt_name}
          />
        </div>
        <div className="cert-body">
          <h2 className="cert-body-title" style={{ color: theme.text }}>
            {certificate.title}
          </h2>
          <h3 className="cert-body-subtitle" style={{ color: theme.secondaryText }}>
            {certificate.subtitle}
          </h3>
          <p className="cert-body-year" style={{ color: theme.secondaryText }}>
            {certificate.year}
          </p>
          {certificate.certificate_link && (
            <a
              href={certificate.certificate_link}
              className="credential-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>View Credential</button>
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default CertificationCard;