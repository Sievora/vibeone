import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Home,
  LayoutGrid,
  Inbox,
  Mail,
  Plus,
  ArrowUpRight,
} from 'lucide-react';
import { BrandMark } from './StudioArtwork';
import { SERVICE_OPTIONS, ServiceOption, StudioSlide } from '../data/studioData';

interface StudioMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSlide: StudioSlide;
  onNavigate: (slide: StudioSlide) => void;
  briefCount: number;
  onQuickStart: (service: ServiceOption) => void;
  onNewChat: () => void;
  onOpenContact: (origin?: { x: number; y: number }) => void;
}

export function StudioMenuDrawer({
  open,
  onClose,
  activeSlide,
  onNavigate,
  briefCount,
  onQuickStart,
  onNewChat,
  onOpenContact,
}: StudioMenuDrawerProps) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'closing'>('idle');
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      setPhase('opening');
      return;
    }
    if (wasOpenRef.current) {
      setPhase('closing');
      const timer = window.setTimeout(() => {
        setPhase('idle');
      }, 540);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  const navItems: { id: StudioSlide; label: string; meta: string; icon: React.ReactNode }[] = [
    {
      id: 'hub',
      label: 'Studio Home',
      meta: 'Start a brief',
      icon: <Home className="w-[18px] h-[18px]" strokeWidth={1.75} />,
    },
    {
      id: 'work',
      label: 'Selected Work',
      meta: '6 templates',
      icon: <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={1.75} />,
    },
    {
      id: 'briefs',
      label: 'Active Briefs',
      meta: `${briefCount} projects`,
      icon: <Inbox className="w-[18px] h-[18px]" strokeWidth={1.75} />,
    },
  ];

  const isAnimatingClose = !open && phase === 'closing';

  return (
    <div
      className={`absolute inset-0 z-30 flex rounded-[inherit] transition-opacity ease-[cubic-bezier(0.16,1,0.3,1)] ${
        open
          ? 'pointer-events-auto opacity-100 duration-250'
          : isAnimatingClose
          ? 'pointer-events-none opacity-100 duration-200'
          : 'pointer-events-none opacity-0 duration-150'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Studio navigation menu"
    >
      <div
        className={`absolute inset-0 bg-[#111317]/18 backdrop-blur-[3px] transition-opacity ${
          open ? 'opacity-100 duration-300' : 'opacity-0 duration-[460ms]'
        }`}
        onClick={onClose}
      />
      <aside
        className={`relative z-10 w-[84%] max-w-[300px] h-full bg-[#fcfdff]/98 backdrop-blur-md shadow-[18px_0_48px_-20px_rgba(17,24,39,0.2)] flex flex-col justify-between p-6 overflow-visible origin-left will-change-transform ${
          phase === 'opening'
            ? 'anim-drawer-open'
            : phase === 'closing'
            ? 'anim-drawer-close'
            : '-translate-x-full'
        }`}
      >
        {/* Elastic curved leading edge that bows and stretches along the drawer path */}
        <svg
          viewBox="0 0 28 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-[calc(100%-1px)] w-6 h-full origin-left ${
            phase === 'opening'
              ? 'anim-drawer-lip-open'
              : phase === 'closing'
              ? 'anim-drawer-lip-close'
              : 'opacity-0 scale-x-0'
          }`}
        >
          <path d="M0 0 C28 95 28 305 0 400 L0 0 Z" fill="var(--drawer-surface)" />
        </svg>

        <div className="h-full flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#eceff4]">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-7 h-7" />
              <span className="text-[16px] font-bold tracking-[-0.02em] text-[#111317]">
                Sievora
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              tabIndex={open ? 0 : -1}
              className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#5b616e] hover:bg-[#f2f5fa] hover:text-[#111317] hover:rotate-90 transition-all duration-200 cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>

          <button
            type="button"
            tabIndex={open ? 0 : -1}
            style={{
              transitionDelay: open ? '40ms' : '0ms',
            }}
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className={`mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#2151e3] text-white py-2.5 px-4 text-[13.5px] font-semibold shadow-[0_10px_24px_-10px_rgba(33,81,227,0.55)] hover:bg-[#1b45c7] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
              open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
            }`}
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
            <span>New Chat</span>
          </button>

          <nav className="mt-4 space-y-1.5" aria-label="Workspace views">
            {navItems.map((item, idx) => {
              const isActive = activeSlide === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  style={{
                    transitionDelay: open ? `${60 + idx * 45}ms` : '0ms',
                  }}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                    open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
                  } ${
                    isActive
                      ? 'bg-[#edf5ff] text-[#1e4de0]'
                      : 'text-[#242832] hover:bg-[#f4f6fa]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-[14px] font-semibold">{item.label}</span>
                  </span>
                  <span
                    className={`text-[12px] tabular-nums ${
                      isActive ? 'text-[#2d62f0]' : 'text-[#8b909a]'
                    }`}
                  >
                    {item.meta}
                  </span>
                </button>
              );
            })}
          </nav>

          <div
            className={`mt-6 pt-5 border-t border-[#eceff4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? 'opacity-100 translate-y-0 delay-150' : 'opacity-0 translate-y-2'
            }`}
          >
            <p className="text-[12px] font-semibold text-[#757c87] mb-2.5 px-1">
              Quick-start services
            </p>
            <div className="space-y-1">
              {SERVICE_OPTIONS.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  style={{
                    transitionDelay: open ? `${175 + idx * 45}ms` : '0ms',
                  }}
                  onClick={() => {
                    onQuickStart(service);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[#f4f6fa] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer group ${
                    open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}
                >
                  <div>
                    <div className="text-[13px] font-medium text-[#171b22] group-hover:text-[#1e4de0] transition-colors">
                      {service.fullTitle}
                    </div>
                    <div className="text-[11px] text-[#8b909a]">
                      {service.deliverableSummary}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#b0b7c3] group-hover:text-[#2d62f0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`pt-4 mt-4 border-t border-[#eceff4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-2'
          }`}
        >
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
              onClose();
              onOpenContact(origin);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#111317] text-white py-2.5 px-4 text-[13px] font-semibold hover:bg-[#232732] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Studio</span>
          </button>
          <p className="mt-2.5 text-center text-[11px] text-[#8b909a]">
            Sievora Studio · hello@sievora.studio
          </p>
        </div>
        </div>
      </aside>
    </div>
  );
}
