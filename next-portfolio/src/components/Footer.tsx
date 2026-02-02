import React from 'react';

const Footer = () => {
    return (
        <section id="contact" className="py-5 bg-black position-relative border-top border-tech text-center" style={{ borderColor: 'rgba(0, 243, 255, 0.2) !important' }}>
            <div className="container">
                <p className="mb-0 text-neon-cyan" style={{ fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Srihariharan G. <span className="text-neon-cyan">System Online.</span>
                </p>
            </div>
        </section>
    );
};

export default Footer;
