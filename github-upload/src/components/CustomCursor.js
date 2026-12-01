'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 280, damping: 26, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 280, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(!coarseQuery.matches && !reducedQuery.matches && window.innerWidth >= 1024);
    };

    evaluate();
    coarseQuery.addEventListener('change', evaluate);
    reducedQuery.addEventListener('change', evaluate);
    window.addEventListener('resize', evaluate);

    return () => {
      coarseQuery.removeEventListener('change', evaluate);
      reducedQuery.removeEventListener('change', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const isClickable = Boolean(
          target.closest('a, button, input, select, textarea, [role="button"], .cursor-interactive')
        );
        setInteractive(isClickable);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: interactive ? 42 : 30,
          height: interactive ? 42 : 30,
          borderColor: interactive ? '#f5b324' : '#0e8f9d',
          backgroundColor: interactive ? 'rgba(245, 179, 36, 0.12)' : 'rgba(14, 143, 157, 0.06)',
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 rounded-full border-2"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: interactive ? 1.35 : 1,
          backgroundColor: interactive ? '#f5b324' : '#0a2239',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full shadow-sm"
      />
    </div>
  );
}
