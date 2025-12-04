import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart2, Brain, Database, Code, Sigma } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import BackgroundBlob from '../components/BackgroundBlob';

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
    {
        category: 'Data Analysis',
        icon: <BarChart2 size={40} color="#8b5cf6" />,
        items: ['Tableau', 'PowerBI', 'MicrosoftExcel', 'Google Sheets', 'Data Cleaning', 'Data Visualization'],
    },
    {
        category: 'Machine Learning',
        icon: <Brain size={40} color="#ec4899" />,
        items: ['Python', 'Scikit-learn', 'TensorFlow', 'Keras', 'Model Training', 'Evaluation', 'Data Preprocessing', 'Classification', 'Regression'],
    },
    {
        category: 'Database Administration',
        icon: <Database size={40} color="#6366f1" />,
        items: ['MySQL', 'SQL Querying', 'Database Design', 'Backup & Recovery', 'Data Modeling', 'phpMyAdmin'],
    },
    {
        category: 'Data Science',
        icon: <Sigma size={40} color="#10b981" />,
        items: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Matplotlib', 'Jupyter'],
    },
    {
        category: 'Web Developing',
        icon: <Code size={40} color="#3b82f6" />,
        items: ['React', 'NextJS', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'NodeJS'],
    },
];

const Skills = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
            });

            tl.from('.skills-title', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power4.out',
            })
                .from('.skill-card', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                }, '-=0.5')
                // Animate elements inside the cards for extra satisfaction
                .from('.skill-icon', {
                    scale: 0,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'back.out(1.7)',
                }, '-=0.5')
                .from('.skill-category', {
                    y: 20,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out',
                }, '-=0.8')
                .from('.skill-tag', {
                    y: 10,
                    opacity: 0,
                    duration: 0.4,
                    stagger: 0.02, // Fast ripple effect
                    ease: 'power2.out',
                }, '-=0.5');
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={sectionRef} className="skills-section">
            <BackgroundBlob top="20%" left="-5%" color="rgba(139, 92, 246, 0.15)" />
            <div className="container skills-container">
                <h2 className="section-title skills-title"><span>Skills & Expertise</span></h2>

                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <TiltCard key={index} className="skill-card">
                            <div className="skill-icon skill-icon-container">{skill.icon}</div>
                            <h3 className="skill-category skill-category-title">{skill.category}</h3>
                            <div className="skill-tags-container">
                                {skillsData[index].items.map((item, idx) => (
                                    <span key={idx} className="skill-tag skill-tag-item">{item}</span>
                                ))}
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
