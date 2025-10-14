import React, { useState } from "react";
import "./DegreeCard.css";
import { motion } from "framer-motion";

const DegreeCard = (props) => {
  const degree = props.degree;
  const theme = props.theme;
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const headerTextColor = "#ffffff !important";

  return (
    <div className="degree-card">
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2 }}
      >
        <div className="card-body" style={{ width: "100%" }}>
          <div
            className="body-header"
            style={{ backgroundColor: "#001c55", color: headerTextColor }}
          >
            <p
              className="card-title"
              style={{
                fontWeight: 700,
                color: "#ffffff",
                textShadow: "0 1px 2px rgba(0, 0, 0, 0.3)",
              }}
            >
              {degree.date}
            </p>
            <p
              className="card-title"
              style={{
                fontWeight: 700,
                color: "#ffffff",
                textShadow: "0 1px 2px rgba(0, 0, 0, 0.3)",
              }}
            >
              {degree.degree}
            </p>
          </div>
          <div className="body-header-title">
            <div className="logo-container">
              {!imageError && degree.logo_path ? (
                <img
                  src={degree.logo_path}
                  alt={`${degree.title} logo`}
                  className="degree-logo"
                  style={{
                    borderRadius: "8px",
                  }}
                  onError={handleImageError}
                />
              ) : (
                <div
                  className="logo-fallback"
                  style={{
                    color: theme.text,
                    backgroundColor: theme.highlight + "20",
                  }}
                >
                  {degree.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)
                    .toUpperCase()}
                </div>
              )}
            </div>
            <p className="card-subtitle" style={{ color: theme.text }}>
              {degree.subtitle}
            </p>
            <h4 className="card-title" style={{ color: theme.text }}>
              {degree.title}
            </h4>
            <div className="card-subtitle" style={{ color: theme.text }}>
              {degree.description?.map((description, index) => (
                <span key={index}>
                  {`- ${description}`} <br />
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DegreeCard;
