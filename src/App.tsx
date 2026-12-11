import { useCallback, useEffect, useRef, useState } from 'react';
import { InvitationPlayer } from './components/InvitationPlayer';
import {
  DEFAULT_INVITATION_DATA,
  InvitationData,
  SCENE_ASSETS,
} from './types/invitation';

const STORAGE_DATA_KEY = 'wedding_invite_abisjeet_pooja_v1';
const BACKGROUND_MUSIC_SRC = '/assets/aistudio/Mangal_Rang_KoshalWorld.Com__a2c860d1.mp3';

function loadSavedData(): InvitationData {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) return DEFAULT_INVITATION_DATA;
    return { ...DEFAULT_INVITATION_DATA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_INVITATION_DATA;
  }
}

export default function App() {
  const [data] = useState<InvitationData>(loadSavedData);
  const [activeScene, setActiveScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasFinished, setHasFinished] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);
  const [playbackKey, setPlaybackKey] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);

  // Start background music automatically if browser allows, otherwise wait for first tap
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.8;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setNeedsAudioUnlock(false);
        })
        .catch(() => {
          setNeedsAudioUnlock(true);
        });
    }

    return () => {
      audio.pause();
    };
  }, []);

  const handleUnlockAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasFinished) return;
    if (audio.paused) {
      void audio
        .play()
        .then(() => {
          setNeedsAudioUnlock(false);
        })
        .catch(() => {
          setNeedsAudioUnlock(true);
        });
    } else {
      setNeedsAudioUnlock(false);
    }
  }, [hasFinished]);

  const handleReplay = useCallback(() => {
    const audio = audioRef.current;
    elapsedRef.current = 0;
    lastTickRef.current = null;
    setActiveScene(0);
    setHasFinished(false);
    setIsPlaying(true);
    setPlaybackKey((k) => k + 1);

    if (audio) {
      audio.currentTime = 0;
      audio.volume = 0.8;
      void audio
        .play()
        .then(() => setNeedsAudioUnlock(false))
        .catch(() => setNeedsAudioUnlock(true));
    }
  }, []);

  // 48-second full invitation sequence: advances through all 4 chapters, fades out music at the end, and stops cleanly on Scene 4
  useEffect(() => {
    if (!isPlaying || hasFinished) {
      lastTickRef.current = null;
      return;
    }

    const duration = SCENE_ASSETS[activeScene]?.durationMs ?? 12000;
    const isFinalScene = activeScene === SCENE_ASSETS.length - 1;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      const remainingMs = duration - elapsedRef.current;

      // Smooth 1.8s audio fade-out at the end of the final scene
      if (isFinalScene && audioRef.current && !audioRef.current.paused) {
        if (remainingMs <= 1800 && remainingMs > 0) {
          audioRef.current.volume = Math.max(0.02, (remainingMs / 1800) * 0.8);
        }
      }

      if (elapsedRef.current >= duration) {
        elapsedRef.current = 0;
        lastTickRef.current = now;

        if (isFinalScene) {
          // Stop playback and music automatically at the end of the final scene
          setIsPlaying(false);
          setHasFinished(true);
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            audioRef.current.volume = 0.8;
          }
          return;
        }

        setActiveScene((prev) => prev + 1);
        setPlaybackKey((k) => k + 1);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, hasFinished, activeScene]);

  return (
    <main className="h-full w-full overflow-hidden bg-[#160E0B]">
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC_SRC}
        preload="auto"
        playsInline
      />

      <InvitationPlayer
        data={data}
        activeScene={activeScene}
        isPlaying={isPlaying}
        hasFinished={hasFinished}
        needsAudioUnlock={needsAudioUnlock}
        playbackKey={playbackKey}
        onUnlockAudio={handleUnlockAudio}
        onReplay={handleReplay}
      />
    </main>
  );
}
