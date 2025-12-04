import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Linkedin, Github, Instagram } from 'lucide-react';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top 90%',
                },
            });

            tl.from('.footer-title', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
            })
                .from('.footer-text', {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                }, '-=0.6')
                .from('.footer-social a', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                }, '-=0.4')
                .from('.footer-copyright', {
                    opacity: 0,
                    duration: 1,
                    ease: 'power2.out',
                }, '-=0.2');
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer id="contact" ref={footerRef} style={styles.footer}>
            <div className="container" style={styles.container}>
                <h2 className="section-title footer-title" style={{ marginBottom: '2rem' }}><span>Contact Me</span></h2>
                <p className="footer-text" style={styles.text}>
                    Feel free to reach out for collaborations or just a friendly hello!
                </p>

                <div className="footer-social" style={styles.socials}>
                    <TiltCard>
                        <a href="mailto:aryawwijayaa25@gmail.com" style={styles.link} aria-label="Email">
                            <Mail size={24} />
                        </a>
                    </TiltCard>
                    <TiltCard>
                        <a href="https://linkedin.com/in/aryawwijaya/" target="_blank" rel="noopener noreferrer" style={styles.link} aria-label="LinkedIn">
                            <Linkedin size={24} />
                        </a>
                    </TiltCard>
                    <TiltCard>
                        <a href="https://github.com/aryawwijaya" target="_blank" rel="noopener noreferrer" style={styles.link} aria-label="GitHub">
                            <Github size={24} />
                        </a>
                    </TiltCard>
                    <TiltCard>
                        <a href="https://instagram.com/aryawwijaya" target="_blank" rel="noopener noreferrer" style={styles.link} aria-label="Instagram">
                            <Instagram size={24} />
                        </a>
                    </TiltCard>
                </div>

                <div className="footer-copyright" style={styles.copyright}>
                    &copy; {new Date().getFullYear()} Arya Wahyu Wijaya. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        padding: '50px 0',
        backgroundColor: 'rgba(10, 10, 10, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        textAlign: 'center',
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    text: {
        color: 'var(--text-secondary)',
        marginBottom: '2rem',
        fontSize: '1.1rem',
    },
    socials: {
        display: 'flex',
        gap: '2rem',
        marginBottom: '3rem',
    },
    link: {
        color: 'var(--text-color)',
        transition: 'color 0.3s ease, transform 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    copyright: {
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        opacity: 0.7,
    },
};

export default Footer;
