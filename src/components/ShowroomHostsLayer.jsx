import { motion } from 'framer-motion';
import { SHOWROOM_ASSETS } from '../data/showroomConfig';

/**
 * Renders the photorealistic Indian showroom hosts with gentle, GPU-friendly
 * lifelike idle motion (subtle breathing, micro head/shoulder sway) tied to
 * viewport presence and scroll phase. Supports swapping in a video loop or
 * sprite sheet via SHOWROOM_ASSETS.welcomeHostMedia.
 */
export default function ShowroomHostsLayer({
  visible,
  reducedMotion,
  gestureSide = null,
}) {
  const { imageSrc, videoSrc, alt } = SHOWROOM_ASSETS.welcomeHostMedia;

  const idleAnimate = reducedMotion
    ? { opacity: visible ? 1 : 0 }
    : {
        opacity: visible ? 1 : 0,
        scale: visible ? [1.01, 1.022, 1.01] : 1.08,
        y: visible ? [0, -4, 0] : 10,
        rotate: visible
          ? gestureSide === 'left'
            ? -0.4
            : gestureSide === 'right'
              ? 0.4
              : [-0.2, 0.25, -0.2]
          : 0,
      };

  return (
    <motion.div
      aria-hidden={!visible}
      initial={false}
      animate={idleAnimate}
      transition={{
        opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        scale: {
          duration: 6.5,
          repeat: visible && !reducedMotion ? Infinity : 0,
          repeatType: 'mirror',
          ease: 'easeInOut',
        },
        y: {
          duration: 5.2,
          repeat: visible && !reducedMotion ? Infinity : 0,
          repeatType: 'mirror',
          ease: 'easeInOut',
        },
        rotate: {
          duration: 7.5,
          repeat: visible && !reducedMotion ? Infinity : 0,
          repeatType: 'mirror',
          ease: 'easeInOut',
        },
      }}
      style={{ transformOrigin: '50% 60%' }}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden will-change-transform"
    >
      {videoSrc && !reducedMotion ? (
        <video
          src={videoSrc}
          poster={imageSrc}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <img
          src={imageSrc}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />
      )}

      {/* Soft top & bottom luxury maroon scrims so live interactive HUD & CTA read crisply */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#24040C]/80 via-[#24040C]/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#1A0308] via-[#1A0308]/80 to-transparent" />
    </motion.div>
  );
}
