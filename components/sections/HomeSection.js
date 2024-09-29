export default function HomeSection() {
  return (
    <section className="home">
      <header>
        <ul>
          <li>
            <a href="#">HOME</a>
          </li>
          <li>
            <a href="#">ABOUT</a>
          </li>
          <li>
            <a href="#">EVENT</a>
          </li>
          <li>
            <a href="#">SPEAKERS</a>
          </li>
          <li>
            <a href="#">CONTACT US</a>
          </li>
        </ul>
      </header>
      <div className="scroll">
        <span class="dot"></span>
        <span class="dot1"></span>
      </div>
      <div className="text">
        <h1>E-CELL RGIT</h1>
        <h3>Entrepreneurship Cell, Rajiv Gandhi Institute of Technology</h3>
        <br></br>
        <h6>
          Specifically aiming at creating a sustainable and a healthy start-up
          enviornment for students into Entrepreneurship. From imparting quality
          guidance to conducting various events and seminars, the
          Entrepreneurship Cell sows the seeds of Entrepreneurship in the young
          minds.
        </h6>
        <button name="submit" className="butt">
          <span> Know More </span>
        </button>
      </div>
    </section>
  );
}
