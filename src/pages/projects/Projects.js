import React from "react";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import Button from "../../components/button/Button";
import { motion } from "framer-motion";
import "./Projects.css";

import LanguageTranslatorImage from "../../assets/images/Language Translator Image.png";
import IPTrackerImage from "../../assets/images/IP tracker.png";
import WebAppBankImage from "../../assets/images/Web App Bank.png";
import WeatherAppImage from "../../assets/images/Weather App.png";
import QuoteGeneratorImage from "../../assets/images/Random Quote Generator.png";
import ToDoListImage from "../../assets/images/To Do List.png";

const Projects = ({ theme }) => {
  const data = [
    {
      id: "0",
      name: "Language Translator",
      project: "https://github.com/Addlerb/language-translator",
      live: "https://language-translator-pi-murex.vercel.app/",
      alt: "Language Translator image",
      description:
        "A web application for real-time translation across multiple languages, featuring text input, pronunciation, and text-to-speech functionality.",
      image: LanguageTranslatorImage,
    },
    {
      id: "1",
      name: "IP Tracker",
      project: "https://github.com/Addlerb/ip-tracker",
      live: "https://ip-tracker-new-mu.vercel.app/",
      alt: "IP Tracker image",
      description:
        "An application that takes an IP address as input and displays its geolocation on an interactive map, built with modern web technologies.",
      image: IPTrackerImage,
    },
    {
      id: "2",
      name: "Web App Bank",
      project: "https://github.com/Addlerb/web-bank-app",
      live: "https://web-bank-app-rust.vercel.app/",
      alt: "Web App Bank image",
      description:
        "A frontend-based e-commerce platform simulating a banking application, featuring account management, transactions, and a responsive UI.",
      image: WebAppBankImage,
    },
    {
      id: "3",
      name: "Weather App",
      project: "https://github.com/Addlerb/Weather-App",
      live: "https://weather-app-theta-ebon-69.vercel.app/",
      alt: "Weather App image",
      description:
        "A weather forecasting application that provides real-time weather data for user-specified locations, with a clean and intuitive interface.",
      image: WeatherAppImage,
    },
    {
      id: "4",
      name: "Quote Generator",
      project: "https://github.com/Addlerb/Quote-Generator",
      live: "https://quote-generator-beryl-phi.vercel.app/",
      alt: "Quote Generator image",
      description:
        "A web app that generates random inspirational quotes, allowing users to share them on social media or copy them easily.",
      image: QuoteGeneratorImage,
    },
    {
      id: "5",
      name: "To Do List",
      project: "https://github.com/Addlerb/todo-app",
      live: "https://todo-app-eta-murex.vercel.app/",
      alt: "To Do List image",
      description:
        "A task management application for creating, editing, and tracking to-do items, with features like task prioritization and local storage.",
      image: ToDoListImage,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="projects-main" id="projects">
        <p className="projects-button">My Projects</p>
        <h2 style={{ color: theme.text }}>
          Some of the Projects I've{" "}
          <span style={{ color: theme.text }}>Worked</span> and Collaborated on
        </h2>
        <div className="repo-cards-div-main">
          {data.map((repo) => (
            <GithubRepoCard key={repo.id} repo={repo} theme={theme} />
          ))}
        </div>
        <Button
          text="More Projects"
          className="project-button"
          href="https://vercel.com/abdulsalam-adeyanjus-projects"
          theme={theme}
        />
      </div>
    </motion.div>
  );
};

export default Projects;