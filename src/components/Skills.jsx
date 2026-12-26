import chips from "../data/chips"

function Skills() {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <p className="section-label">Skills</p>
                <h2 className="section-title">Tools I work with</h2>

                <div className="skills-grid">
                    {chips.map((chip)=> {
                        return (
                            <div key={chip.title} className="skill-card">
                                <h3><span className="skill-icon">{chip.icon}</span> {chip.title}</h3>
                                <div className="chips">
                                    {chip.items.map((item)=> {
                                        return (
                                            <span key={item} className="chip">{item}</span>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Skills