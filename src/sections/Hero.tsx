import '../styles/Hero.css'

export default function Hero() {
  return (
    <div className="hero" id="home">
      <div className="hero-content">
        <p className="hero-role">Software Developer / South Africa</p>
        <h1> Turning curiosity
          <span>into capability.</span>
        </h1>

        <p className="hero-description">
          I'm Karabo Merinah Sekosana, a Computer Science
          graduate passionate about building meaningful
          software and continuously expanding my capabilities.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="work-button">Explore my work</a>
          <a href="#cv" className="cv-button">View CV</a>
        </div>
      </div>

      <div className="hero-image">
        <p>My photograph</p>
      </div>
    </div>
  )
}