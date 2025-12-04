import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollToPlugin);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const navItems = [
        { name: 'About', target: '#about' },
        { name: 'Skills', target: '#skills' },
        { name: 'Projects', target: '#projects' },
        { name: 'Experience', target: '#experience' },
        { name: 'Contact', target: '#contact' },
    ];

    const handleScroll = (target) => {
        setIsOpen(false); // Close menu on click
        gsap.to(window, { duration: 1, scrollTo: { y: target, offsetY: 70 }, ease: 'power3.inOut' });
    };

    useEffect(() => {
        if (isOpen) {
            gsap.to(menuRef.current, {
                height: 'auto',
                opacity: 1,
                duration: 0.5,
                ease: 'power3.out',
            });
            gsap.fromTo(
                '.mobile-nav-item',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.2, ease: 'power2.out' }
            );
        } else {
            gsap.to(menuRef.current, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: 'power3.in',
            });
        }
    }, [isOpen]);

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    ARYA.
                </div>

                {/* Desktop Menu */}
                <ul className="nav-menu desktop-menu">
                    {navItems.map((item) => (
                        <li key={item.name} className="nav-item">
                            <button onClick={() => handleScroll(item.target)} className="nav-link">
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <div className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>
            </div>

            {/* Mobile Dropdown */}
            <div className="mobile-menu" ref={menuRef} style={{ height: 0, opacity: 0, overflow: 'hidden' }}>
                <ul className="mobile-nav-list">
                    {navItems.map((item) => (
                        <li key={item.name} className="mobile-nav-item">
                            <button onClick={() => handleScroll(item.target)} className="mobile-nav-link">
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
