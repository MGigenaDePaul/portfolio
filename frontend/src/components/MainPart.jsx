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
        <section>
            <h2 className="heading-experience">Experience</h2>
            <div className="headings-below-experience">
            <h3>Frontend</h3>
            <h3>Backend</h3>
            <h3>Api & Data Layer</h3>
            </div>
            <div className="frontendBackendAndDataLayer-container">
                <div className="frontend-logos">
                    <img src={htmlLogo} alt='html-logo'/>
                    <img src={cssLogo} alt='css-logo'/>
                    <img src={javascript} alt='javascriptlogo'/>
                    <img src={reactLogo} alt="react-logo"/>
                    <img src={reduxLogo} alt="redux-logo"/>
                </div>
                <div className="backend-logos">
                    <img src={nodeLogo} alt="node-logo"/>
                    <img src={expressLogo} alt="express-logo"/>
                    <img src={mongoDBLogo} alt="mongoDB-logo"/>
                    <img src={jwtLogo} alt="jwt-logo"/>
                </div>
                <div className="apiAndDataLayer-logos">
                    <img src={graphql} alt="graphql-logo" />
                </div>
            </div>
        </section>
    )
}

export default MainSection