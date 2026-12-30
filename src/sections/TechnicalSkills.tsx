import { skills } from '../constants/skills'
import '../styles/TechnicalSkills.css'

export default function TechnicalSkills() {
    return (
        <div className="technical-skills" id="skills">
            <h2>My technical toolkit.</h2>
            {skills.map((skill) => (
                <div className="skill-details" key={skill.category}>
                    <h3>{skill.category}</h3>
                    <div className="technologies">

                        {skill.technologies.map((technology) => (
                            <div className="technology" key={technology.name} tabIndex={0} role="img" aria-label={technology.name} >
                                {technology.image ? (
                                    <img src={technology.image} alt="" />
                                ) : (
                                    <p>{technology.name}</p>
                                )}

                                <span className="technology-name" aria-hidden="true">{technology.name}</span>
                            </div>
                        ))}

                    </div>

                </div>
            ))}

        </div>
    )
}