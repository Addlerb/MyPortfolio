import React, { useEffect } from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";
import Projects from "../projects/Projects";
import Experience from "../experience/Experience";
import Education from "../education/EducationComponent";
import Certifications from "../certifications/Certifications";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";

const Home = (props) => {
  const theme = props.theme;

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        console.error(
          "Hash change failed, element not found for id:",
          hash.substring(1),
          "Available IDs:",
          Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
        );
      }
    }

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else {
          console.error(
            "Hash change failed, element not found for id:",
            hash.substring(1),
            "Available IDs:",
            Array.from(document.querySelectorAll("[id]")).map((el) => el.id)
          );
        }
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div style={{ backgroundColor: theme.body, color: theme.text }}>
      <Header theme={theme} toggleTheme={props.toggleTheme} />
      <section id="home" style={{ color: theme.text }}>
        <Greeting theme={theme} />
      </section>
      <section id="skills" style={{ color: theme.text }}>
        <Skills theme={theme} />
      </section>
      <section id="projects" style={{ color: theme.text }}>
        <Projects theme={theme} />
      </section>
      <section id="experience" style={{ color: theme.text }}>
        <Experience theme={theme} />
      </section>
      <section id="certs" style={{ color: theme.text }}>
        <Certifications theme={theme} />
      </section>
      <section id="educations" style={{ color: theme.text }}>
        <Education theme={theme} />
      </section>
      <Footer theme={theme} />
      <TopButton theme={theme} />
    </div>
  );
};

export default Home;
