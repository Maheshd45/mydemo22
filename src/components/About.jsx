
import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-section">
    
      <div className="about-left">
        <h1>My Services</h1>
      </div>

     
      <div className="about-right">
        <h2>
          About <span>me</span>
        </h2>

        <p className="about-text">
          I am an experienced Frontend Developer specializing in building
          modern, responsive websites using React and CSS.
        </p>

      
        <div className="skills">
          <Skill title="HTML & CSS" percent="90%" />
             <Skill title="JavaScript" percent="80%" />
          <Skill title="React JS" percent="85%" />
          <Skill title="Next JS" percent="70%" />
        </div>

       
        <div className="stats">
          <div>
            <h3>1</h3>
            <p>Year Experience</p>
          </div>
          <div>
            <h3>20+</h3>
            <p>Projects</p>
          </div>
          <div>
            <h3>15+</h3>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Skill = ({ title, percent }) => {
  return (
    <div className="skill">
      <div className="skill-title">
        <span>{title}</span>
        <span>{percent}</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: percent }}></div>
      </div>
    </div>
  );
};

export default About;