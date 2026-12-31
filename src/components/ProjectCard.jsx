const BADGES = {
    wip: { text: 'In progress', className: 'badge wip' },
    solo: { text: 'Solo build', className: 'badge solo' },
    personal: { text: 'Personal', className: 'badge solo' },
    team: { text: 'Team', className: 'badge' },
};

function Card({ project }) {
    const badge = BADGES[project.badge];
    return (
        <article className="project-card">
            {(project.preview || project.poster) && (
                <div className="project-preview">
                    {project.preview
                        ? <video src={project.preview} poster={project.poster} autoPlay muted loop playsInline preload="metadata" />
                        : <img src={project.poster} alt="" loading="lazy" />}
                </div>
            )}
            <div className="project-top"></div>
            <div className="project-top">
                <div className="project-emoji">{project.emoji}</div>
                <span className={badge.className}>{badge.text}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">
                {project.tech.map((tech) => {
                    return (
                        <span key={tech} className="tech">{tech}</span>
                    )
                })}
            </div>
            {project.links.length > 0 && (
                <div className="project-links">
                    {project.links.map((link) => {
                        return (
                            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>
                        )
                    })}
                </div>
            )}
        </article>
    )
}

export default Card