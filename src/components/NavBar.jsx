import FaceLogo from '../assets/logo.jpg'
import './NavBar.css'

const NavBar = () => {
    return (
        <nav>
                <img className="face-logo" src={FaceLogo} alt="imagen_logo"/>
                <h1 className="title-nav">Full Stack Developer</h1>
                <ul className="nav-links">
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
        </nav>
    )
}

export default NavBar