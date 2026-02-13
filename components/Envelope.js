"use client";

import { useState } from "react";
import styles from "../styles/Envelope.module.css";
import Particles from "./Particles";

export default function Envelope({ onOpen }) {
    const [isOpen, setIsOpen] = useState(false);
    const [clickPos, setClickPos] = useState({ x: 0, y: 0 });
    const [showParticles, setShowParticles] = useState(false);

    const handleClick = (e) => {
        if (!isOpen) {
            setClickPos({ x: e.clientX, y: e.clientY });
            setShowParticles(true);
            setIsOpen(true);
            if (onOpen) {
                onOpen();
            }
            setTimeout(() => setShowParticles(false), 1000);
        }
    };

    return (
        <>
            <Particles active={showParticles} x={clickPos.x} y={clickPos.y} />
            <div className={styles.container}>
                <div
                    className={`${styles.envelope} ${isOpen ? styles.open : ""}`}
                    onClick={handleClick}
                >
                    <div className={styles.front}>
                        <div className={styles.flap}></div>
                        <div className={styles.heart}></div>
                    </div>
                    <div className={styles.back}></div>
                </div>
                <div className={styles.shadow}></div>
            </div>
        </>
    );
}
