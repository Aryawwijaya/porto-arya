import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from('.hero-tagline', {
                y: 30,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.5,
            })
                .from('.hero-headline', {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, '-=0.5')
                .from('.hero-description', {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, '-=0.5')
                .from('.hero-btn', {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                }, '-=0.5')
                .from('.scroll-indicator', {
                    opacity: 0,
                    y: -10,
                    duration: 1,
                    repeat: -1,
                    yoyo: true,
                    ease: 'power1.inOut',
                });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    const scrollToProjects = () => {
        gsap.to(window, { duration: 1, scrollTo: { y: '#projects', offsetY: 70 }, ease: 'power3.inOut' });
    };

    const scrollToContact = () => {
        gsap.to(window, { duration: 1, scrollTo: { y: '#contact', offsetY: 70 }, ease: 'power3.inOut' });
    };

    return (
        <section id="hero" ref={heroRef} className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-headline">
                        Hi, I'm <br />
                        <span className="gradient-text">Arya Wahyu Wijaya</span>
                    </h1>

                    <p className="hero-description">
                        Passionate about technology, data, and continuous learning.
                        Ready to apply my knowledge and grow professionally in web development and data analysis.
                    </p>

                    {/* BUTTON GROUP */}
                    <div className="hero-btn-group">
                        <TiltCard>
                            <button className="hero-btn hero-btn-primary" onClick={scrollToProjects}>
                                View Projects
                            </button>
                        </TiltCard>

                        <TiltCard>
                            <button className="hero-btn hero-btn-secondary" onClick={scrollToContact}>
                                Contact Me
                            </button>
                        </TiltCard>
                    </div>
                </div>

                <div className="scroll-indicator">
                    <ArrowDown size={24} color="var(--text-secondary)" />
                </div>
            </div>

            <div className="hero-blob"></div>
        </section>
    );
};

export default Hero;
