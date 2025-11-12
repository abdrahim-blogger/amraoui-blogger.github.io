import React, { useState, useEffect } from 'react';
import { CloudOffIcon } from './icons/CloudOffIcon';

const ConnectionStatus: React.FC = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (isOnline) {
        return null;
    }

    return (
        <div className="fixed bottom-4 right-4 bg-slate-800 text-amber-300 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-sm z-50 animate-fade-in-status">
             <style>{`
                @keyframes fade-in-status {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-status {
                    animation: fade-in-status 0.5s ease-out forwards;
                }
            `}</style>
            <CloudOffIcon className="h-5 w-5" />
            <span>أنت غير متصل. التغييرات ستحفظ محلياً.</span>
        </div>
    );
};

export default ConnectionStatus;
