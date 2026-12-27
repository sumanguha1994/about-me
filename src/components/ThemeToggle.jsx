import { useState, useEffect } from "react";

function selectedTheme() {
    const savedTheme = localStorage.getItem('theme');
    try {
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
    } catch {

    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function ThemeToggle() {
    const [primaryTheme, setPrimaryTheme] = useState(selectedTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = primaryTheme;
        try {
            localStorage.setItem('theme', primaryTheme);
        } catch {

        }
    }, [primaryTheme])

    function toggleTheme() {
        setPrimaryTheme(primaryTheme === 'dark' ? 'light' : 'dark');
    }
    return (
        <button className="icon-btn" title={primaryTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
            {primaryTheme === 'dark' ? '☀️' : '🌙'}
        </button>
    )
}

export default ThemeToggle;