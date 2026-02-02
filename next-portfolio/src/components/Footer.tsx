import React from 'react';

const Footer = () => {
    return (
        <footer className="py-4 bg-black text-center border-top border-secondary" style={{ borderColor: 'rgba(255,255,255,0.05) !important' }}>
            <div className="container">
                <p className="mb-0 text-secondary" style={{ fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Srihariharan G. <span className="text-neon-cyan">System Online.</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
