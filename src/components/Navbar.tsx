import '../styles/Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="logo">KM.</a>

      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#cv">CV</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <button className="theme-button">Dark mode</button>
        <a href="#cv" className="cv-button">View CV</a>
      </div>
    </header>
  )
}