import MainPart from './components/MainPart'
import Projects from './components/Projects'
import About from './components/About'
import FaceLogo from './assets/cvpic1edited.jpg'
import './components/Projects'
import './App.css'  

import { Link, Routes, Route, useLocation } from 'react-router-dom'

const App = () => {
  const location = useLocation();

  return (
    <div className="global-container">
      <nav className="main-nav">
        <div className="nav-left">
          <div className="profile-section">
            <img className="face-logo" src={FaceLogo} alt="Miqueas Gigena"/>
            <div className="profile-info">
              <h1 className="profile-name">Miqueas Gigena</h1>
              <p className="profile-tagline">Full Stack Developer</p>
            </div>
          </div>
        </div>
        
        <ul className="nav-links">
          <li>
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/projects" 
              className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}
            >
              <span className="nav-icon">💼</span>
              <span className="nav-text">Projects</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            >
              <span className="nav-icon">👤</span>
              <span className="nav-text">About</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
            >
              <span className="nav-icon">📧</span>
              <span className="nav-text">Contact</span>
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button className="mobile-menu-button" aria-label="Toggle menu">
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<MainPart />}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App