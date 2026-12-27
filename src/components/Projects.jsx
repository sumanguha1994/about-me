import { useState } from "react";
import projects from "../data/projects";
import ProjectCard  from "./ProjectCard";

const tags = ['All', ...new Set(projects.flatMap((project)=> project.tags))];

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
                    {tags.map((tag)=> {
                        return <button key={tag} className={filter === tag ? 'filter-btn active' : 'filter-btn'} onClick={()=> setFilter(tag)}>{tag}</button>
                    })}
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