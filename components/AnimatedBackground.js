"use client";

export default function AnimatedBackground() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            overflow: 'hidden'
        }}>
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#ffe6f2', stopOpacity: 1 }}>
                            <animate attributeName="stop-color" values="#ffe6f2; #fff0f5; #ffe6f2" dur="10s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" style={{ stopColor: '#ffc0cb', stopOpacity: 1 }}>
                            <animate attributeName="stop-color" values="#ffc0cb; #ffb6c1; #ffc0cb" dur="10s" repeatCount="indefinite" />
                        </stop>
                    </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#grad1)" />

                {/* Floating subtle shapes */}
                <circle cx="10%" cy="10%" r="50" fill="rgba(255,255,255,0.3)">
                    <animate attributeName="cy" values="10%; 15%; 10%" dur="20s" repeatCount="indefinite" />
                </circle>
                <circle cx="90%" cy="80%" r="100" fill="rgba(255,255,255,0.2)">
                    <animate attributeName="cx" values="90%; 85%; 90%" dur="25s" repeatCount="indefinite" />
                </circle>
            </svg>
        </div>
    );
}
