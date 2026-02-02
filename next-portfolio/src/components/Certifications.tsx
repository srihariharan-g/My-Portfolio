import React from 'react';
import SectionTitle from './SectionTitle';
import FadeIn from './FadeIn';
import { certifications } from '@/data/portfolioData';

const Certifications = () => {
    return (
        <section id="certifications" className="py-5 position-relative">
            <div className="container">
                <SectionTitle title="Certifications" className="text-center mb-5" />
                <div className="row g-4" id="certifications-container">
                    {certifications.map((cert, index) => (
                        <div className="col-md-4" key={index}>
                            <FadeIn delay={index * 0.2} className="h-100">
                                <div className="card-tech h-100 p-4 d-flex flex-column justify-content-between">
                                    <div>
                                        <div className="mb-3 d-flex justify-content-between align-items-start">
                                            <i className="fas fa-certificate text-warning fa-lg"></i>
                                            <span className="badge bg-transparent border text-neon-cyan rounded-pill font-monospace" style={{ fontSize: '0.8rem', borderColor: 'rgba(0, 243, 255, 0.3) !important' }}>{cert.year}</span>
                                        </div>
                                        <h5 className="h5 fw-bold text-light mb-2">{cert.title}</h5>
                                    </div>
                                    <p className="text-neon-cyan mb-0 font-monospace small mt-3">
                                        <span className="text-neon-cyan opacity-50">&gt; ISSUER: </span>
                                        {cert.issuer}
                                    </p>
                                </div>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
