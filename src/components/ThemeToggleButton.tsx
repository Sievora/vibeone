import { useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleButtonProps {
  theme: ThemeMode;
  onTriggerTheme: (next: ThemeMode, origin: { x: number; y: number }) => void;
}

export function ThemeToggleButton({ theme, onTriggerTheme }: ThemeToggleButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [morphTick, setMorphTick] = useState(0);
  const [isMorphing, setIsMorphing] = useState(false);
  const [visualTheme, setVisualTheme] = useState<ThemeMode>(theme);
  const lockRef = useRef(false);

  // Sync visual icon if theme changed externally while idle
  if (!isMorphing && visualTheme !== theme) {
    setVisualTheme(theme);
  }

  const handleClick = () => {
    if (lockRef.current) return;
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    const rect = btnRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: window.innerWidth - 96, y: 48 };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisualTheme(next);
      onTriggerTheme(next, origin);
      return;
    }

    lockRef.current = true;
    setIsMorphing(true);
    setVisualTheme(next);
    setMorphTick((tick) => tick + 1);

    // Let the button visibly morph with stretch & bounce first, then spread across the page in 0.5s
    window.setTimeout(() => {
      onTriggerTheme(next, origin);
    }, 170);

    window.setTimeout(() => {
      setIsMorphing(false);
      lockRef.current = false;
    }, 700);
  };

  const isDarkVisual = visualTheme === 'dark';

  return (
    <div className="relative group/hint shrink-0">
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        aria-label={isDarkVisual ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDarkVisual}
        className={`relative w-11 h-11 sm:w-[50px] sm:h-[50px] rounded-full inline-flex items-center justify-center circle-action-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] overflow-hidden theme-toggle-btn transition-colors duration-250 ${
          isDarkVisual ? 'theme-toggle-dark' : 'theme-toggle-light'
        } ${isMorphing ? 'anim-theme-btn-morph' : 'hover:scale-[1.05] active:scale-[0.96]'}`}
      >
        <span
          key={morphTick}
          className={`inline-flex items-center justify-center ${
            isMorphing ? 'anim-theme-icon-in' : ''
          }`}
        >
          {isDarkVisual ? (
            <Sun className="w-[19px] h-[19px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.9} />
          ) : (
            <Moon className="w-[19px] h-[19px] sm:w-[21px] sm:h-[21px]" strokeWidth={1.9} />
          )}
        </span>
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(100%+10px)] right-0 z-30 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 -translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
      >
        {isDarkVisual ? 'Switch to light mode' : 'Switch to dark mode'}
      </div>
    </div>
  );
}
