import htmlLogo from '../assets/htmlLogo.png'
import cssLogo from '../assets/cssLogo.png'
import javascript from '../assets/jsLogo.png' 
import reactLogo from '../assets/reactLogo.png'
import reduxLogo from '../assets/reduxLogo.png' 
import nodeLogo from '../assets/nodeLogo.png'
import expressLogo from '../assets/expressLogo.png'
import mongoDBLogo from '../assets/mongoDBLogo.png'
import jwtLogo from '../assets/jwtLogo.png'
import graphql from '../assets/GraphQlpic.png'
import './MainPart.css'

const MainSection = () => {
    return (
        <section className="experience-section">
            <h2 className="heading-experience">Experience</h2>
            
            <div className="tech-stack-container">
                {/* Frontend Section */}
                <div className="tech-category frontend-category">
                    <div className="category-header">
                        <div className="category-icon">⚛</div>
                        <h3 className="category-title">Frontend</h3>
                    </div>
                    <div className="tech-grid">
                        <div className="tech-item" data-tech="HTML5">
                            <img src={htmlLogo} alt='HTML5'/>
                            <span className="tech-label">HTML</span>
                        </div>
                        <div className="tech-item" data-tech="CSS3">
                            <img src={cssLogo} alt='CSS3'/>
                            <span className="tech-label">CSS</span>
                        </div>
                        <div className="tech-item" data-tech="JavaScript">
                            <img src={javascript} alt='JavaScript'/>
                            <span className="tech-label">JavaScript</span>
                        </div>
                        <div className="tech-item" data-tech="React">
                            <img src={reactLogo} alt="React"/>
                            <span className="tech-label">React</span>
                        </div>
                        <div className="tech-item" data-tech="Redux">
                            <img src={reduxLogo} alt="Redux"/>
                            <span className="tech-label">Redux</span>
                        </div>
                    </div>
                </div>

                {/* Backend Section */}
                <div className="tech-category backend-category">
                    <div className="category-header">
                        <div className="category-icon">⚙</div>
                        <h3 className="category-title">Backend</h3>
                    </div>
                    <div className="tech-grid">
                        <div className="tech-item" data-tech="Node.js">
                            <img src={nodeLogo} alt="Node.js"/>
                            <span className="tech-label">Node.js</span>
                        </div>
                        <div className="tech-item" data-tech="Express">
                            <img src={expressLogo} alt="Express"/>
                            <span className="tech-label">Express</span>
                        </div>
                        <div className="tech-item" data-tech="MongoDB">
                            <img src={mongoDBLogo} alt="MongoDB"/>
                            <span className="tech-label">MongoDB</span>
                        </div>
                        <div className="tech-item" data-tech="JWT">
                            <img src={jwtLogo} alt="JWT"/>
                            <span className="tech-label">JWT</span>
                        </div>
                    </div>
                </div>

                {/* API & Data Layer Section */}
                <div className="tech-category api-category">
                    <div className="category-header">
                        <div className="category-icon">🔗</div>
                        <h3 className="category-title">API & Data Layer</h3>
                    </div>
                    <div className="tech-grid">
                        <div className="tech-item" data-tech="GraphQL">
                            <img src={graphql} alt="GraphQL" />
                            <span className="tech-label">GraphQL</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Connection Lines Decoration */}
            <div className="connections-overlay">
                <svg className="connection-svg" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0066ff" stopOpacity="0.1"/>
                            <stop offset="50%" stopColor="#0066ff" stopOpacity="0.4"/>
                            <stop offset="100%" stopColor="#0066ff" stopOpacity="0.1"/>
                        </linearGradient>
                    </defs>
                    {/* These are decorative connection lines between sections */}
                    <path d="M 250 300 Q 350 250, 450 300" stroke="url(#lineGradient1)" strokeWidth="2" fill="none" className="connection-line"/>
                    <path d="M 550 300 Q 650 250, 750 300" stroke="url(#lineGradient1)" strokeWidth="2" fill="none" className="connection-line"/>
                </svg>
            </div>
        </section>
    )
}

export default MainSection