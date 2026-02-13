"use client";

import styles from "../styles/Header.module.css";
import { useEffect, useState } from "react";

export default function Header() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
    }, []);

    return (
        <header className={`${styles.header} ${visible ? styles.visible : ''}`}>
            <h1 className={styles.title}>💝 Tulus Dariku 💝</h1>
            <p className={styles.subtitle}>Klik amplop untuk membuka pesan spesial</p>
        </header>
    );
}
