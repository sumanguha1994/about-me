import stats from "../data/stats";
import photo from '../assets/me.jpeg';

function HeroSection() {
    return (
        <header className="hero" id="home">
            <div className="container">
                <div className="hero-grid">
                    <div>
                        <div className="status-pill"><span className="status-dot"></span> Open to new opportunities</div>
                        <div className="hero-title-row">
                            <h1>Hi, I'm <span className="highlight">Suman</span>.<br />I build web apps end to end.</h1>
                            <img src={photo} alt="Suman Guha Neogi" className="hero-avatar" width="84" height="84" />
                        </div>
                        <p className="hero-role">// Full-Stack Developer · PHP · Laravel · React · Node.js</p>
                        <p className="hero-intro">
                            7+ years turning business problems into fast, secure web applications —
                            from e-commerce and CRM to e-learning and procurement platforms.
                        </p>
                        <div className="hero-cta">
                            <a href="#projects" className="btn btn-primary">View my work →</a>
                            <a href="/Suman_Guha_Neogi_CV.docs" className="btn btn-outline" download>⬇ Download CV</a>
                        </div>
                    </div>
                    <div className="hero-side">
                        <div className="hero-photo">
                            <img src={photo} alt="Suman Guha Neogi" width="600" height="600" />
                        </div>
                        <div className="hero-card">
                            <div className="code-top"><i></i><i></i><i></i></div>
                            <pre className="code-body">
                                <span className="k">const</span> suman = {'{'}{'\n'}
                                {'  '}role: <span className="s">'Full-Stack Developer'</span>,{'\n'}
                                {'  '}location: <span className="s">'Kolkata, India'</span>,{'\n'}
                                {'  '}backend: [<span className="s">'Laravel'</span>, <span className="s">'Node.js'</span>],{'\n'}
                                {'  '}frontend: [<span className="s">'React'</span>, <span className="s">'JavaScript'</span>],{'\n'}
                                {'  '}database: [<span className="s">'MySQL'</span>, <span className="s">'MongoDB'</span>],{'\n'}
                                {'  '}<span className="c">// always learning ✨</span>{'\n'}
                                {'}'};
                            </pre>
                        </div>
                    </div>
                </div>

                <div className="stats">
                    {stats.map((item) => {
                        return (
                            <div key={item.id} className="stat">
                                <div className="stat-num">{item.num} {item.plus && <span>+</span>}</div>
                                <div className="stat-label">{item.label}</div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </header>
    )
}

export default HeroSection;