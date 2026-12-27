import projects from "../data/projects";

const BADGES = {
  wip: { text: 'In progress', className: 'badge wip' },
  solo: { text: 'Solo build', className: 'badge solo' },
  personal: { text: 'Personal', className: 'badge solo' },
  team: { text: 'Team', className: 'badge' },
};

function ProjectCard() {
    return (
        <section id="projects" className="skills-section">
            <div className="container">
                <p className="section-label">Projects</p>
                <h2 className="section-title">Selected work</h2>

                <div className="project-filters">
                    <button className="filter-btn active">All</button>
                    <button className="filter-btn">React</button>
                    <button className="filter-btn">Laravel</button>
                    <button className="filter-btn">E-commerce</button>
                    <button className="filter-btn">Real-time</button>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => {
                        const badge = BADGES[project.badge];
                        return (
                            <article key={project.id} className="project-card">
                                <div className="project-top">
                                    <div className="project-emoji">{project.emoji}</div>
                                    <span className={badge.className}>{badge.text}</span>
                                </div>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tech-list">
                                    {project.tech.map((tech)=> {
                                        return (
                                            <span key={tech} className="tech">{tech}</span>
                                        )
                                    })}
                                </div>
                                <div className="project-links">
                                    {project.links.map((link)=> {
                                        return (
                                            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>
                                        )
                                    })}
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ProjectCard;