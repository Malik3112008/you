"use client";

import { useEffect, useState } from "react";

export default function FloatingHearts({ count = 15 }) {
    const [hearts, setHearts] = useState([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // Generate hearts
        const newHearts = Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            animationDuration: 10 + Math.random() * 20 + "s", // Slower, more elegant
            delay: Math.random() * -20 + "s",
            scale: 0.3 + Math.random() * 0.7,
            opacity: 0.3 + Math.random() * 0.5,
            // Parallax depth factor
            depth: (Math.random() - 0.5) * 20 // -10 to 10
        }));
        setHearts(newHearts);

        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 2, // -1 to 1
                y: (e.clientY / window.innerHeight - 0.5) * 2
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [count]);

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 0,
                overflow: "hidden",
            }}
        >
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    style={{
                        position: "absolute",
                        left: `${heart.left}%`,
                        bottom: "-10%", // Start below screen
                        fontSize: `${2 * heart.scale}rem`,
                        opacity: heart.opacity,
                        color: "rgba(255, 182, 193, 0.6)", // Cheery pink
                        textShadow: '0 0 5px rgba(255,255,255,0.5)',
                        transition: 'transform 0.2s cubic-bezier(0,0,0.2,1)',
                        transform: `translate(${mousePos.x * heart.depth}px, ${mousePos.y * heart.depth}px)`,
                        animation: `floatUp ${heart.animationDuration} linear infinite`,
                        animationDelay: heart.delay,
                    }}
                >
                    ❤️
                </div>
            ))}
            <style jsx>{`
        @keyframes floatUp {
            0% { transform: translateY(0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
        </div>
    );
}
