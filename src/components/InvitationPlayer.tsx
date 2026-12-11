import { AnimatePresence } from 'motion/react';
import { InvitationData, SCENE_ASSETS } from '../types/invitation';
import { SceneCard } from './SceneCard';

interface InvitationPlayerProps {
  data: InvitationData;
  activeScene: number;
  isPlaying: boolean;
  hasFinished: boolean;
  needsAudioUnlock: boolean;
  playbackKey: number;
  onUnlockAudio: () => void;
  onReplay: () => void;
}

export function InvitationPlayer({
  data,
  activeScene,
  isPlaying,
  hasFinished,
  needsAudioUnlock,
  playbackKey,
  onUnlockAudio,
  onReplay,
}: InvitationPlayerProps) {
  const currentMeta = SCENE_ASSETS[activeScene] ?? SCENE_ASSETS[0];

  return (
    <div
      onClick={onUnlockAudio}
      className="stage-viewport overflow-hidden bg-[#160E0B]"
    >
      {/* Ambient Blurred Candlelit Backdrop matching active scene */}
      <img
        src={currentMeta.imageSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-3xl transition-all duration-1000"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(36,20,14,0.2)_0%,rgba(14,8,6,0.9)_100%)]"
      />

      {/* Exact 9:16 Vertical Invitation Card — always displays 100% full UI without cropping on any screen */}
      <div className="vertical-card-fit relative z-10 overflow-hidden bg-[#EFE6D7] shadow-[0_32px_100px_rgba(0,0,0,0.72)] sm:rounded-[24px] sm:ring-1 sm:ring-white/15">
        <AnimatePresence mode="wait">
          <SceneCard
            key={`${activeScene}-${playbackKey}`}
            sceneIndex={activeScene}
            data={data}
            animate={true}
            isPlaying={isPlaying}
            showPetals={true}
            playbackKey={playbackKey}
          />
        </AnimatePresence>

        {/* Discreet tap prompt only when browser blocks unmuted autoplay on initial load */}
        {needsAudioUnlock && !hasFinished && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUnlockAudio();
            }}
            className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/55 px-5 py-2 text-xs font-medium tracking-wide text-white whitespace-nowrap backdrop-blur-md transition-colors hover:bg-black/75"
          >
            Tap anywhere to play with music
          </button>
        )}

        {/* Quiet Replay option only after the 48s invitation finishes and music stops */}
        {hasFinished && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReplay();
            }}
            className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/25 bg-black/55 px-5 py-2 text-xs font-medium tracking-wide text-white whitespace-nowrap backdrop-blur-md transition-colors hover:bg-black/75"
          >
            Watch Invitation Again
          </button>
        )}
      </div>
    </div>
  );
}
