import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WelcomeGateSection() {
  const sectionRef = useRef(null);
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);
  const welcomeLayerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      // Phase 1 (0 -> 0.45): Left and Right ornate gates slide smoothly apart
      tl.to(
        leftGateRef.current,
        { xPercent: -102, duration: 0.45, ease: 'power2.inOut' },
        0
      )
        .to(
          rightGateRef.current,
          { xPercent: 102, duration: 0.45, ease: 'power2.inOut' },
          0
        )
        // Phase 2 (0.1 -> 0.5): Welcome hosts gently step forward into focus
        .fromTo(
          welcomeLayerRef.current,
          { scale: 0.96, opacity: 0.7 },
          { scale: 1.03, opacity: 1, duration: 0.4, ease: 'power2.out' },
          0.1
        )
        // Phase 3 (0.6 -> 1.0): Welcome hosts slowly drift/fade aside as visitor scrolls into the storefront
        .to(
          welcomeLayerRef.current,
          { scale: 1.1, yPercent: -6, opacity: 0.15, duration: 0.4, ease: 'power2.in' },
          0.6
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Showroom Gate Entrance"
      className="relative h-[240vh] w-full bg-[#FFFFFF]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* REVEALED HUMAN WELCOME SCENE (NO EXTRA TEXT, NO BORDERS) */}
        <div ref={welcomeLayerRef} className="absolute inset-0 h-full w-full">
          <motion.img
            src="/images/welcome-couple.jpg"
            alt="Shree Jewels Showroom Hosts Welcoming Visitors"
            animate={{ scale: [1, 1.025, 1], y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* LEFT HALF OF THE ORNATE GATE */}
        <div
          ref={leftGateRef}
          className="absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden"
        >
          <div
            style={{
              backgroundImage: 'url(/images/gate-doors.jpg)',
              backgroundSize: '200% 100%',
              backgroundPosition: 'left center',
            }}
            className="h-full w-full"
          />
        </div>

        {/* RIGHT HALF OF THE ORNATE GATE */}
        <div
          ref={rightGateRef}
          className="absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden"
        >
          <div
            style={{
              backgroundImage: 'url(/images/gate-doors.jpg)',
              backgroundSize: '200% 100%',
              backgroundPosition: 'right center',
            }}
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
