import React from 'react';
import Image from 'next/image';
import SectionTitle from './SectionTitle';
import FadeIn from './FadeIn';
import { projects } from '@/data/portfolioData';

const Projects = () => {
    return (
        <section id="projects" className="py-5 position-relative">
            <div className="container">
                <SectionTitle title="System Modules / Projects" className="text-center mb-5" />
                <div className="row g-4" id="projects-container">
                    {projects.map((project, index) => (
                        <div className="col-md-6 col-lg-4" key={index}>
                            <FadeIn delay={index * 0.1} className="h-100">
                                <div className="card-tech h-100 d-flex flex-column overflow-hidden group">
                                    {/* Project Image */}
                                    <div className="position-relative w-100 border-bottom border-tech" style={{ height: '200px', borderColor: 'rgba(0, 243, 255, 0.1)' }}>
                                        <Image
                                            src={project.image || "https://placehold.co/600x400/000000/00f3ff?text=Project"}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-fit-cover transition-transform duration-500"
                                            style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        />
                                        <div className="position-absolute top-0 start-0 w-100 h-100"
                                            style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(17, 26, 46, 0.8) 100%)' }}></div>
                                    </div>

                                    <div className="p-4 flex-grow-1 d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <h3 className="h4 font-weight-bold text-light mb-0">{project.title}</h3>
                                            <div className="text-neon-cyan opacity-50">
                                                <i className="fas fa-microchip"></i>
                                            </div>
                                        </div>

                                        <p className="text-neon-cyan flex-grow-1" style={{ fontSize: '0.95rem', opacity: 0.85 }}>
                                            {project.description}
                                        </p>

                                        <div className="mt-4 border-top border-secondary pt-3" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
                                            <div className="mb-2">
                                                <small className="text-neon-green font-monospace fw-bold">TECH STACK:</small>
                                                <div className="d-flex flex-wrap gap-2 mt-2">
                                                    {project.tech.split(',').map((tech, i) => (
                                                        <span key={i} className="badge bg-transparent border text-neon-cyan fw-normal px-2 py-1"
                                                            style={{ fontSize: '0.75rem', borderColor: 'rgba(0, 243, 255, 0.3) !important' }}>
                                                            {tech.trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            {project.outcome && (
                                                <div className="mt-3">
                                                    <small className="text-neon-cyan font-monospace fw-bold">OUTCOME:</small>
                                                    <p className="text-light mb-0 mt-1 fst-italic" style={{ fontSize: '0.9rem' }}>
                                                        "{project.outcome}"
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
