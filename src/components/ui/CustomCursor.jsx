import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target?.closest?.('[data-cursor], a, button, [role="button"], input, select, textarea');
      if (target) {
        setIsInteractive(true);
        const label = target.getAttribute('data-cursor') || '';
        setCursorLabel(label);
      } else {
        setIsInteractive(false);
        setCursorLabel('');
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => {
      mouseX = -100;
      mouseY = -100;
      setIsInteractive(false);
      setCursorLabel('');
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 flex items-center justify-center transition-[width,height,margin,border-color,background-color] duration-200"
        style={{
          width: cursorLabel ? 76 : isInteractive ? 48 : 36,
          height: cursorLabel ? 76 : isInteractive ? 48 : 36,
          marginLeft: cursorLabel ? -38 : isInteractive ? -24 : -18,
          marginTop: cursorLabel ? -38 : isInteractive ? -24 : -18,
          borderRadius: '9999px',
          border: `1px solid ${isInteractive ? 'var(--accent-bright)' : 'rgba(167, 139, 250, 0.45)'}`,
          backgroundColor: cursorLabel
            ? 'rgba(139, 92, 246, 0.22)'
            : isInteractive
              ? 'rgba(139, 92, 246, 0.08)'
              : 'transparent',
          backdropFilter: cursorLabel ? 'blur(6px)' : 'none',
          scale: isPressed ? '0.88' : '1',
        }}
      >
        {cursorLabel && (
          <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.14em] text-white">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[var(--accent-bright)] transition-transform duration-75"
        style={{ opacity: cursorLabel ? 0 : 1 }}
      />
    </div>
  );
}
