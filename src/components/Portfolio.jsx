
import w1 from "../assets/work1.jpg";
import w2 from "../assets/work2.jpg";
import w3 from "../assets/work3.jpg";

export default function Portfolio() {
  return (
    <section className="section">
      <h2>My latest <span>work</span></h2>

      <div className="grid">
        <Work img={w1} />
        <Work img={w2} />
        <Work img={w3} />
        <Work img={w1} />
        <Work img={w2} />
        <Work img={w3} />
      </div>
    </section>
  );
}

function Work({ img }) {
  return (
    <div className="work-card">
      <img src={img} />
    </div>
  );
}