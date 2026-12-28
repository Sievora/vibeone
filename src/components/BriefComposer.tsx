import React, { useRef, useState, useEffect } from 'react';
import {
  WandSparkles,
  Image as ImageIcon,
  Paperclip,
  Mic,
  ArrowUp,
  X,
  Square,
  FileText,
  AudioLines,
  Plus,
} from 'lucide-react';
import { BriefAttachment, ServiceOption } from '../data/studioData';

interface BriefComposerProps {
  value: string;
  onChange: (value: string) => void;
  attachments: BriefAttachment[];
  onAddAttachment: (attachment: BriefAttachment) => void;
  onRemoveAttachment: (id: string) => void;
  selectedService: ServiceOption | null;
  onClearService: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BriefComposer({
  value,
  onChange,
  attachments,
  onAddAttachment,
  onRemoveAttachment,
  selectedService,
  onClearService,
  onSubmit,
  isSubmitting,
  inputRef,
}: BriefComposerProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const gooMenuRef = useRef<HTMLDivElement>(null);
  const gooFilterId = `goo-attach-${React.useId().replace(/:/g, '')}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPhase, setMenuPhase] = useState<'idle' | 'opening' | 'closing'>('idle');
  const [hoveredAction, setHoveredAction] = useState<'image' | 'file' | 'voice' | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [removingIds, setRemovingIds] = useState<string[]>([]);
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
      inputRef.current?.focus();
      window.setTimeout(() => setIsShaking(false), 440);
    });
  };

  const handleAnimatedRemove = (id: string) => {
    setRemovingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    window.setTimeout(() => {
      onRemoveAttachment(id);
      setRemovingIds((prev) => prev.filter((item) => item !== id));
    }, 170);
  };

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const setGooMenuOpen = (next: boolean) => {
    setMenuOpen(next);
    setMenuPhase(next ? 'opening' : 'closing');
  };

  useEffect(() => {
    if (!menuOpen) {
      setHoveredAction(null);
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (gooMenuRef.current && !gooMenuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setMenuPhase('closing');
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setMenuPhase('closing');
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const canSubmit = (value.trim().length > 0 || attachments.length > 0) && !isSubmitting;

  const handleImagePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onAddAttachment({
      id: `img-${Date.now()}`,
      name: file.name,
      kind: 'image',
      sizeLabel: formatFileSize(file.size),
      previewUrl,
    });
    event.target.value = '';
  };

  const handleFilePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onAddAttachment({
      id: `file-${Date.now()}`,
      name: file.name,
      kind: 'file',
      sizeLabel: formatFileSize(file.size),
    });
    event.target.value = '';
  };

  const handleMicToggle = () => {
    if (isRecording) {
      const duration = Math.max(1, recordSeconds);
      const mins = Math.floor(duration / 60);
      const secs = String(duration % 60).padStart(2, '0');
      onAddAttachment({
        id: `voice-${Date.now()}`,
        name: `Voice brief (${mins}:${secs})`,
        kind: 'voice',
        sizeLabel: `${duration}s note`,
      });
      setIsRecording(false);
      setRecordSeconds(0);
    } else {
      setRecordSeconds(0);
      setIsRecording(true);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (canSubmit) {
        onSubmit();
      } else if (!isSubmitting) {
        triggerShake();
      }
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) {
          onSubmit();
        } else if (!isSubmitting) {
          triggerShake();
        }
      }}
      className={`composer-surface rounded-[28px] sm:rounded-[32px] px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#58adff]/30 ${
        isShaking ? 'anim-shake' : ''
      }`}
    >
      {/* Hidden file pickers */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImagePick}
        aria-label="Upload reference image"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.fig,.sketch,.psd,.ai,.zip,.txt"
        className="hidden"
        onChange={handleFilePick}
        aria-label="Attach brief document"
      />

      {/* Selected context indicator (quiet unboxed text line) */}
      {selectedService && (
        <div
          key={selectedService.id}
          className="mb-2.5 flex items-center justify-between gap-3 text-[12px] text-[#555b66] anim-pop-in"
        >
          <span className="truncate font-medium text-[#2d62f0]">
            {selectedService.fullTitle}
          </span>
          <button
            type="button"
            onClick={onClearService}
            className="inline-flex items-center gap-1 text-[#7b818c] hover:text-[#111317] transition-colors shrink-0 cursor-pointer"
            aria-label="Clear selected service"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Prompt row */}
      <div className="flex items-start gap-3">
        <div className="relative group/hint shrink-0">
          <button
            type="button"
            onClick={() => {
              const promptText =
                selectedService?.suggestedBrief ??
                'Create a calm, sunlit product launch campaign with 3D hero stills and a 15-second vertical motion cut.';
              onChange(promptText);
              inputRef.current?.focus();
            }}
            className="mt-0.5 text-[#757c87] hover:text-[#2d62f0] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] rounded-md"
            aria-label="Insert sample brief"
          >
            <WandSparkles className="w-[19px] h-[19px]" strokeWidth={1.75} />
          </button>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(100%+8px)] left-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
          >
            Insert sample brief
          </div>
        </div>

        <textarea
          ref={inputRef}
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            selectedService
              ? selectedService.promptPlaceholder
              : 'Describe your project brief...'
          }
          className="w-full resize-none bg-transparent text-[15px] leading-[1.45] text-[#111317] placeholder:text-[#7a808b] focus:outline-none min-h-[38px] max-h-[82px]"
          aria-label="Project brief description"
        />
      </div>

      {/* Attachment preview strip (only shown when populated) */}
      {attachments.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {attachments.map((item) => {
            const isRemoving = removingIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group inline-flex items-center gap-2 rounded-xl bg-[#f3f6fb] px-2.5 py-1.5 text-[12px] text-[#353b45] ${
                  isRemoving ? 'anim-pop-out' : 'anim-pop-in'
                }`}
              >
                {item.kind === 'image' && item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="w-5 h-5 rounded object-cover"
                  />
                ) : item.kind === 'voice' ? (
                  <AudioLines className="w-3.5 h-3.5 text-[#2d62f0]" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-[#5b616e]" />
                )}
                <span className="max-w-[140px] truncate font-medium">{item.name}</span>
                <span className="text-[#8b909a] tabular-nums">{item.sizeLabel}</span>
                <button
                  type="button"
                  onClick={() => handleAnimatedRemove(item.id)}
                  className="text-[#8b909a] hover:text-[#111317] transition-colors cursor-pointer"
                  aria-label={`Remove ${item.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Action toolbar row */}
      <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {/* Gooey SVG filter (keeps metaball liquid blur strictly on the back shape layer) */}
          <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
            <defs>
              <filter
                id={gooFilterId}
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceGraphic" stdDeviation="7.5" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
                  result="goo"
                />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>

          <div
            ref={gooMenuRef}
            className="relative w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] [--goo-x:36px] [--goo-y:40px] [--goo-top:64px] sm:[--goo-x:50px] sm:[--goo-y:42px] sm:[--goo-top:68px]"
          >
            {/* Back metaball layer (receives gooey filter so circles stretch & merge like liquid) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[84px] -top-[100px] w-[212px] h-[168px]"
              style={{ filter: `url(#${gooFilterId})` }}
            >
              {/* Action blob 1: Reference image (left) */}
              <span
                className="absolute left-[84px] top-[100px] w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full bg-[#c8cdd7] will-change-transform"
                style={{
                  transform: menuOpen
                    ? `translate3d(calc(var(--goo-x) * -1), calc(var(--goo-y) * -1), 0) scale(${hoveredAction === 'image' ? 1.12 : 0.95})`
                    : 'translate3d(0, 0, 0) scale(0.8)',
                  transition: menuOpen
                    ? hoveredAction === 'image'
                      ? 'transform 200ms cubic-bezier(0.34, 1.48, 0.52, 1)'
                      : 'transform 460ms cubic-bezier(0.34, 1.48, 0.52, 1) 20ms'
                    : 'transform 260ms cubic-bezier(0.55, 0, 0.75, 0) 40ms',
                }}
              />
              {/* Action blob 2: Attach project file (middle, slightly higher) */}
              <span
                className="absolute left-[84px] top-[100px] w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full bg-[#c8cdd7] will-change-transform"
                style={{
                  transform: menuOpen
                    ? `translate3d(0, calc(var(--goo-top) * -1), 0) scale(${hoveredAction === 'file' ? 1.14 : 0.98})`
                    : 'translate3d(0, 0, 0) scale(0.8)',
                  transition: menuOpen
                    ? hoveredAction === 'file'
                      ? 'transform 200ms cubic-bezier(0.34, 1.48, 0.52, 1)'
                      : 'transform 520ms cubic-bezier(0.34, 1.48, 0.52, 1) 0ms'
                    : 'transform 240ms cubic-bezier(0.55, 0, 0.75, 0) 0ms',
                }}
              />
              {/* Action blob 3: Record voice brief (right) */}
              <span
                className={`absolute left-[84px] top-[100px] w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full will-change-transform ${
                  isRecording ? 'bg-[#d62f4b]' : 'bg-[#c8cdd7]'
                }`}
                style={{
                  transform: menuOpen
                    ? `translate3d(var(--goo-x), calc(var(--goo-y) * -1), 0) scale(${hoveredAction === 'voice' ? 1.12 : 0.95})`
                    : 'translate3d(0, 0, 0) scale(0.8)',
                  transition: menuOpen
                    ? hoveredAction === 'voice'
                      ? 'transform 200ms cubic-bezier(0.34, 1.48, 0.52, 1), background-color 200ms ease'
                      : 'transform 490ms cubic-bezier(0.34, 1.48, 0.52, 1) 50ms, background-color 200ms ease'
                    : 'transform 260ms cubic-bezier(0.55, 0, 0.75, 0) 20ms, background-color 200ms ease',
                }}
              />
              {/* Anchor + / × blob with elastic stretch on open & bounce-absorb on close */}
              <span
                className={`absolute left-[84px] top-[100px] w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full bg-[#c8cdd7] will-change-transform ${
                  menuPhase === 'opening'
                    ? 'anim-goo-open'
                    : menuPhase === 'closing'
                    ? 'anim-goo-close'
                    : ''
                }`}
              />
            </div>

            {/* Front razor-sharp interactive button layer (unfiltered) */}
            <div className="relative w-full h-full">
              {/* Action 1: Upload reference image (left) */}
              <div
                className={`absolute left-0 top-0 group/hint ${
                  menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  transform: menuOpen
                    ? 'translate3d(calc(var(--goo-x) * -1), calc(var(--goo-y) * -1), 0) scale(1)'
                    : 'translate3d(0, 0, 0) scale(0.4)',
                  opacity: menuOpen ? 1 : 0,
                  transition: menuOpen
                    ? 'transform 460ms cubic-bezier(0.34, 1.48, 0.52, 1) 20ms, opacity 220ms ease 55ms'
                    : 'transform 260ms cubic-bezier(0.55, 0, 0.75, 0) 40ms, opacity 140ms ease',
                }}
              >
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onMouseEnter={() => setHoveredAction('image')}
                  onMouseLeave={() => setHoveredAction(null)}
                  onFocus={() => setHoveredAction('image')}
                  onBlur={() => setHoveredAction(null)}
                  onClick={() => {
                    imageInputRef.current?.click();
                    setGooMenuOpen(false);
                  }}
                  className="group/btn w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center text-[#111317] hover:text-[#2151e3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff]"
                  aria-label="Upload reference image"
                >
                  <ImageIcon
                    className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.34,1.48,0.52,1)] group-hover/btn:scale-[1.18] group-focus-visible/btn:scale-[1.18]"
                    strokeWidth={1.85}
                  />
                </button>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-[calc(100%+8px)] sm:top-auto sm:translate-y-0 sm:bottom-[calc(100%+10px)] sm:left-0 z-30 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 group-hover/hint:opacity-100 group-focus-within/hint:opacity-100 transition-opacity duration-150"
                >
                  Upload reference image
                </div>
              </div>

              {/* Action 2: Attach project file (middle, slightly higher) */}
              <div
                className={`absolute left-0 top-0 group/hint ${
                  menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  transform: menuOpen
                    ? 'translate3d(0, calc(var(--goo-top) * -1), 0) scale(1)'
                    : 'translate3d(0, 0, 0) scale(0.4)',
                  opacity: menuOpen ? 1 : 0,
                  transition: menuOpen
                    ? 'transform 520ms cubic-bezier(0.34, 1.48, 0.52, 1) 0ms, opacity 220ms ease 40ms'
                    : 'transform 240ms cubic-bezier(0.55, 0, 0.75, 0) 0ms, opacity 140ms ease',
                }}
              >
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onMouseEnter={() => setHoveredAction('file')}
                  onMouseLeave={() => setHoveredAction(null)}
                  onFocus={() => setHoveredAction('file')}
                  onBlur={() => setHoveredAction(null)}
                  onClick={() => {
                    fileInputRef.current?.click();
                    setGooMenuOpen(false);
                  }}
                  className="group/btn w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center text-[#111317] hover:text-[#2151e3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff]"
                  aria-label="Attach project file"
                >
                  <Paperclip
                    className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.34,1.48,0.52,1)] group-hover/btn:scale-[1.18] group-focus-visible/btn:scale-[1.18]"
                    strokeWidth={1.85}
                  />
                </button>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 z-30 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                >
                  Attach project file
                </div>
              </div>

              {/* Action 3: Record voice brief (right) */}
              <div
                className={`absolute left-0 top-0 group/hint ${
                  menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  transform: menuOpen
                    ? 'translate3d(var(--goo-x), calc(var(--goo-y) * -1), 0) scale(1)'
                    : 'translate3d(0, 0, 0) scale(0.4)',
                  opacity: menuOpen ? 1 : 0,
                  transition: menuOpen
                    ? 'transform 490ms cubic-bezier(0.34, 1.48, 0.52, 1) 50ms, opacity 220ms ease 85ms'
                    : 'transform 260ms cubic-bezier(0.55, 0, 0.75, 0) 20ms, opacity 140ms ease',
                }}
              >
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onMouseEnter={() => setHoveredAction('voice')}
                  onMouseLeave={() => setHoveredAction(null)}
                  onFocus={() => setHoveredAction('voice')}
                  onBlur={() => setHoveredAction(null)}
                  onClick={handleMicToggle}
                  className={`group/btn w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff] ${
                    isRecording
                      ? 'text-white'
                      : 'text-[#111317] hover:text-[#2151e3]'
                  }`}
                  aria-label={isRecording ? 'Stop recording voice brief' : 'Record voice brief'}
                >
                  {isRecording ? (
                    <Square className="w-3.5 h-3.5 fill-current transition-transform duration-200 ease-[cubic-bezier(0.34,1.48,0.52,1)] group-hover/btn:scale-[1.18] group-focus-visible/btn:scale-[1.18]" />
                  ) : (
                    <Mic
                      className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.34,1.48,0.52,1)] group-hover/btn:scale-[1.18] group-focus-visible/btn:scale-[1.18]"
                      strokeWidth={1.85}
                    />
                  )}
                </button>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 z-30 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                >
                  {isRecording ? `Stop (0:${String(recordSeconds).padStart(2, '0')})` : 'Record voice brief'}
                </div>
              </div>

              {/* Primary + toggle button */}
              <div className="relative z-10 w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] group/hint">
                <button
                  type="button"
                  onClick={() => setGooMenuOpen(!menuOpen)}
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? 'Close attachment options' : 'Add attachment'}
                  className="w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center text-[#111317] hover:text-[#2151e3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff]"
                >
                  <Plus
                    className={`w-[20px] h-[20px] sm:w-[21px] sm:h-[21px] ${
                      menuPhase === 'opening'
                        ? 'anim-goo-icon-open'
                        : menuPhase === 'closing'
                        ? 'anim-goo-icon-close'
                        : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>
                {!menuOpen && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[calc(100%+10px)] left-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                  >
                    Add attachment
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live recording badge so users can stop recording anytime even when collapsed */}
          {isRecording && !menuOpen && (
            <button
              type="button"
              onClick={handleMicToggle}
              aria-label="Stop recording voice brief"
              className="h-9 px-3 rounded-full bg-[#ffeef0] text-[#d62f4b] hover:bg-[#ffe1e5] inline-flex items-center gap-1.5 text-[12px] font-semibold tabular-nums whitespace-nowrap anim-pop-in cursor-pointer transition-colors"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>0:{String(recordSeconds).padStart(2, '0')}</span>
            </button>
          )}
        </div>

        <div className="relative group/hint">
          <button
            type="submit"
            aria-label="Send project brief"
            className={`w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full inline-flex items-center justify-center text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff] ${
              canSubmit
                ? 'bg-gradient-to-b from-[#69baff] to-[#3f9eff] hover:from-[#53aeff] hover:to-[#298eff] hover:-translate-y-0.5 active:translate-y-0 send-button-shadow'
                : 'bg-gradient-to-b from-[#89c8ff] to-[#6fb8ff] opacity-90 hover:opacity-100 send-button-shadow'
            }`}
          >
            <ArrowUp
              className={`w-[19px] h-[19px] sm:w-[20px] sm:h-[20px] transition-transform duration-200 ${
                isSubmitting ? '-translate-y-1 opacity-60' : ''
              }`}
              strokeWidth={2}
            />
          </button>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
          >
            Send project brief
          </div>
        </div>
      </div>
    </form>
  );
}
