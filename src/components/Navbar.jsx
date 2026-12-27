import { useState } from 'react';
import navlinks from '../data/navLinks';
import ThemeToggle from './ThemeToggle';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className={menuOpen ? 'navbar nav-open' : 'navbar'}>
            <div className="container nav-inner">
                <a href="#home" className="logo">Suman<span>.</span></a>

                <ul className="nav-links">
                    {navlinks.map((link) => {
                        return (
                            <li key={link.id}><a href={`#${link.id}`} onClick={() => setMenuOpen(false)}>{link.label}</a></li>
                        );
                    })}
                </ul>

                <div className="nav-actions">
                    <ThemeToggle />
                    <button className="icon-btn menu-btn" title="Menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;