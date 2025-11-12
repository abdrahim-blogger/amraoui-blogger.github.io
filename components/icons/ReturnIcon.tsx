import React from 'react';

export const ReturnIcon: React.FC<{className?: string}> = ({ className = "h-6 w-6" }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className} 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17H5a2 2 0 01-2-2V9a2 2 0 012-2h14a2 2 0 012 2v2" />
    </svg>
);
