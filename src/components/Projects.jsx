import { useState } from "react";
import projects from "../data/projects";
import ProjectCard  from "./ProjectCard";

function ProjectsSection() {
    const [filter, setFilter] = useState('All');

    const filteredProjects = (filter !== 'All') ?
    projects.filter((project)=> {
        return project.tags.includes(filter);
    })
    : projects;

    return (
        <section id="projects" className="skills-section">
            <div className="container">
                <p className="section-label">Projects</p>
                <h2 className="section-title">Selected work</h2>

                <div className="project-filters">
                    <button className={filter === 'All' ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter('All')}>All</button>
                    <button className={filter === 'React' ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter('React')}>React</button>
                    <button className={filter === 'Laravel' ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter('Laravel')}>Laravel</button>
                    <button className={filter === 'E-commerce' ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter('E-commerce')}>E-commerce</button>
                    <button className={filter === 'Real-time' ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter('Real-time')}>Real-time</button>
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project) => {
                        return <ProjectCard key={project.id} project={project} />
                    })}
                </div>
            </div>
        </section>
    )
}

export default ProjectsSection;