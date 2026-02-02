"use client";

import React from 'react';
import SectionTitle from './SectionTitle';

const About = () => {
    return (
        <section id="about" className="py-5 bg-tech-dark position-relative overflow-hidden" style={{ backgroundColor: '#0a0f1c' }}>
            {/* Background elements */}
            <div className="position-absolute end-0 top-0 p-5 opacity-10 font-monospace text-neon-cyan d-none d-lg-block" style={{ fontSize: '10rem', lineHeight: 1 }}>
                &lt;/&gt;
            </div>

            <div className="container position-relative z-10">
                <div className="row align-items-center">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <SectionTitle title="About Me" className="" />
                        <h3 className="h4 text-light mb-3">Bridging Hardware & Software</h3>
                        <p className="lead text-neon-cyan mb-4" style={{ opacity: 0.9 }}>
                            I am an <span className="text-neon-cyan">Embedded Systems</span> and <span className="text-neon-green">IoT developer</span> passionate about building intelligent, real-world connected devices. I design systems that sense, process, and communicate — bridging the gap between physical hardware and digital control.
                        </p>
                        <p className="text-neon-cyan" style={{ opacity: 0.85 }}>
                            Currently an ECE undergraduate at KCG College of Technology, Chennai. My work focuses on efficiently integrating microcontrollers, sensors, and cloud platforms to solve real-world problems.
                        </p>
                    </div>

                    <div className="col-lg-5 offset-lg-1">
                        {/* System Status Widget */}
                        <div className="card-tech p-0 overflow-hidden shadow-lg border-tech">
                            <div className="bg-dark p-2 border-bottom border-tech d-flex justify-content-between align-items-center px-3" style={{ borderColor: 'rgba(0, 243, 255, 0.2) !important' }}>
                                <small className="font-monospace text-neon-cyan opacity-75">system_status_monitor.exe</small>
                                <div className="d-flex gap-2">
                                    <div className="rounded-circle bg-danger" style={{ width: '10px', height: '10px' }}></div>
                                    <div className="rounded-circle bg-warning" style={{ width: '10px', height: '10px' }}></div>
                                    <div className="rounded-circle bg-success" style={{ width: '10px', height: '10px' }}></div>
                                </div>
                            </div>
                            <div className="p-4 bg-black font-monospace" style={{ fontSize: '0.9rem' }}>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-neon-cyan opacity-75">HOST_USER:</span>
                                    <span className="text-neon-cyan">SRIHARIHARAN_G</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-neon-cyan opacity-75">CPU_LOAD:</span>
                                    <span className="text-neon-green">OPTIMAL [12%]</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-neon-cyan opacity-75">SENSORS:</span>
                                    <span className="text-neon-cyan">ACTIVE [5/5]</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-neon-cyan opacity-75">NETWORK:</span>
                                    <span className="text-neon-green">CONNECTED (Secure)</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-neon-cyan opacity-75">UPTIME:</span>
                                    <span className="text-light">20 YEARS</span>
                                </div>
                                <hr className="border-tech my-3" style={{ opacity: 0.2 }} />
                                <div className="text-neon-cyan opacity-75">
                                    <span className="text-neon-cyan">$</span> check_status --verbose<br />
                                    <span className="text-success">&gt;</span> Ready to build next-gen solutions...<span className="animate-blink">_</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .animate-blink {
                    animation: blink 1s step-end infinite;
                }
                @keyframes blink {
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
};

export default About;
