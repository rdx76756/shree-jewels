import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Full-width / multi-purpose luxury slider with auto-play, pause-on-hover,
 * swipe gestures, arrow navigation, and indicator dots.
 */
export default function PremiumSlider({
  slides = [],
  renderSlide,
  autoPlay = true,
  interval = 4500,
  pauseOnHover = false,
  showProgress = false,
  showArrows = true,
  showDots = true,
  className = '',
  aspectClass = 'min-h-[520px] sm:min-h-[600px]',
  darkControls = true,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const count = slides.length;

  const goTo = useCallback(
    (nextIndex, dir) => {
      if (count === 0) return;
      const wrapped = ((nextIndex % count) + count) % count;
      setDirection(dir ?? (nextIndex > index ? 1 : -1));
      setIndex(wrapped);
    },
    [count, index]
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (!autoPlay || (pauseOnHover && paused) || count <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((curr) => (curr + 1) % count);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, pauseOnHover, paused, count, interval]);

  if (count === 0) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const variants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 40 : -40,
      scale: 1.02,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -40 : 40,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <div
      className={`relative overflow-hidden select-none ${aspectClass} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="h-full w-full"
        >
          {renderSlide(slides[index], index)}
        </motion.div>
      </AnimatePresence>

      {showArrows && count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className={`absolute left-3 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all cursor-pointer ${
              darkControls
                ? 'border-[#E8D5A5] bg-[#FFFFFF]/90 text-[#34312D] hover:bg-[#FFFCF5] hover:border-[#D4B56A] shadow-md'
                : 'border-[#E8D5A5] bg-white/95 text-[#34312D] hover:bg-[#FFFCF5] hover:border-[#D4B56A] shadow-sm'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className={`absolute right-3 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all cursor-pointer ${
              darkControls
                ? 'border-[#E8D5A5] bg-[#FFFFFF]/90 text-[#34312D] hover:bg-[#FFFCF5] hover:border-[#D4B56A] shadow-md'
                : 'border-[#E8D5A5] bg-white/95 text-[#34312D] hover:bg-[#FFFCF5] hover:border-[#D4B56A] shadow-sm'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {showDots && count > 1 && (
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index
                  ? 'w-7 bg-[#D4B56A]'
                  : 'w-2 bg-[#E8D5A5]/70 hover:bg-[#D4B56A]'
              }`}
            />
          ))}
        </div>
      )}
      {showProgress && autoPlay && count > 1 && (
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[2.5px] bg-white/10">
          <motion.div
            key={index}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: interval / 1000, ease: 'linear' }}
            className="h-full bg-gradient-to-r from-[#D6AD60] via-[#F7E3B5] to-[#D6AD60]"
          />
        </div>
      )}
    </div>
  );
}
