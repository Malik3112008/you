"use client";

import { useState, useEffect } from "react";
import styles from "../styles/Letter.module.css";
import Confetti from "./Confetti";

export default function Letter({ isVisible, onContinue }) {
    const [showContent, setShowContent] = useState(false);
    const [typedText, setTypedText] = useState("");
    const fullText = "Setiap detik bersamamu adalah anugerah terindah. Kamu membawa begitu banyak kebahagiaan dan cinta dalam hidupku. Maukah kamu menjadi Valentine-ku?";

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
                            <h2 className={styles.header}>Untuk Kamu yang Spesial</h2>
                            <p className={styles.text}>
                                {typedText}
                                <span className={styles.cursor}>|</span>
                            </p>

                            <div className={styles.signature}>
                                Selalu memikirkanmu, <br />
                                <span className={styles.signName}>Pengagum Rahasiamu</span>
                            </div>

                            <button className={styles.button} onClick={onContinue}>
                                Iya, Aku Mau! 💖
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
