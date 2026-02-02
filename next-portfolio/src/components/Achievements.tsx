import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';
import SectionTitle from './SectionTitle';
import FadeIn from './FadeIn';
import { achievements } from '@/data/portfolioData';

const Achievements = () => {
    return (
        <section id="achievements" className="py-5 position-relative">
            <div className="container">
                <SectionTitle title="Honors & Achievements" className="text-center mb-5" />
                <div className="row justify-content-center" id="achievements-container">
                    <div className="col-lg-10">
                        <div className="border-tech bg-tech-dark rounded p-4 p-md-5 position-relative overflow-hidden">
                            {/* Circuit decoration */}
                            <div className="position-absolute top-0 end-0 p-3 opacity-10">
                                <i className="fas fa-trophy fa-5x"></i>
                            </div>

                            {achievements.map((achievement, index) => (
                                <FadeIn delay={index * 0.1} key={index}>
                                    <div className="d-flex align-items-start mb-4 last:mb-0 group">
                                        <div className="me-3 mt-1 text-neon-warning">
                                            <FontAwesomeIcon icon={faTrophy} className="text-warning" style={{ width: '20px', filter: 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))' }} />
                                        </div>
                                        <p className="mb-0 text-neon-cyan lead" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                                            {achievement}
                                        </p>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
