"use client";

import { useEffect, useState, useRef, forwardRef, useImperativeHandle } from 'react';

const SoundManager = forwardRef((props, ref) => {
    const [muted, setMuted] = useState(true);
    const audioRefs = useRef({});

    useImperativeHandle(ref, () => ({
        play: (soundName) => {
            if (muted) return;
            const audio = audioRefs.current[soundName];
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(e => console.log('Audio playback prevented', e));
            }
        }
    }));

    const toggleMute = () => {
        setMuted(!muted);
    };

    useEffect(() => {
        // Try to autoplay background music if not muted, but browser usually blocks it until interaction
        if (!muted && audioRefs.current['bgm']) {
            audioRefs.current['bgm'].volume = 0.05;
            audioRefs.current['bgm'].loop = true;
            audioRefs.current['bgm'].play().catch(() => { });
        } else if (muted && audioRefs.current['bgm']) {
            audioRefs.current['bgm'].pause();
        }
    }, [muted]);

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
            <button onClick={toggleMute} style={{
                background: 'rgba(255,255,255,0.5)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '1.2rem',
                backdropFilter: 'blur(5px)'
            }}>
                {muted ? '🔇' : '🎵'}
            </button>

            {/* Audio Elements */}
            <audio ref={el => audioRefs.current['click'] = el} src="/sounds/click.mp3" />
            <audio ref={el => audioRefs.current['open'] = el} src="/sounds/rustle.mp3" />
            <audio ref={el => audioRefs.current['reveal'] = el} src="/sounds/swoosh.mp3" />
            <audio ref={el => audioRefs.current['bgm'] = el} src="/sounds/romantic-piano.mp3" />
        </div>
    );
});

SoundManager.displayName = "SoundManager";
export default SoundManager;
