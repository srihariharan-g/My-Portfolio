"use client";

import React from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faMicrochip, faWifi, faCode, faServer } from '@fortawesome/free-solid-svg-icons';
import { socialLinks } from '@/data/portfolioData';

const Hero = () => {
    return (
        <header id="home" className="hero-section min-vh-100 d-flex align-items-center position-relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="position-absolute top-0 start-0 w-100 h-100" style={{ zIndex: 0 }}>
                <div className="position-absolute" style={{ top: '20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(0,243,255,0.1) 0%, transparent 70%)', filter: 'blur(50px)' }}></div>
                <div className="position-absolute" style={{ bottom: '20%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(112,0,255,0.1) 0%, transparent 70%)', filter: 'blur(60px)' }}></div>
            </div>

            <div className="container position-relative" style={{ zIndex: 2 }}>
                <div className="row align-items-center flex-column-reverse flex-lg-row">

                    {/* Left Content */}
                    <div className="col-lg-7 text-center text-lg-start mt-5 mt-lg-0">
                        <div className="d-inline-flex align-items-center px-3 py-1 mb-3 rounded-pill border border-tech bg-tech-dark">
                            <span className="badge rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: 'var(--status-online)', boxShadow: '0 0 10px var(--status-online)' }}></span>
                            <small className="text-neon-cyan font-monospace" style={{ fontSize: '0.8rem' }}>SYSTEM ONLINE // READY TO DEPLOY</small>
                        </div>

                        <h1 className="display-3 fw-bold mb-3 lh-1">
                            Hello, I'm <br />
                            <span className="text-neon-cyan">Srihariharan G</span>
                        </h1>

                        <h2 className="h3 mb-4 fw-light text-light">
                            <span className="text-neon-green" style={{ textShadow: '0 0 10px rgba(0, 255, 157, 0.2)' }}>Embedded Systems</span> &
                            <span className="ms-2">IoT Developer</span>
                        </h2>

                        <p className="lead mb-4 text-neon-cyan mb-5" style={{ maxWidth: '600px', fontSize: '1.2rem', opacity: 0.9 }}>
                            Bridging the gap between hardware and software. I design intelligent systems that sense, process, and connect the physical world to the digital cloud.
                        </p>

                        <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                            <a href="#projects" className="btn btn-lg px-5 py-3 rounded-1 fw-bold position-relative overflow-hidden group"
                                style={{
                                    background: 'var(--primary)',
                                    color: '#000',
                                    border: 'none',
                                    boxShadow: '0 0 20px rgba(0, 243, 255, 0.4)'
                                }}>
                                <span className="position-relative z-10">VIEW SYSTEMS</span>
                            </a>
                            <a href="#contact" className="btn btn-lg px-5 py-3 rounded-1 fw-bold text-light border-tech hover-glow"
                                style={{ background: 'transparent' }}>
                                CONTACT ME
                            </a>
                        </div>

                        <div className="social-links mt-5 d-flex gap-3 justify-content-center justify-content-lg-start">
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <FontAwesomeIcon icon={faLinkedin} size="lg" />
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <FontAwesomeIcon icon={faGithub} size="lg" />
                            </a>
                            <a href={socialLinks.email} aria-label="Email">
                                <FontAwesomeIcon icon={faEnvelope} size="lg" />
                            </a>
                        </div>
                    </div>

                    {/* Right Tech Visuals */}
                    <div className="col-lg-5 position-relative mt-5 mt-lg-0 d-flex justify-content-center">
                        {/* 
                            Using scale() instead of width allow us to keep the complex layout 
                            of orbiting icons perfectly proportional, just shrunk down.
                        */}
                        <div className="position-relative tech-profile-container scale-on-mobile" style={{ width: '350px', height: '350px' }}>
                            {/* Central Image with Circuit Border */}
                            <div className="position-absolute top-50 start-50 translate-middle" style={{ width: '280px', height: '280px', zIndex: 10 }}>
                                <div className="w-100 h-100 rounded-circle overflow-hidden border-tech position-relative bg-dark p-1">
                                    <div className="w-100 h-100 rounded-circle overflow-hidden position-relative">
                                        <Image
                                            src="/images/sgkharinobg.png"
                                            alt="Srihariharan G"
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Orbiting Tech Icons */}
                            {/* To implement animation in pure CSS later or Framer Motion */}
                            <div className="position-absolute top-0 start-50 translate-middle-x" style={{ transform: 'translateY(-20px)' }}>
                                <div className="bg-tech-dark p-3 rounded-circle border-tech text-neon-cyan shadow-lg">
                                    <FontAwesomeIcon icon={faMicrochip} size="xl" />
                                </div>
                            </div>
                            <div className="position-absolute bottom-0 start-50 translate-middle-x" style={{ transform: 'translateY(20px)' }}>
                                <div className="bg-tech-dark p-3 rounded-circle border-tech text-neon-green shadow-lg">
                                    <FontAwesomeIcon icon={faWifi} size="xl" />
                                </div>
                            </div>
                            <div className="position-absolute top-50 start-0 translate-middle-y" style={{ transform: 'translateX(-20px)' }}>
                                <div className="bg-tech-dark p-3 rounded-circle border-tech text-light shadow-lg">
                                    <FontAwesomeIcon icon={faCode} size="xl" />
                                </div>
                            </div>
                            <div className="position-absolute top-50 end-0 translate-middle-y" style={{ transform: 'translateX(20px)' }}>
                                <div className="bg-tech-dark p-3 rounded-circle border-tech text-light shadow-lg">
                                    <FontAwesomeIcon icon={faServer} size="xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .hover-glow:hover {
                    box-shadow: 0 0 15px rgba(0, 243, 255, 0.3);
                    border-color: var(--primary) !important;
                    color: var(--primary) !important;
                }
                @media (max-width: 500px) {
                    .scale-on-mobile {
                        transform: scale(0.85); /* Shrink slightly on mobile */
                    }
                }
                @media (max-width: 380px) {
                     .scale-on-mobile {
                        transform: scale(0.70); /* Shrink more on very small screens */
                    }
                }
            `}</style>
        </header>
    );
};

export default Hero;
