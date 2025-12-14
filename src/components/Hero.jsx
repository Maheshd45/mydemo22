
import { useEffect } from "react";
import profile from "../assets/mahesh.jpeg";
import "./Hero.css";

export default function Hero() {

  useEffect(() => {
    console.log = "Mahesh Dasari | Portfolio";
  }, []);

  return (
    <section className="hero">
      <img src={profile} className="hero-img" />

      <h1>
        I'm <span>Mahesh Dasari</span>, <br />
        frontend developer based in India.
      </h1>

      <p>
        I build modern websites using Html, CSS, JavaScript and React.
      </p>

      <div className="hero-btns">
        <a href="/contact" className="btn">Connect with me</a>
        <button className="btn outline">My resume</button>
         
      </div>
    </section>
  );
}


