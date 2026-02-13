"use client";

import { useEffect, useRef } from 'react';

export default function Particles({ active, x, y }) {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const animationFrameId = useRef();

    useEffect(() => {
        if (active && x && y) {
            createParticles(x, y);
        }
    }, [active, x, y]);

    const createParticles = (startX, startY) => {
        const colors = ['#ff1493', '#ff69b4', '#ffffff', '#ffd700'];
        for (let i = 0; i < 50; i++) {
            particles.current.push({
                x: startX,
                y: startY,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4 - 2, // Upward tendency
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 4 + 2
            });
        }
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.current.forEach((p, index) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.01;
                p.size *= 0.95;

                // Gravity
                p.vy += 0.05;

                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                if (p.life <= 0) {
                    particles.current.splice(index, 1);
                }
            });

            if (particles.current.length > 0 || active) {
                animationFrameId.current = requestAnimationFrame(render);
            }
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 100
            }}
        />
    );
}
