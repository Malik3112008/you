"use client";

import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import Envelope from "@/components/Envelope";
import Letter from "@/components/Letter";
import FloatingHearts from "@/components/FloatingHearts";
import LoadingScreen from "@/components/LoadingScreen";
import SoundManager from "@/components/SoundManager";
import CustomCursor from "@/components/CustomCursor";
import AnimatedBackground from "@/components/AnimatedBackground";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);
  const soundManagerRef = useRef(null);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  const handleEnvelopeOpen = () => {
    setEnvelopeOpened(true);
    soundManagerRef.current?.play('open');
    soundManagerRef.current?.play('bgm'); // Try to start BG music on first interaction

    setTimeout(() => {
      soundManagerRef.current?.play('reveal');
      setLetterVisible(true);
    }, 800);
  };

  const handleContinue = () => {
    soundManagerRef.current?.play('click');
    alert("Yey! Selamat Hari Valentine! 💖");
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        minHeight: "100vh",
        padding: "20px",
        position: "relative",
        opacity: loading ? 0 : 1,
        transition: 'opacity 1s ease-in'
      }}
    >
      <LoadingScreen onComplete={handleLoadingComplete} />

      {!loading && (
        <>
          <CustomCursor />
          <AnimatedBackground />
          <SoundManager ref={soundManagerRef} />
          <FloatingHearts count={20} />

          <div style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            maxWidth: '800px'
          }}>
            <Header />
            <Envelope onOpen={handleEnvelopeOpen} />
            <Letter isVisible={letterVisible} onContinue={handleContinue} />
          </div>
        </>
      )}
    </main>
  );
}
