import { useEffect, useState } from 'react';

const PRELOADER_SESSION_KEY = 'sievora_first_load_done';
const MAX_WAIT_MS = 5000;

interface LiquidPreloaderProps {
  onComplete: () => void;
}

export function LiquidPreloader({ onComplete }: LiquidPreloaderProps) {
  const [shouldShow, setShouldShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (!shouldShow) {
      onComplete();
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    let finished = false;
    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const finishPreloader = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      try {
        window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      exitTimer = window.setTimeout(() => {
        setIsExiting(true);
        doneTimer = window.setTimeout(() => {
          setShouldShow(false);
          onComplete();
        }, prefersReduced ? 40 : 380);
      }, prefersReduced ? 60 : 200);
    };

    if (prefersReduced) {
      finishPreloader();
      return () => {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    const startTime = performance.now();
    let docReady = document.readyState === 'complete';
    let fontsReady = !('fonts' in document);
    let current = 4;

    const handleLoad = () => {
      docReady = true;
    };

    if (!docReady) {
      window.addEventListener('load', handleLoad, { once: true });
    }

    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    }

    // Hard cap at 5 seconds so loading can never hang
    const hardCapTimer = window.setTimeout(() => {
      docReady = true;
      fontsReady = true;
    }, MAX_WAIT_MS);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const assetsLoaded = docReady && fontsReady;
      const timeFraction = Math.min(1, elapsed / MAX_WAIT_MS);

      // Move smoothly to ~86% while waiting, then glide swiftly to 100% once ready
      const minVisualDuration = 1250;
      let target: number;
      if (assetsLoaded && elapsed >= minVisualDuration) {
        target = 100;
      } else if (assetsLoaded) {
        target = 10 + (elapsed / minVisualDuration) * 86;
      } else {
        target = Math.max(12, Math.min(88, timeFraction * 92));
      }

      const speed = target === 100 ? 0.14 : 0.085;
      current += (target - current) * speed;

      if (target === 100 && current >= 99.4) {
        setProgress(100);
        finishPreloader();
        return;
      }

      setProgress(Math.min(99, current));
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hardCapTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('load', handleLoad);
    };
  }, [shouldShow, onComplete]);

  if (!shouldShow) return null;

  const clamped = Math.max(0, Math.min(100, progress));
  // Circle interior spans y = 8 to y = 112 (height 104)
  const liquidTopY = 114 - (clamped / 100) * 116;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Sievora Studio, ${Math.round(clamped)} percent`}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center studio-shell transition-all duration-[380ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <svg
          viewBox="0 0 120 120"
          className="w-28 h-28 sm:w-32 sm:h-32 overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="liquidCircleClip">
              <circle cx="60" cy="60" r="51" />
            </clipPath>
          </defs>

          {/* Rising liquid clipped strictly inside the circular outline */}
          <g clipPath="url(#liquidCircleClip)">
            <g
              style={{
                transform: `translate3d(0, ${liquidTopY}px, 0)`,
                transition: reducedMotion ? 'none' : 'transform 120ms linear',
              }}
            >
              {/* Back wave layer */}
              <g className={reducedMotion ? '' : 'anim-wave-back'} opacity="0.45">
                <path
                  d="M0 10 C25 2 45 18 70 10 C95 2 115 18 140 10 C165 2 185 18 210 10 C235 2 255 18 280 10 L280 150 L0 150 Z"
                  fill="#2151e3"
                />
              </g>

              {/* Front wave layer */}
              <g className={reducedMotion ? '' : 'anim-wave-front'}>
                <path
                  d="M0 12 C20 20 40 4 60 12 C80 20 100 4 120 12 C140 20 160 4 180 12 C200 20 220 4 240 12 L240 150 L0 150 Z"
                  fill="#2151e3"
                />
              </g>
            </g>
          </g>

          {/* Crisp blue outline ring only */}
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="#2151e3"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        <span className="mt-5 text-[13px] font-medium text-[#2151e3] tabular-nums tracking-[0.01em]">
          {Math.round(clamped)}%
        </span>
      </div>
    </div>
  );
}
