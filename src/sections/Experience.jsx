import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Briefcase } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import BackgroundBlob from '../components/BackgroundBlob';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
            });

            tl.from('.exp-title', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power4.out',
            })
                .from('.exp-col-title', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                }, '-=0.6')
                .from('.exp-card', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                }, '-=0.6')
                .from('.exp-list li', {
                    x: 20,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'power2.out',
                }, '-=0.4');
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="experience" ref={sectionRef} className="experience-section">
            <BackgroundBlob top="10%" left="-10%" color="rgba(251, 191, 36, 0.15)" />
            <div className="container experience-container">
                <h2 className="section-title exp-title"><span>Experience</span></h2>

                <div className="experience-grid">
                    {/* Education Column */}
                    <div className="experience-column">
                        <h3 className="experience-col-title exp-col-title">
                            <GraduationCap size={28} color="var(--primary-color)" className="experience-col-icon" />
                            Education
                        </h3>

                        <TiltCard className="experience-card exp-card">
                            <div className="experience-card-header">
                                <h4 className="experience-role">Informatics Engineering</h4>
                                <span className="experience-date">2021 - 2025</span>
                            </div>
                            <p className="experience-company">Universitas Gunadarma</p>
                            <p className="experience-detail">GPA: 3.79</p>
                        </TiltCard>

                        <TiltCard className="experience-card exp-card">
                            <div className="experience-card-header">
                                <h4 className="experience-role">Hotel Industry Management</h4>
                                <span className="experience-date">2018 - 2021</span>
                            </div>
                            <p className="experience-company">SMKN 57 JAKARTA</p>
                            <p className="experience-detail">Grade: 83.14</p>
                        </TiltCard>
                    </div>

                    {/* Work Experience Column */}
                    <div className="experience-column">
                        <h3 className="experience-col-title exp-col-title">
                            <Briefcase size={28} color="var(--secondary-color)" className="experience-col-icon" />
                            Work Experience
                        </h3>

                        <TiltCard className="experience-card exp-card">
                            <div className="experience-card-header">
                                <h4 className="experience-role">System Analyst</h4>
                                <span className="experience-date">09/2024 - 12/2024</span>
                            </div>
                            <p className="experience-company">PT. Rasmafish</p>
                            <ul className="experience-list exp-list">
                                <li>Analyzed business requirements and translated them into clear functional specifications for the RasmaFish company profile website.</li>
                                <li>Coordinated with designers and developers to ensure system features, content structure, and workflow aligned with stakeholder needs.</li>
                                <li>Evaluated system performance and user experience, providing recommendations to improve usability, efficiency, and information flow.</li>
                            </ul>
                        </TiltCard>

                        <TiltCard className="experience-card exp-card">
                            <div className="experience-card-header">
                                <h4 className="experience-role">Trainee</h4>
                                <span className="experience-date">07/2019 – 01/2020</span>
                            </div>
                            <p className="experience-company">Dharmawangsa Hotel</p>
                            <ul className="experience-list exp-list">
                                <li>Gained hands-on experience in multiple hotel operational divisions, including Housekeeping, Front Office, Laundry Service, and Public Area Maintenance.</li>
                                <li>Developed strong communication and customer service skills through daily interaction with guests and team members.</li>
                                <li>Improved attention to detail, time management, and problem-solving abilities in a fast-paced work environment.</li>
                                <li>Learned the importance of teamwork, discipline, and responsibility in maintaining service quality and guest satisfaction.</li>
                            </ul>
                        </TiltCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
