import BlogList from '../assets/blog-project-pic.jpg'


const Projects = () => {
    return (
        <div className="container-projects">
            <h2 className="heading-projects">Projects</h2>
            <p>Here you'll find links to all the GitHub repositories of my projects.</p>
            <ul className='projects-links'>
                <li><a href="https://github.com/MGigenaDePaul/portfolio-project-bloglist">BlogList</a></li>
                <img className="blogListApp-pic" src={BlogList} alt="BlogList-App-pic"/>
                <li><a>other link</a></li>
                <li><a>other link</a></li>
                <li><a>other link</a></li>
            </ul>
        </div>
    )
}

export default Projects