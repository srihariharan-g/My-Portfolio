"use client";

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import SectionTitle from './SectionTitle';
import { socialLinks } from '@/data/portfolioData';

const Contact = () => {
    return (
        <section id="contact" className="py-5 bg-black position-relative border-top border-secondary" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
            <div className="container">
                <SectionTitle title="Initialize Connection" className="text-center mb-5" />
                <div className="row">
                    <div className="col-md-8 mx-auto">
                        <div className="contact-info text-center bg-tech-dark p-5 rounded border-tech position-relative overflow-hidden">
                            {/* Background glow */}
                            <div className="position-absolute top-50 start-50 translate-middle" style={{ width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0,243,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }}></div>

                            <p className="fs-5 mb-4 d-flex align-items-center justify-content-center gap-3">
                                <span className="d-flex align-items-center justify-content-center bg-dark rounded-circle" style={{ width: '50px', height: '50px', border: '1px solid var(--primary)' }}>
                                    <FontAwesomeIcon icon={faEnvelope} className="text-neon-cyan" style={{ width: '20px' }} />
                                </span>
                                <a href={socialLinks.email} className="text-light text-decoration-none hover-text-neon">{socialLinks.email.replace('mailto:', '')}</a>
                            </p>

                            {/* Phone number removed or kept based on preference, assuming keep but style it */}
                            <p className="fs-5 mb-4 d-flex align-items-center justify-content-center gap-3">
                                <span className="d-flex align-items-center justify-content-center bg-dark rounded-circle" style={{ width: '50px', height: '50px', border: '1px solid var(--primary)' }}>
                                    <FontAwesomeIcon icon={faPhone} className="text-neon-cyan" style={{ width: '20px' }} />
                                </span>
                                <a href="tel:+916374316014" className="text-light text-decoration-none hover-text-neon">+91 6374316014</a>
                            </p>

                            <div className="d-flex justify-content-center gap-4 mt-5">
                                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none d-flex flex-column align-items-center gap-2 group">
                                    <span className="d-flex align-items-center justify-content-center bg-dark rounded-circle transition-all" style={{ width: '60px', height: '60px', border: '1px solid rgba(0, 243, 255, 0.2)' }}>
                                        <FontAwesomeIcon icon={faLinkedin} className="text-neon-cyan group-hover:text-white" size="lg" />
                                    </span>
                                    <small className="text-neon-cyan text-uppercase tracking-widest" style={{ fontSize: '0.7rem' }}>LinkedIn</small>
                                </a>
                                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none d-flex flex-column align-items-center gap-2 group">
                                    <span className="d-flex align-items-center justify-content-center bg-dark rounded-circle transition-all" style={{ width: '60px', height: '60px', border: '1px solid rgba(0, 243, 255, 0.2)' }}>
                                        <FontAwesomeIcon icon={faGithub} className="text-neon-cyan group-hover:text-white" size="lg" />
                                    </span>
                                    <small className="text-neon-cyan text-uppercase tracking-widest" style={{ fontSize: '0.7rem' }}>GitHub</small>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .hover-text-neon:hover {
                    color: var(--primary) !important;
                    text-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
                }
            `}</style>
        </section>
    );
};

export default Contact;
