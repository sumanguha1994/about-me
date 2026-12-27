import { useEffect, useState } from "react";

function BackToTop() {
    const [visiable, setVisiable] = useState(false);
    useEffect(() => {
        function handleScroll() {
            setVisiable(window.scrollY > 400);
        }

        handleScroll();
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    function goToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (!visiable) {
        return;
    }

    return (
        <button class="icon-btn to-top" title="Back to top" onClick={goToTop} aria-label="Back to top">↑</button>
    )
}

export default BackToTop