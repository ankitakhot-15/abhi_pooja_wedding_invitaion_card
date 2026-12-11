import { useState } from 'react';
import { motion } from 'motion/react';
import { InkTheme, InvitationData, SCENE_ASSETS } from '../types/invitation';

interface SceneCardProps {
  sceneIndex: number;
  data: InvitationData;
  animate?: boolean;
  isPlaying?: boolean;
  showPetals?: boolean;
  playbackKey?: number;
}

const THEME_CLASSES: Record<
  InkTheme,
  { script: string; body: string; muted: string }
> = {
  crimson: {
    script: 'text-[#7A1C1C]',
    body: 'text-[#2C1814]',
    muted: 'text-[#5D4339]',
  },
  maroon: {
    script: 'text-[#5E131D]',
    body: 'text-[#241417]',
    muted: 'text-[#5A3D43]',
  },
  bronze: {
    script: 'text-[#6E4214]',
    body: 'text-[#2B2013]',
    muted: 'text-[#5F4B35]',
  },
};

const FALLBACK_BACKGROUNDS: Record<number, string> = {
  0: 'bg-gradient-to-b from-[#F6E9D2] via-[#EFE0C4] to-[#E6CFA8]',
  1: 'bg-gradient-to-b from-[#F9F3E6] via-[#EFE5D1] to-[#8C2323]',
  2: 'bg-gradient-to-b from-[#FAF0D8] via-[#F2DCAC] to-[#DFB97B]',
  3: 'bg-gradient-to-b from-[#F7B692] via-[#F39E7C] to-[#D97E67]',
};

const CONTINUOUS_PETALS = [
  { pos: 'left-[7%]', dur: '[--drift-dur:9.5s]', delay: '[--drift-delay:0s]', x: '[--drift-x:34px]', rot: '[--drift-rot:220deg]', size: 'w-5 h-6', tone: 'rose' as const },
  { pos: 'left-[20%]', dur: '[--drift-dur:11.5s]', delay: '[--drift-delay:1.6s]', x: '[--drift-x:-28px]', rot: '[--drift-rot:310deg]', size: 'w-4 h-5', tone: 'rose-light' as const },
  { pos: 'left-[35%]', dur: '[--drift-dur:8.8s]', delay: '[--drift-delay:3.2s]', x: '[--drift-x:32px]', rot: '[--drift-rot:195deg]', size: 'w-5 h-6', tone: 'marigold' as const },
  { pos: 'left-[50%]', dur: '[--drift-dur:10.8s]', delay: '[--drift-delay:0.8s]', x: '[--drift-x:-34px]', rot: '[--drift-rot:265deg]', size: 'w-4 h-5', tone: 'rose' as const },
  { pos: 'left-[66%]', dur: '[--drift-dur:9.2s]', delay: '[--drift-delay:2.4s]', x: '[--drift-x:24px]', rot: '[--drift-rot:330deg]', size: 'w-5 h-6', tone: 'rose-light' as const },
  { pos: 'left-[82%]', dur: '[--drift-dur:12.2s]', delay: '[--drift-delay:4.1s]', x: '[--drift-x:-24px]', rot: '[--drift-rot:235deg]', size: 'w-4 h-5', tone: 'rose' as const },
  { pos: 'left-[91%]', dur: '[--drift-dur:10.2s]', delay: '[--drift-delay:1.2s]', x: '[--drift-x:-30px]', rot: '[--drift-rot:285deg]', size: 'w-4 h-5', tone: 'marigold' as const },
];

const TRANSITION_SHOWER_PETALS = [
  { pos: 'left-[4%]', dur: '[--burst-dur:2.7s]', delay: '[--burst-delay:0s]', x: '[--drift-x:26px]', rot: '[--drift-rot:260deg]', size: 'w-6 h-7', variant: 'rose' as const },
  { pos: 'left-[14%]', dur: '[--burst-dur:3.1s]', delay: '[--burst-delay:0.15s]', x: '[--drift-x:-20px]', rot: '[--drift-rot:320deg]', size: 'w-5 h-6', variant: 'rose-light' as const },
  { pos: 'left-[25%]', dur: '[--burst-dur:2.5s]', delay: '[--burst-delay:0.08s]', x: '[--drift-x:30px]', rot: '[--drift-rot:210deg]', size: 'w-6 h-7', variant: 'rose' as const },
  { pos: 'left-[37%]', dur: '[--burst-dur:3.3s]', delay: '[--burst-delay:0.25s]', x: '[--drift-x:-28px]', rot: '[--drift-rot:290deg]', size: 'w-5 h-6', variant: 'rose-light' as const },
  { pos: 'left-[48%]', dur: '[--burst-dur:2.8s]', delay: '[--burst-delay:0.05s]', x: '[--drift-x:22px]', rot: '[--drift-rot:340deg]', size: 'w-6 h-7', variant: 'rose' as const },
  { pos: 'left-[59%]', dur: '[--burst-dur:3.0s]', delay: '[--burst-delay:0.2s]', x: '[--drift-x:-24px]', rot: '[--drift-rot:245deg]', size: 'w-5 h-6', variant: 'rose' as const },
  { pos: 'left-[71%]', dur: '[--burst-dur:2.6s]', delay: '[--burst-delay:0.12s]', x: '[--drift-x:28px]', rot: '[--drift-rot:305deg]', size: 'w-6 h-7', variant: 'rose-light' as const },
  { pos: 'left-[82%]', dur: '[--burst-dur:3.2s]', delay: '[--burst-delay:0.28s]', x: '[--drift-x:-26px]', rot: '[--drift-rot:270deg]', size: 'w-5 h-6', variant: 'rose' as const },
  { pos: 'left-[92%]', dur: '[--burst-dur:2.9s]', delay: '[--burst-delay:0.18s]', x: '[--drift-x:-18px]', rot: '[--drift-rot:220deg]', size: 'w-6 h-7', variant: 'rose-light' as const },
];

function PetalSvg({ variant }: { variant: 'rose' | 'rose-light' | 'marigold' }) {
  const fill =
    variant === 'rose'
      ? '#B91C32'
      : variant === 'rose-light'
        ? '#E24E5E'
        : '#E89B1E';
  const vein =
    variant === 'rose'
      ? '#7F1020'
      : variant === 'rose-light'
        ? '#B82E3F'
        : '#C97A0C';

  return (
    <svg
      viewBox="0 0 32 38"
      className="h-full w-full drop-shadow-[0_3px_5px_rgba(40,12,16,0.28)]"
      aria-hidden="true"
    >
      <path
        d="M16 3 C23 5, 30 14, 28 24 C26 32, 20 35, 16 35 C11 35, 5 31, 4 22 C3 12, 10 5, 16 3 Z"
        fill={fill}
        opacity="0.92"
      />
      <path
        d="M16 7 C18 14, 17 24, 15 32"
        stroke={vein}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
    </svg>
  );
}

export function SceneCard({
  sceneIndex,
  data,
  animate = true,
  isPlaying = true,
  showPetals = true,
  playbackKey = 0,
}: SceneCardProps) {
  const [imageError, setImageError] = useState(false);
  const meta = SCENE_ASSETS[sceneIndex] ?? SCENE_ASSETS[0];
  const palette = THEME_CLASSES[data.inkTheme];
  const shouldAnimate = animate && isPlaying;

  const reveal = (delaySec: number) =>
    animate
      ? {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.0, delay: delaySec, ease: [0.16, 1, 0.3, 1] as const },
        }
      : {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        };

  return (
    <motion.div
      key={`${sceneIndex}-${playbackKey}`}
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.05, ease: 'easeInOut' }}
      className={`@container relative h-full w-full overflow-hidden select-none ${FALLBACK_BACKGROUNDS[sceneIndex] ?? FALLBACK_BACKGROUNDS[0]}`}
    >
      {/* Background Painted Illustration with subtle cinema pan/zoom */}
      {!imageError ? (
        <motion.img
          src={meta.imageSrc}
          alt={meta.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          initial={animate ? { scale: 1.01 } : false}
          animate={animate ? { scale: 1.07 } : { scale: 1 }}
          transition={{ duration: meta.durationMs / 1000, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center opacity-30">
          <span className="font-script text-[10cqw] text-[#7A1C1C]">
            {data.firstName} &amp; {data.secondName}
          </span>
        </div>
      )}

      {/* Scene Transition Rose Petal Drop Shower */}
      {showPetals && animate && (
        <div
          className={`pointer-events-none absolute inset-0 z-20 overflow-hidden transition-opacity duration-1000 ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          {TRANSITION_SHOWER_PETALS.map((slot, idx) => (
            <span
              key={`burst-${sceneIndex}-${playbackKey}-${idx}`}
              className={`animate-petal-burst absolute -top-8 ${slot.pos} ${slot.size} ${slot.dur} ${slot.delay} ${slot.x} ${slot.rot}`}
            >
              <PetalSvg variant={slot.variant} />
            </span>
          ))}
        </div>
      )}

      {/* Continuous Realistic Floating Rose & Marigold Petals */}
      {showPetals && animate && (
        <div
          className={`pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-1000 ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          {CONTINUOUS_PETALS.map((slot, idx) => (
            <span
              key={`drift-${idx}`}
              className={`animate-petal-real absolute -top-8 ${slot.pos} ${slot.size} ${slot.dur} ${slot.delay} ${slot.x} ${slot.rot}`}
            >
              <PetalSvg
                variant={
                  meta.petalTone === 'rose'
                    ? idx % 2 === 0
                      ? 'rose'
                      : 'rose-light'
                    : slot.tone
                }
              />
            </span>
          ))}
        </div>
      )}

      {/* Scene 0: Feet & Beginning */}
      {sceneIndex === 0 && (
        <div className="absolute inset-x-0 top-[61%] bottom-[4%] z-10 flex flex-col items-center justify-center px-[8%] text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,241,224,0.82)_0%,rgba(250,241,224,0)_76%)]" />
          <div className="relative z-10 flex flex-col items-center">
            <motion.p
              {...reveal(0.5)}
              className={`font-editorial text-[2.25cqw] font-semibold tracking-[0.22em] uppercase ${palette.muted}`}
            >
              {data.scene1Eyebrow}
            </motion.p>
            <motion.p
              {...reveal(0.85)}
              className={`mt-[0.5cqw] font-editorial text-[2.25cqw] font-semibold tracking-[0.22em] uppercase ${palette.muted}`}
            >
              {data.scene1Subtitle}
            </motion.p>

            <motion.h2
              {...reveal(1.4)}
              className={`mt-[2.8cqw] font-script text-[12cqw] leading-[0.95] ${palette.script} drop-shadow-[0_1px_1px_rgba(255,250,242,0.75)]`}
            >
              {data.firstName}
            </motion.h2>

            <motion.span
              {...reveal(2.1)}
              className={`my-[0.6cqw] font-editorial text-[3.4cqw] italic ${palette.muted}`}
            >
              and
            </motion.span>

            <motion.h2
              {...reveal(2.6)}
              className={`font-script text-[12cqw] leading-[0.95] ${palette.script} drop-shadow-[0_1px_1px_rgba(255,250,242,0.75)]`}
            >
              {data.secondName}
            </motion.h2>

            <motion.p
              {...reveal(3.4)}
              className={`mt-[3cqw] font-editorial text-[2.15cqw] font-semibold tracking-[0.24em] uppercase ${palette.muted}`}
            >
              {data.scene1Closing}
            </motion.p>
          </div>
        </div>
      )}

      {/* Scene 1: Blessings & Kalash */}
      {sceneIndex === 1 && (
        <div className="absolute top-[6%] right-[36%] bottom-[22%] left-[5%] z-10 flex flex-col items-center justify-center px-[2%] text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,242,228,0.75)_0%,rgba(249,242,228,0)_80%)]" />
          <div className="relative z-10 flex flex-col items-center">
            <motion.p
              {...reveal(0.5)}
              className={`max-w-[94%] font-editorial text-[1.95cqw] leading-[1.45] font-semibold tracking-[0.14em] uppercase ${palette.muted}`}
            >
              {data.scene2Heading}
            </motion.p>

            <motion.div {...reveal(1.3)} className="mt-[2.8cqw]">
              <p className={`font-editorial text-[2.6cqw] leading-[1.3] font-semibold ${palette.body}`}>
                {data.firstParentsTitle}
              </p>
              <p className={`mt-[0.5cqw] font-editorial text-[2.05cqw] ${palette.muted}`}>
                {data.firstParentsAddress}
              </p>
            </motion.div>

            <motion.p
              {...reveal(2.1)}
              className={`mt-[2.4cqw] max-w-[94%] font-editorial text-[2.25cqw] leading-[1.4] italic ${palette.muted}`}
            >
              {data.firstRelation}
            </motion.p>

            <motion.h3
              {...reveal(2.9)}
              className={`mt-[1.8cqw] font-script text-[8.6cqw] leading-none ${palette.script}`}
            >
              {data.firstName}
            </motion.h3>

            <motion.span
              {...reveal(3.6)}
              className={`my-[1cqw] font-editorial text-[2.4cqw] italic ${palette.muted}`}
            >
              {data.secondRelation}
            </motion.span>

            <motion.h3
              {...reveal(4.2)}
              className={`font-script text-[8.6cqw] leading-none ${palette.script}`}
            >
              {data.secondName}
            </motion.h3>

            <motion.div {...reveal(5.1)} className="mt-[2.2cqw]">
              <p className={`font-editorial text-[2.6cqw] leading-[1.3] font-semibold ${palette.body}`}>
                {data.secondParentsTitle}
              </p>
              <p className={`mt-[0.5cqw] font-editorial text-[2.05cqw] ${palette.muted}`}>
                {data.secondParentsAddress}
              </p>
            </motion.div>

            <motion.p
              {...reveal(6.0)}
              className={`mt-[3.2cqw] font-editorial text-[1.85cqw] font-semibold tracking-[0.18em] uppercase ${palette.muted}`}
            >
              {data.scene2Footer}
            </motion.p>
          </div>
        </div>
      )}

      {/* Scene 2: Haldi, Mehendi & Sangeet */}
      {sceneIndex === 2 && (
        <div className="absolute top-[4%] right-[14%] bottom-[49%] left-[10%] z-10 flex flex-col items-center justify-center px-[3%] text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(252,244,224,0.82)_0%,rgba(252,244,224,0)_78%)]" />
          <div className="relative z-10 flex flex-col items-center">
            <motion.p
              {...reveal(0.5)}
              className={`font-editorial text-[2.7cqw] font-semibold ${palette.body}`}
            >
              {data.preWeddingDate}
            </motion.p>
            <motion.p
              {...reveal(0.95)}
              className={`mt-[0.4cqw] font-editorial text-[2.2cqw] italic ${palette.muted}`}
            >
              {data.preWeddingSubtitle}
            </motion.p>

            <motion.div {...reveal(1.55)} className="mt-[2.1cqw]">
              <h3 className={`font-script text-[6.8cqw] leading-[0.95] ${palette.script}`}>
                {data.haldiTitle}
              </h3>
              <p className={`mt-[0.4cqw] font-editorial text-[2.25cqw] font-medium ${palette.body}`}>
                {data.haldiTime}
              </p>
              <p className={`font-editorial text-[2.05cqw] italic ${palette.muted}`}>
                {data.haldiDress}
              </p>
            </motion.div>

            <motion.div {...reveal(2.6)} className="mt-[1.8cqw]">
              <h3 className={`font-script text-[6.8cqw] leading-[0.95] ${palette.script}`}>
                {data.mehendiTitle}
              </h3>
              <p className={`mt-[0.4cqw] font-editorial text-[2.25cqw] font-medium ${palette.body}`}>
                {data.mehendiTime}
              </p>
            </motion.div>

            <motion.div {...reveal(3.6)} className="mt-[1.8cqw]">
              <h3 className={`font-script text-[6.5cqw] leading-[0.95] ${palette.script}`}>
                {data.sangeetTitle}
              </h3>
              <p className={`mt-[0.4cqw] font-editorial text-[2.25cqw] font-medium ${palette.body}`}>
                {data.sangeetTime}
              </p>
              <p className={`font-editorial text-[2.05cqw] italic ${palette.muted}`}>
                {data.sangeetDress}
              </p>
            </motion.div>

            <motion.div {...reveal(4.7)} className="mt-[2cqw]">
              <p className={`font-editorial text-[1.9cqw] font-semibold tracking-[0.2em] uppercase ${palette.muted}`}>
                Venue
              </p>
              <p className={`mt-[0.3cqw] font-editorial text-[2.25cqw] font-medium ${palette.body}`}>
                {data.preWeddingVenue}
              </p>
              <p className={`font-editorial text-[2.05cqw] ${palette.muted}`}>
                {data.preWeddingCity}
              </p>
            </motion.div>
          </div>
        </div>
      )}

      {/* Scene 3: Wedding Sunset Mandap */}
      {sceneIndex === 3 && (
        <div className="absolute top-[3.5%] right-[7%] bottom-[61%] left-[7%] z-10 flex flex-col items-center justify-center px-[4%] text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,224,200,0.72)_0%,rgba(255,224,200,0)_76%)]" />
          <div className="relative z-10 flex flex-col items-center">
            <motion.h3
              {...reveal(0.55)}
              className={`font-script text-[10cqw] leading-[0.95] ${palette.script}`}
            >
              {data.weddingTitle}
            </motion.h3>

            <motion.div {...reveal(1.4)} className="mt-[1.3cqw]">
              <p className={`font-editorial text-[2.8cqw] font-semibold ${palette.body}`}>
                {data.weddingDate}
              </p>
              <p className={`mt-[0.3cqw] font-editorial text-[2.4cqw] font-medium ${palette.body}`}>
                {data.weddingTime}
              </p>
            </motion.div>

            <motion.div {...reveal(2.4)} className="mt-[1.4cqw]">
              <p className={`font-editorial text-[2.3cqw] italic ${palette.body}`}>
                {data.weddingMuhurtham}
              </p>
              <p className={`mt-[0.2cqw] font-editorial text-[2.2cqw] italic ${palette.muted}`}>
                {data.weddingFeast}
              </p>
            </motion.div>

            <motion.div {...reveal(3.5)} className="mt-[1.8cqw]">
              <p className={`font-editorial text-[1.9cqw] font-semibold tracking-[0.2em] uppercase ${palette.muted}`}>
                Venue
              </p>
              <p className={`mt-[0.3cqw] font-editorial text-[2.35cqw] font-semibold ${palette.body}`}>
                {data.weddingVenue}
              </p>
              <p className={`font-editorial text-[2.15cqw] ${palette.muted}`}>
                {data.weddingCity}
              </p>
            </motion.div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
