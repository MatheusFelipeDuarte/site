
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { translations } from '../translations';
import { Globe } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ lang, toggleLang }) => {
    const t = translations[lang].nav;
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(targetId);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1.5rem 0',
                background: scrolled ? 'rgba(10, 10, 10, 0.8)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                transition: 'all 0.3s ease'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" onClick={(e) => handleNavClick(e, 'hero')} style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
                    Matheus<span style={{ color: 'var(--accent)' }}>.</span>
                </a>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <a href="#about" onClick={(e) => handleNavClick(e, 'about')} style={{ fontSize: '0.9rem', fontWeight: '500' }}>{t.about}</a>
                    <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} style={{ fontSize: '0.9rem', fontWeight: '500' }}>{t.projects}</a>
                    <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} style={{ fontSize: '0.9rem', fontWeight: '500' }}>{t.contact}</a>

                    <button
                        onClick={toggleLang}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '20px',
                            color: 'var(--text-secondary)',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                        }}
                    >
                        <Globe size={16} />
                        {lang.toUpperCase()}
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
