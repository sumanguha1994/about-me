import facts from "../data/facts";

function About() {
    return (
        <section id="about">
            <div className="container">
                <p className="section-label">About me</p>
                <h2 className="section-title">A developer who likes clean,<br />working software.</h2>

                <div className="about-grid">
                    <div className="about-text">
                        <p>
                            I'm a <strong>full-stack developer</strong> who has spent 7+ years building web
                            applications with <strong>Laravel, PHP, React and Node.js</strong>. I enjoy designing
                            the whole flow — the database, the REST API, and the screen the user finally touches.
                        </p>
                        <p>
                            I've solo-built platforms like an online tutoring system with live video classNamees,
                            an enterprise ESG audit tool, and procurement systems with multi-level approvals.
                        </p>
                        <p>
                            I care about <strong>clean architecture</strong> (MVC, SOLID, Repository Pattern),
                            <strong>security</strong> (JWT, OAuth, RBAC) and shipping with <strong>CI/CD</strong>.
                        </p>
                    </div>

                    <ul className="fact-list">
                        {facts.map((fact)=> {
                            return (
                                <li key={fact.label}><span>{fact.label}</span><span>{fact.value}</span></li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default About;