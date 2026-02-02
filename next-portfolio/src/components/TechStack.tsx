import React from 'react';
import SectionTitle from './SectionTitle';
import FadeIn from './FadeIn';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faWifi, faCode, faServer, faLayerGroup } from '@fortawesome/free-solid-svg-icons';

const TechSection = ({ title, icon, skills, colorClass }: { title: string, icon: any, skills: string[], colorClass: string }) => (
    <div className="col-md-6 col-lg-3 mb-4">
        <div className="h-100 p-4 border-tech bg-tech-dark rounded position-relative overflow-hidden group hover:border-neon">
            <div className={`position-absolute top-0 end-0 p-3 opacity-25 ${colorClass}`}>
                <FontAwesomeIcon icon={icon} size="3x" />
            </div>
            <h4 className={`h5 mb-4 fw-bold ${colorClass}`}>{title}</h4>
            <ul className="list-unstyled mb-0">
                {skills.map((skill, index) => (
                    <li key={index} className="mb-2 d-flex align-items-center text-secondary">
                        <span className={`d-inline-block rounded-circle me-2 ${colorClass}`} style={{ width: '6px', height: '6px', backgroundColor: 'currentColor' }}></span>
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const TechStack = () => {
    // Hardcoded for now to match the IoT/Embedded specific requirement, 
    // or we can map from portfolioData if structured correctly.
    // Based on the prompt request:

    return (
        <section id="skills" className="py-5 position-relative">
            {/* Background Circuit lines (CSS based in global) */}
            <div className="container position-relative z-10">
                <SectionTitle title="Technical Architecture" className="text-center mb-5" />

                <div className="row g-4 justify-content-center">
                    <FadeIn delay={0.1} className="contents">
                        <TechSection
                            title="Microcontrollers"
                            icon={faMicrochip}
                            colorClass="text-neon-cyan"
                            skills={['ESP32 / ESP8266', 'Arduino Ecosystem', 'STM32', 'Raspberry Pi', 'ARM Cortex-M']}
                        />
                    </FadeIn>

                    <FadeIn delay={0.2} className="contents">
                        <TechSection
                            title="Communication Protocols"
                            icon={faWifi}
                            colorClass="text-neon-green"
                            skills={['MQTT / CoAP', 'I2C / SPI / UART', 'LoRaWAN', 'BLE / WiFi', 'HTTP / REST APIs']}
                        />
                    </FadeIn>

                    <FadeIn delay={0.3} className="contents">
                        <TechSection
                            title="Programming"
                            icon={faCode}
                            colorClass="text-warning"
                            skills={['Embedded C / C++', 'Python (MicroPython)', 'JavaScript / TypeScript', 'React / Next.js', 'RTOS']}
                        />
                    </FadeIn>

                    <FadeIn delay={0.4} className="contents">
                        <TechSection
                            title="IoT Platforms & Tools"
                            icon={faServer}
                            colorClass="text-info"
                            skills={['Firebase Realtime DB', 'Blynk IoT', 'ThingsBoard', 'AWS IoT Core (Basic)', 'Altium / KiCad (PCB)']}
                        />
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
