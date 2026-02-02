"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar, Container, Nav } from 'react-bootstrap';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <Navbar
            expand="lg"
            variant="dark"
            fixed="top"
            className={`transition-all duration-300 ${scrolled ? 'py-2 shadow-lg' : 'py-3'}`}
            style={{
                backgroundColor: scrolled ? 'rgba(10, 15, 28, 0.95)' : 'rgba(10, 15, 28, 0.8)',
                backdropFilter: 'blur(10px)',
                borderBottom: scrolled ? '1px solid rgba(0, 243, 255, 0.1)' : '1px solid transparent'
            }}
        >
            <Container>
                <Link href="#" className="navbar-brand fw-bold fs-3 text-neon-cyan" style={{ fontFamily: 'monospace' }}>
                    &lt;SGK /&gt;
                </Link>
                <Navbar.Toggle aria-controls="navbarNav" className="border-0 focus:ring-0" />
                <Navbar.Collapse id="navbarNav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link href="#home" as={Link} className="text-uppercase tracking-wider">Home</Nav.Link>
                        <Nav.Link href="#about" as={Link} className="text-uppercase tracking-wider">About</Nav.Link>
                        <Nav.Link href="#skills" as={Link} className="text-uppercase tracking-wider">Skills</Nav.Link>
                        <Nav.Link href="#projects" as={Link} className="text-uppercase tracking-wider">Projects</Nav.Link>
                        <Nav.Link href="#contact" as={Link} className="btn btn-outline-light rounded-pill px-4 ms-lg-3 mt-2 mt-lg-0"
                            style={{
                                borderColor: 'var(--primary)',
                                color: 'var(--primary)',
                                borderWidth: '1px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'var(--primary)';
                                e.currentTarget.style.color = '#000';
                                e.currentTarget.style.boxShadow = '0 0 15px var(--primary)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = 'var(--primary)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            Contact
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
