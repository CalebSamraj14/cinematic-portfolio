import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface AudioContextValue {
  hasInteracted: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  sfxEnabled: boolean;
  unlockAndStartAudio: () => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  setVolume: (next: number) => void;
  toggleSfx: () => void;
  playHoverSfx: () => void;
  playClickSfx: () => void;
  playTransitionSfx: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

const MUSIC_SRC = '/assets/audio/background_music.mp3';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const webAudioRef = useRef<AudioContext | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);

  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.45);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const targetVolumeRef = useRef(0.45);
  const isMutedRef = useRef(false);

  const ensureWebAudio = useCallback(() => {
    if (!webAudioRef.current && typeof window !== 'undefined') {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        webAudioRef.current = new Ctx();
      }
    }
    if (webAudioRef.current && webAudioRef.current.state === 'suspended') {
      webAudioRef.current.resume().catch(() => undefined);
    }
    return webAudioRef.current;
  }, []);

  const fadeVolumeTo = useCallback(
    (target: number, durationMs = 1400, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (fadeRafRef.current) {
        cancelAnimationFrame(fadeRafRef.current);
      }

      const startVol = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        const nextVol = startVol + (target - startVol) * eased;
        audio.volume = Math.max(0, Math.min(1, nextVol));

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    []
  );

  const unlockAndStartAudio = useCallback(() => {
    setHasInteracted(true);
    ensureWebAudio();
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;

    if (audio.paused) {
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          const destination = isMutedRef.current ? 0 : targetVolumeRef.current;
          fadeVolumeTo(destination, 1600);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [ensureWebAudio, fadeVolumeTo]);

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    const onEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', onEnded);

    // 1. Attempt immediate autoplay on mount
    audio
      .play()
      .then(() => {
        setHasInteracted(true);
        setIsPlaying(true);
        fadeVolumeTo(isMutedRef.current ? 0 : targetVolumeRef.current, 1800);
      })
      .catch(() => {
        // Browser blocked unmuted autoplay before gesture: attach earliest micro-gesture auto-start
        const autoStartOnGesture = () => {
          if (userPausedRef.current) return;
          unlockAndStartAudio();
        };
        window.addEventListener('pointerdown', autoStartOnGesture, { once: true, capture: true });
        window.addEventListener('keydown', autoStartOnGesture, { once: true, capture: true });
        window.addEventListener('touchstart', autoStartOnGesture, { once: true, capture: true });
      });

    return () => {
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
      audio.src = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePlayPause = useCallback(() => {
    setHasInteracted(true);
    ensureWebAudio();
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          const destination = isMutedRef.current ? 0 : targetVolumeRef.current;
          fadeVolumeTo(destination, 1200);
        })
        .catch(() => undefined);
    } else {
      userPausedRef.current = true;
      fadeVolumeTo(0, 700, () => {
        audio.pause();
        setIsPlaying(false);
      });
    }
  }, [ensureWebAudio, fadeVolumeTo]);

  const toggleMute = useCallback(() => {
    setHasInteracted(true);
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const audio = audioRef.current;
    if (!audio) return;

    if (nextMuted) {
      fadeVolumeTo(0, 500);
    } else {
      userPausedRef.current = false;
      if (audio.paused) {
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            fadeVolumeTo(targetVolumeRef.current, 1000);
          })
          .catch(() => undefined);
      } else {
        fadeVolumeTo(targetVolumeRef.current, 600);
      }
    }
  }, [fadeVolumeTo]);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(1, next));
    targetVolumeRef.current = clamped;
    setVolumeState(clamped);

    if (clamped > 0 && isMutedRef.current) {
      isMutedRef.current = false;
      setIsMuted(false);
    }

    const audio = audioRef.current;
    if (audio && !audio.paused && !isMutedRef.current) {
      if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
      audio.volume = clamped;
    }
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => !prev);
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      endFreq: number,
      duration: number,
      gainLevel: number,
      type: OscillatorType = 'sine'
    ) => {
      if (!hasInteracted || isMutedRef.current || !sfxEnabled) return;
      const ctx = ensureWebAudio();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [ensureWebAudio, hasInteracted, sfxEnabled]
  );

  const playHoverSfx = useCallback(() => {
    playTone(540, 720, 0.07, 0.018, 'sine');
  }, [playTone]);

  const playClickSfx = useCallback(() => {
    playTone(420, 180, 0.09, 0.032, 'triangle');
  }, [playTone]);

  const playTransitionSfx = useCallback(() => {
    playTone(130, 320, 0.36, 0.03, 'sine');
  }, [playTone]);

  return (
    <AudioCtx.Provider
      value={{
        hasInteracted,
        isPlaying,
        isMuted,
        volume,
        sfxEnabled,
        unlockAndStartAudio,
        togglePlayPause,
        toggleMute,
        setVolume,
        toggleSfx,
        playHoverSfx,
        playClickSfx,
        playTransitionSfx,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
};

export const useAudio = (): AudioContextValue => {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return ctx;
};
