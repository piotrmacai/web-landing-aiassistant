
import React from 'react';

const TelegramIcon: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M22 2L2 9.5l7.5 2.5L12 19.5 22 2zM9.5 12.5L18 6.5l-5 5.5-3.5.5z"/>
        </svg>
    );
};

export default TelegramIcon;
