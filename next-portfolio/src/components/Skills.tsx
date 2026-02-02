import React from 'react';
import Image from 'next/image';
import SectionTitle from './SectionTitle';
import FadeIn from './FadeIn';
import { skills } from '@/data/portfolioData';

const Skills = () => {
    return (
        <section id="skills" className="py-5" style={{ backgroundColor: '#fdcb28' }}>
            <div className="container">
                <SectionTitle title="Skills" />
                <div className="row">
                    {skills.map((skillGroup, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <FadeIn className="h-100">
                                <div className="card h-100">
                                    <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                                        <Image
                                            src={skillGroup.image}
                                            alt={`${skillGroup.category} Skills`}
                                            fill
                                            className="card-img-top"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="card-body">
                                        <h5 className="card-title gold-text">{skillGroup.category}</h5>
                                        <ul className="list-unstyled">
                                            {skillGroup.items.map((skill, idx) => (
                                                <li key={idx}>{skill}</li>
                                            ))}
                                        </ul>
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

export default Skills;
