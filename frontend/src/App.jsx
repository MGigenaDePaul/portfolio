import MainPart from './components/MainPart'
import Projects from './components/Projects'
import FaceLogo from './assets/cvpic1edited.jpg'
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
        <h1 className="title-nav">Full Stack Developer</h1>
        <Link style={margin} to="/projects">Projects</Link>
        <Link style={margin} to="/about">About</Link>
        <Link style={margin} to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MainPart />}/>
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  )
}
export default App