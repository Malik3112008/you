"use client";

import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(false);
            onComplete?.();
        }, 2500); // 2.5s loading simulation
        return () => clearTimeout(timer);
    }, [onComplete]);

    if (!show) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: '#ffe6f2',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'opacity 0.5s ease-out'
        }}>
            <div className="heart-loader">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="#ff1493" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ overflow: 'visible' }}>
                    <path id="heart-path" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            </div>
            <p style={{ marginTop: '20px', fontFamily: 'var(--font-body)', color: '#ff1493', letterSpacing: '2px' }}>Preparing your surprise...</p>

            <style jsx>{`
        #heart-path {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: draw 2s ease-in-out forwards, fill 0.5s ease-in-out 1.5s forwards;
        }
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fill {
          to { fill: #ff1493; }
        }
      `}</style>
        </div>
    );
}
