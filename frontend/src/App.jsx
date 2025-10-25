import MainPart from './components/MainPart'
import Projects from './components/Projects'
import About from './components/About'
import FaceLogo from './assets/cvpic1edited.jpg'
import './components/Projects'
import './App.css'  

import { Link, Routes, Route } from 'react-router-dom'
const App = () => {

  const margin = {
      margin: '10px'
  }
  return (
    <div className="global-container">
      <nav>
        <img className="face-logo" src={FaceLogo} alt="my-face"/>
        <h1 className="title-nav">Miqueas Gigena</h1>
        <ul className="nav-links">
          <li><Link style={margin} to="/">Home</Link></li>
          <li><Link style={margin} to="/projects">Projects</Link></li>
          <li><Link style={margin} to="/about">About</Link></li>
          <li><Link style={margin} to="/contact">Contact</Link></li>
        </ul>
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