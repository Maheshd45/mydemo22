
import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section className="contact-section">
      <h1 className="contact-title">
        Get in <span>touch</span>
      </h1>

      <div className="contact-container">
    
        <div className="contact-left">
          <h2>Let's <span>talk</span></h2>
          <p>
            I’m currently available to take on new projects.  
            Feel free to send me a message anytime.
          </p>

          <ul className="contact-info">
            <li>📧 maheshdasari2k21@gmail.com</li>
            <li>📞 +91 8978330204</li>
            <li>📍 Bengaluru, India</li>
          </ul>
        </div>

       
        <form className="contact-form" onSubmit={submit}>
          <label>Your Name</label>
          <input placeholder="Enter your name" />

          <label>Your Email</label>
          <input placeholder="Enter your email" />

          <label>Write your message here</label>
          <textarea placeholder="Enter your message" />

          <button className="contact-btn">Submit now</button>

          {done && <p className="success">Message sent ✅</p>}
        </form>
      </div>
    </section>
  );
}
