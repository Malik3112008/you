"use client";

import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);

    useEffect(() => {
        const updatePosition = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const onMouseDown = () => setClicked(true);
        const onMouseUp = () => setClicked(false);

        const onMouseOver = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('[role="button"]')) {
                setHovered(true);
            } else {
                setHovered(false);
            }
        };

        window.addEventListener('mousemove', updatePosition);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        window.addEventListener('mouseover', onMouseOver);

        return () => {
            window.removeEventListener('mousemove', updatePosition);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            window.removeEventListener('mouseover', onMouseOver);
        };
    }, []);

    return (
        <>
            <style jsx global>{`
        body { cursor: none; }
        @media (hover: none) and (pointer: coarse) {
            .custom-cursor { display: none; }
            body { cursor: auto; }
        }
      `}</style>
            <div
                className="custom-cursor"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: hovered ? '40px' : '20px',
                    height: hovered ? '40px' : '20px',
                    backgroundColor: hovered ? 'rgba(255, 105, 180, 0.5)' : 'rgba(255, 20, 147, 0.3)',
                    borderRadius: '50%',
                    transform: `translate(${position.x - (hovered ? 20 : 10)}px, ${position.y - (hovered ? 20 : 10)}px) scale(${clicked ? 0.8 : 1})`,
                    pointerEvents: 'none',
                    transition: 'width 0.2s, height 0.2s, background-color 0.2s, transform 0.1s',
                    zIndex: 9999,
                    backdropFilter: 'blur(2px)',
                    border: '1px solid rgba(255, 255, 255, 0.5)'
                }}
            />
        </>
    );
}
