import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, FileSpreadsheet, ScanFace, ExternalLink, Code, Stethoscope, Fish } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import BackgroundBlob from '../components/BackgroundBlob';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
    {
        title: 'Medical Cost Prediction ( Data Science Project)',
        date: '06/2025',
        description: 'Built a Linear Regression model to predict individual medical costs using demographic and lifestyle features. Performed end-to-end data preprocessing, including data validation, duplicate removal, outlier handling, scaling, and one-hot encoding. Conducted exploratory data analysis (EDA) and achieved ~79.17% prediction accuracy.',
        tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib'],
        icon: <Stethoscope size={48} color="#ef4444" />,
        color: '#7f1d1d', // Dark red bg
        detailsLink: 'https://drive.google.com/file/d/1KWtrOk9BgdrN5tZRnp2haKqr1nLjxq8D/view?usp=drive_link',
        codeLink: 'https://github.com/Aryawwijaya/Project_DataScience_Aryawwijaya',
    },
    {
        title: 'Company Profile - RasmaFish',
        date: '09/2024 – 12/2024',
        description: 'Developed a responsive company profile website showcasing RasmaFish’s fish and shrimp farming operations and its liquid fermented feed products. Designed clean and user-friendly navigation to improve visitor experience and highlight key product offerings. Optimized site structure and performance to ensure fast loading times and smooth cross-device browsing.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        icon: <Fish size={48} color="#0ea5e9" />,
        color: '#0c4a6e', // Dark sky blue bg
        detailsLink: 'https://drive.google.com/file/d/1ut19aqyUY9Jw3j9PNBrOynFfQJLNEIHY/view?usp=sharing',
        codeLink: null,
    },
    {
        title: 'Company Profile - Taman Selini',
        date: '02/2024 – 06/2024',
        description: 'Developed a responsive static website to promote villa services, gallery, and contact information. Focused on user-friendly navigation and visually appealing design to attract potential guests. Optimized site performance and structure to ensure smooth browsing experience.',
        tech: ['HTML', 'CSS', 'Bootstrap'],
        icon: <Building2 size={48} color="#60a5fa" />,
        color: '#1e3a8a', // Dark blue bg
        detailsLink: 'https://tamanselinibali.com',
        codeLink: null,
    },
    {
        title: 'Kemendikbud Literacy Campaign',
        date: '04/2024 – 08/2024',
        description: 'Contributed to a national literacy campaign organized by the Ministry of Education. Collected, validated, and entered participant data from several major cities in Indonesia. Ensured data accuracy and consistency for reporting and coordination purposes.',
        tech: ['Excel', 'Google Sheets', 'Data Entry'],
        icon: <FileSpreadsheet size={48} color="#34d399" />,
        color: '#064e3b', // Dark green bg
        detailsLink: null,
        codeLink: null,
    },
    {
        title: 'Facial Emotion Detection',
        date: '03/2025 – 08/2025',
        description: 'Built a CNN model to classify facial emotions such as happiness, sadness, anger, and surprise. Implemented real-time emotion detection using OpenCV. Applied data preprocessing and augmentation to improve model accuracy. Integrated the model into an interactive web app using Streamlit.',
        tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
        icon: <ScanFace size={48} color="#fbbf24" />,
        color: '#451a03', // Dark orange/brown bg
        detailsLink: 'https://drive.google.com/file/d/1aSQpw_n-_hgnOkzNFoxxz2YH7b6fTLub/view?usp=sharing',
        codeLink: 'https://github.com/Aryawwijaya/Skripsi_Arya-Wahyu-Wijaya',
    },
];

const Projects = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
            });

            tl.from('.projects-title', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power4.out',
            })
                .from('.project-card', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                }, '-=0.5')
                .from('.project-content > *', { // Animate direct children of content div
                    y: 20,
                    opacity: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out',
                }, '-=0.5');
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="projects-section">
            <BackgroundBlob top="50%" right="-15%" color="rgba(16, 185, 129, 0.15)" />
            <div className="container projects-container">
                <h2 className="section-title projects-title"><span>Projects</span></h2>

                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <TiltCard key={index} className="project-card" style={{ borderTop: `5px solid ${project.color}` }}>
                            <div className="project-icon-wrapper">
                                <div className="project-icon-container" style={{ backgroundColor: project.color }}>
                                    {project.icon}
                                </div>
                            </div>
                            <div className="project-content">
                                <span className="project-date">{project.date}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tech-container">
                                    {project.tech.map((t, idx) => (
                                        <span key={idx} className="project-tech-tag">#{t}</span>
                                    ))}
                                </div>
                                <div className="project-actions">
                                    {project.detailsLink && project.detailsLink !== '#' && (
                                        <a href={project.detailsLink} target="_blank" rel="noopener noreferrer" className="project-btn">
                                            <ExternalLink size={16} /> View Details
                                        </a>
                                    )}
                                    {project.codeLink && project.codeLink !== '#' && (
                                        <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="project-btn-outline">
                                            <Code size={16} /> Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
