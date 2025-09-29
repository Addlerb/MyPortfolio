import React from "react";
import "./Footer.css";
import { motion } from "framer-motion";

export default function Footer(props) {
  return (
    <div className="footer-div">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div
          className="footer-text"
          style={{ color: props.theme.black }}
        >
          <span>All rights reserved.</span>
          <span style={{ fontSize: "24px", marginTop: "5px" }}>&copy;</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </motion.div>
    </div>
  );
}