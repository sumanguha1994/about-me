import navlinks from '../data/navLinks';

function Navbar(){
    return(
          <nav className="navbar">
            <div className="container nav-inner">
            <a href="#home" className="logo">Suman<span>.</span></a>

            <ul className="nav-links">
                {navlinks.map((link)=> {
                    return (
                        <li key={link.id}><a href={`#${link.id}`} >{link.label}</a></li>
                    );
                })}
            </ul>

            <div className="nav-actions">
                <button className="icon-btn" title="Toggle theme">🌙</button>
                <button className="icon-btn menu-btn" title="Menu">☰</button>
            </div>
            </div>
        </nav>
    )
}

export default Navbar;