import "./About.css";
import Goldencrunchvegmomo from "../assets/Goldencrunchvegmomo.jpg";
import AboutMomo from "../assets/AboutMomo.jpg";
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-bg"></div>
      <div className="about-overlay"></div>
      
      <div className="about-content">
        <div className="about-text">
          <h2>About <span>MomoMania</span></h2>
          <p>
            Welcome to <strong>MomoMania</strong> — where every bite is a taste of happiness!  
            We craft freshly steamed and fried momos, inspired by authentic Himalayan flavors.
          </p>
          <p>
            From spicy chicken to cheesy paneer and classic veggie delights, our menu has something 
            to excite every palate. Step in and experience the magic of momos like never before!
          </p>
        </div>
        <div className="about-image">
                     <img src={AboutMomo} alt="Delicious Momos" />
                     {/* <img src={Goldencrunchvegmomo} alt="Delicious Momos" /> */}
        </div>
       
      </div>
    </section>
  );
}

export default About;
