
import React from 'react';

const DriveIcon: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M7.71 3.5L1.5 15h11zM9.5 15l-1.42 2.5L12 22l6-10.5h-8.5zM12.96 3.5H22.5L16.29 15h-11z" />
        </svg>
    );
};

export default DriveIcon;
