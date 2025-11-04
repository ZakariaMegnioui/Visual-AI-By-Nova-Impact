import React from 'react';

export const LoadingSpinner: React.FC = () => {
    return (
        <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-orange-200 dark:border-orange-800 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-orange-500 dark:border-t-orange-400 rounded-full animate-spin"></div>
        </div>
    )
}