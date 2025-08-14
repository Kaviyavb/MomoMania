import "./Home.css";
import momoImg from "../assets/momos-hero.jpg";

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img src={momoImg} alt="Delicious Momos" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-text">
        <h1>Fresh, Hot & Delicious <span>Momos</span></h1>
        <p>Bringing the taste of the Himalayas to your plate</p>
        <a href="/menu" className="hero-btn">Order Now</a>  
        
      </div>
    </section>
  );
}

export default Home;
