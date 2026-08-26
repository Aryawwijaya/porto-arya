import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileImg from '../assets/P2.remini.jpg';
import TiltCard from '../components/TiltCard';
import BackgroundBlob from '../components/BackgroundBlob';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%', // Trigger slightly earlier
                },
            });

            tl.from('.about-title', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power4.out', // Smoother ease
            })
                .from('.about-img', {
                    x: -50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power4.out',
                }, '-=0.8')
                .from('.about-text', {
                    x: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power4.out',
                }, '-=0.8')
                .from('.about-paragraph', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15, // Tighter stagger
                    ease: 'power3.out',
                }, '-=0.6');
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} className="about-section">
            <BackgroundBlob top="10%" right="-10%" color="rgba(236, 72, 153, 0.15)" />
            <div className="container about-container">
                <h2 className="section-title about-title"><span>About Me</span></h2>

                <div className="about-content">
                    <TiltCard className="about-img about-img-container">
                        <img src={profileImg} alt="Arya Wahyu Wijaya" className="about-img" />
                    </TiltCard>

                    <TiltCard className="about-text about-text-container">
                        <p className="about-paragraph">
                            I'm an <strong className="about-highlight">Informatics graduate</strong> with a strong enthusiasm for technology, data, and continuous learning. I have a growing interest in the field of data including <strong className="about-highlight">data analysis, database management, and data driven decision making</strong>.
                        </p>
                        <p className="about-paragraph">
                            Although I don't yet have direct work experience in the IT field, my internship experience in the hospitality industry strengthened my <strong className="about-highlight">communication, teamwork, and problem solving skills</strong>.
                        </p>
                        <p className="about-paragraph">
                            I'm a <strong className="about-highlight">fast learner</strong> who adapts quickly to new environments and technologies, and I'm eager to apply my knowledge and grow professionally in data analysis and visualization related roles.
                        </p>
                    </TiltCard>
                </div>
            </div>
        </section>
    );
};

export default About;
