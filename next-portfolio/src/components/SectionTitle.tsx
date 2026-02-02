import React from 'react';

interface SectionTitleProps {
    title: string;
    className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, className = '' }) => {
    return (
        <h2 className={`section-title ${className}`}>
            {title}
        </h2>
    );
};

export default SectionTitle;
