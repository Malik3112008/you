"use client";

import { useState, useEffect } from "react";
import styles from "../styles/Letter.module.css";
import Confetti from "./Confetti";

export default function Letter({ isVisible, onContinue }) {
    const [showContent, setShowContent] = useState(false);
    const [typedText, setTypedText] = useState("");
    const fullText = "Every moment with you is a treasure. You bring so much joy and love into my life. Will you be my Valentine?";

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                setShowContent(true);
            }, 600);
            return () => clearTimeout(timer);
        } else {
            setShowContent(false);
            setTypedText("");
        }
    }, [isVisible]);

    // Typewriter effect
    useEffect(() => {
        if (showContent) {
            let i = 0;
            const interval = setInterval(() => {
                setTypedText(fullText.slice(0, i + 1));
                i++;
                if (i > fullText.length) clearInterval(interval);
            }, 30); // Speed of typing
            return () => clearInterval(interval);
        }
    }, [showContent]);

    return (
        <>
            <Confetti active={isVisible && showContent} />
            <div className={`${styles.letter} ${isVisible ? styles.visible : ""}`}>
                {showContent && (
                    <div className={styles.content}>
                        <div className={styles.glassInner}>
                            <h2 className={styles.header}>Untuk yang Spesial</h2>
                            <p className={styles.text}>
                                {typedText}
                                <span className={styles.cursor}>|</span>
                            </p>

                            <div className={styles.signature}>
                                Thinking of you always, <br />
                                <span className={styles.signName}>Your Secret Admirer</span>
                            </div>

                            <button className={styles.button} onClick={onContinue}>
                                Yes, I will! 💖
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
