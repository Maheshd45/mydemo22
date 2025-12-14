import "./Services.css";

const services = [
  {
    title: "Web Design",
    desc: "Modern and user-friendly web design solutions."
  },
  {
    title: "React Development",
    desc: "Scalable and high-performance React applications."
  },
  {
    title: "UI Design",
    desc: "Clean, intuitive, and visually appealing UI designs."
  },
  {
    title: "Responsive Websites",
    desc: "Fully responsive websites for all devices."
  },
  {
    title: "Landing Pages",
    desc: "High-converting landing pages for businesses."
  },
  {
    title: "Portfolio Sites",
    desc: "Personal and professional portfolio websites."
  }
];

export default function Services() {
  return (
    <section className="section" id="services">
      <h2>
        My <span>Services</span>
      </h2>

      <div className="grid">
        {services.map((service, i) => (
          <div className="card" key={i}>
            <h4>{String(i + 1).padStart(2, "0")}</h4>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}