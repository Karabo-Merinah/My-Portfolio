import Profile from '../components/Profile'
import TechnicalSkills from './TechnicalSkills'
import '../styles/About.css'

export default function About() {
  return (
    <div className="about" id="about">

      <div className="about-introduction">
        <Profile />
        <div className="about-content">
          <p className="about-label">ABOUT ME</p>
          <h2>There's more to me
            <span>than code.</span>
          </h2>
          <p>I'm Karabo Merinah, a South African software developer
            driven by curiosity, continuous learning and a desire
            to solve meaningful problems.
          </p>

          <p>My journey in Computer Science has shaped me into
            someone who embraces challenges, values discipline
            and believes that growth comes from stepping beyond
            what is familiar.
          </p>

          <p>Beyond technology, I value academic excellence,
            mentorship and helping others grow.
          </p>

          <div className="education">
            <h3>Education</h3>

            <h4>Diploma in Computer Science</h4>

            <p>Tshwane University of Technology</p>

            <p>2024 – 2026</p>
          </div>

        </div>

      </div>

      <TechnicalSkills />

    </div>
  )
}