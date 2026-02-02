"use client";

import React, { useEffect, useState } from 'react';

const LoadingOverlay = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Just a short splash to hide initial hydration, don't wait for 'load'
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    if (!loading) return null;

    return (
        <div
            className="loading-overlay"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: '#0a0f1c', // bg-dark
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                transition: 'opacity 0.5s ease',
                opacity: loading ? 1 : 0
            }}
        >
            <div className="d-flex flex-column align-items-center">
                <div className="spinner-border text-neon-cyan mb-3" role="status" style={{ width: '3rem', height: '3rem', color: '#00f3ff' }}>
                    <span className="visually-hidden">Loading...</span>
                </div>
                <div className="font-monospace text-neon-green blink">System Initializing...</div>
            </div>

            <style jsx>{`
                .blink { animation: blinker 1s linear infinite; }
                @keyframes blinker { 50% { opacity: 0; } }
            `}</style>
        </div>
    );
};

export default LoadingOverlay;
