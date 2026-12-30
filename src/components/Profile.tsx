import '../styles/Profile.css'

export default function Profile() {
  return (
    <div className="profile">
      <div className="profile-image">
        <p>My photograph</p>
      </div>
      <h3>Karabo Merinah.</h3>
      <p className="profile-role">Software Developer</p>
      <p className="profile-status">Open to opportunities</p>
      <a href="#cv" className="profile-button">View CV</a>
    </div>
  )
}