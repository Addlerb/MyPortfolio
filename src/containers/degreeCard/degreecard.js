import React from "react";
import "./DegreeCard.css";
import { motion } from "framer-motion";

const DegreeCard = (props) => {
  const degree = props.degree;
  const theme = props.theme;
  return (
    <div className="degree-card">
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2 }}
      >
        <div
          className="card-body"
          style={{ width: "100%" }}
        >
          <div
            className="body-header"
            style={{ backgroundColor: "#001c55", color: "#ecf9fe" }}
          >
            <p className="card-title">{degree.date}</p>
            <p className="card-title">{degree.degree}</p>
          </div>
          <div className="body-header-title">
            <p
              className="card-subtitle"
              style={{ color: theme.text }}
            >
              {degree.subtitle}
            </p>
            <h4
              className="card-title"
              style={{ color: theme.text }}
            >
              {degree.title}
            </h4>
            <div
              className="card-subtitle"
              style={{ color: theme.text }}
            >
              {degree.description?.map((description, index) => (
                <span key={index}>
                  {`- ${description}`} <br />{" "}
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