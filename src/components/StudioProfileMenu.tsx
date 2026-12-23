import React, { useEffect, useRef } from 'react';
import { Plus, Inbox, Mail } from 'lucide-react';
import { StudioAvatar } from './StudioArtwork';

interface StudioProfileMenuProps {
  open: boolean;
  onClose: () => void;
  briefCount: number;
  onNewBrief: () => void;
  onViewBriefs: () => void;
  onOpenContact: () => void;
}

export function StudioProfileMenu({
  open,
  onClose,
  briefCount,
  onNewBrief,
  onViewBriefs,
  onOpenContact,
}: StudioProfileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose]);

  return (
    <div
      ref={menuRef}
      aria-hidden={!open}
      className={`absolute right-0 top-[calc(100%+12px)] z-30 w-[264px] origin-top-right rounded-[24px] bg-white p-4 shadow-[0_24px_48px_-16px_rgba(17,24,39,0.18)] border border-[#edf0f5] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        open
          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
      }`}
      role="menu"
      aria-label="Account menu"
    >
      <div className="flex items-center gap-3 pb-3.5 border-b border-[#f0f2f6]">
        <div className="w-11 h-11 rounded-full overflow-hidden shrink-0">
          <StudioAvatar />
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#111317] truncate">Maya Chen</p>
          <p className="text-[12px] text-[#757c87] truncate">Creative Director · Sievora</p>
        </div>
      </div>

      <div className="mt-2.5 space-y-1">
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            onNewBrief();
            onClose();
          }}
          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#1b1f27] hover:bg-[#f4f7fc] hover:text-[#1e4de0] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New creative brief</span>
        </button>

        <button
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            onViewBriefs();
            onClose();
          }}
          className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#1b1f27] hover:bg-[#f4f7fc] hover:text-[#1e4de0] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <Inbox className="w-4 h-4" />
            <span>Active briefs</span>
          </span>
          <span className="text-[12px] text-[#757c87] tabular-nums">{briefCount}</span>
        </button>

        <button
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            onOpenContact();
            onClose();
          }}
          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#1b1f27] hover:bg-[#f4f7fc] hover:text-[#1e4de0] transition-colors cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Contact producer</span>
        </button>
      </div>
    </div>
  );
}
