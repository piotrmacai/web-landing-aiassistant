
import React from 'react';

const NotionIcon: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9.5 18H8V7h1.5v11zm2.38-11L11 8.87V7h1.5v5.03l.85-1.17L14.75 13H16v-1.5l-1.07-1.43L16 8.5V7h-2.1l-1.77 2.47L11 7h-.12v4.03l.88-1.18L13.25 13H12V7h-2.12zM17 14.5h-1.5V16H14v-5h3v1.5h-1.5v1.25H17v1.25h-1.5V13H17v1.5z" />
        </svg>
    );
};

export default NotionIcon;
